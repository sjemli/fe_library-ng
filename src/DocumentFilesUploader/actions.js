import {
  callApi,
  AS_API_UPLOAD_ACTION_ID,
  AS_API_RETURN_EVERY_RESPONSE,
  AS_AUTH_JWT,
} from '@leveris/platform-api'
import {
  isFunction,
  isDefined,
} from '@leveris/library-utils/common'
import {
  setFormSubmitting,
  setFormNotSubmitting,
} from '@leveris/form'

import {
  LIB_DOCUMENT_UPLOAD_INIT_REQUEST,
  LIB_DOCUMENT_UPLOAD_INIT_SUCCESS,
  LIB_DOCUMENT_UPLOAD_INIT_ERROR,
  LIB_DOCUMENT_UPLOAD_FILE_UPLOAD_REQUEST,
  LIB_DOCUMENT_UPLOAD_FILE_UPLOAD_SUCCESS,
  LIB_DOCUMENT_UPLOAD_FILE_UPLOAD_ERROR,
  LIB_DOCUMENT_UPLOAD_CONFIRM_REQUEST,
  LIB_DOCUMENT_UPLOAD_CONFIRM_SUCCESS,
  LIB_DOCUMENT_UPLOAD_CONFIRM_ERROR,
  LIB_DOCUMENT_UPLOAD_DISCARD_REQUEST,
  LIB_DOCUMENT_UPLOAD_DISCARD_SUCCESS,
  LIB_DOCUMENT_UPLOAD_DISCARD_ERROR,
  LIB_DOCUMENT_UPLOAD_SUBMIT_REQUEST,
  LIB_DOCUMENT_UPLOAD_SUBMIT_SUCCESS,
  LIB_DOCUMENT_UPLOAD_SUBMIT_ERROR,
  LIB_DOCUMENT_UPLOAD_RESET,
} from './constants'

/**
 * Reset component state
 *
 * @returns {Object}
 */
export const documentUploadReset = () => ({
  type: LIB_DOCUMENT_UPLOAD_RESET,
})

/**
 * Initial call to get document types, file size limits and idUpload
 *
 * @param {Object} endpoint
 * @param {string} params
 * @param {string} componentKey
 * @param {string} formName
 * @returns {Object}
 */
export const documentUploadInit = (endpoint, params, componentKey, formName) => callApi({
  endpoint,
  actions: {
    request: LIB_DOCUMENT_UPLOAD_INIT_REQUEST,
    success: [
      LIB_DOCUMENT_UPLOAD_INIT_SUCCESS,
      isDefined(formName)
        ? setFormNotSubmitting(formName)
        : undefined,
    ],
    error: LIB_DOCUMENT_UPLOAD_INIT_ERROR,
  },
  auth: AS_AUTH_JWT,
  body: {},
  params,
}, {
  componentKey,
})

/**
 * Upload files
 *
 * @param {Object} uploadEndpoint
 * @param {Object} params,
 * @param {Array} files
 * @param {string} idUpload
 * @param {string} documentType
 * @param {Object} confirmEndpoint
 * @param {Object} discardEndpoint
 * @param {Object} initEndpoint
 * @param {string} componentKey
 * @param {Object} submitEndpoint
 * @param {Object} [restArguments]
 * @returns {Object}
 */
export const uploadFiles = (
  uploadEndpoint,
  params,
  files,
  idUpload,
  documentType,
  confirmEndpoint,
  discardEndpoint,
  initEndpoint,
  componentKey,
  submitEndpoint,
  restArguments = {},
) =>
  dispatch =>
    Promise.all(
      files.map(file => dispatch(
        uploadFile(uploadEndpoint, params, file, idUpload, documentType, restArguments.formName))
      )
    )
      .then(
        uploadResponse => dispatch(confirmUpload(
          initEndpoint,
          confirmEndpoint,
          params,
          idUpload,
          submitEndpoint,
          componentKey,
          uploadResponse,
          files,
          documentType,
          restArguments,
        )),
        () =>
          dispatch(discardUpload(discardEndpoint, params, idUpload, restArguments)).then(() =>
            dispatch(documentUploadInit(initEndpoint, params, componentKey, restArguments.formName))
          )
      )

/**
 * Upload a single file
 *
 * @param {Object} endpoint
 * @param {Object} params
 * @param {Object} file
 * @param {string} idUpload
 * @param {string} documentType
 * @param {string} formName
 * @returns {Object}
 */
export const uploadFile = (endpoint, params = {}, file, idUpload, documentType, formName) => {
  const {
    file: value,
    file: { name: fileName },
    fileType,
  } = file
  const formData = new FormData()
  formData.append('file', value)
  formData.append('fileType', fileType)
  formData.append('documentType', documentType)
  formData.append('idFile', '')

  return callApi({
    endpoint,
    actions: {
      request: [
        LIB_DOCUMENT_UPLOAD_FILE_UPLOAD_REQUEST,
        setFormSubmitting(formName, true),
      ],
      success: LIB_DOCUMENT_UPLOAD_FILE_UPLOAD_SUCCESS,
      error: LIB_DOCUMENT_UPLOAD_FILE_UPLOAD_ERROR,
    },
    auth: AS_AUTH_JWT,
    upload: true,
    body: formData,
    params: {
      idUpload,
      ...params,
    },
  }, {
    [AS_API_UPLOAD_ACTION_ID]: `${fileType}_${fileName}`,
    [AS_API_RETURN_EVERY_RESPONSE]: true,
    formName,
    skipFormNotSubmitting: true,
    preventFormRefresh: true,
  })
}

/**
 * Confirm all uploads finished without an error
 *
 * @param {Object} initEndpoint
 * @param {Object} confirmEndpoint
 * @param {Object} params
 * @param {string} idUpload
 * @param {Object} submitEndpoint
 * @param {string} componentKey
 * @param {Array} uploadResponse
 * @param {Array} files
 * @param {string} documentType
 * @param {Object} restArguments
 * @returns {Object}
 */
export const confirmUpload = (
  initEndpoint,
  confirmEndpoint,
  params = {},
  idUpload,
  submitEndpoint,
  componentKey,
  uploadResponse,
  files,
  documentType,
  restArguments = {},
) => dispatch =>
  dispatch(callApi({
    endpoint: confirmEndpoint,
    actions: {
      request: LIB_DOCUMENT_UPLOAD_CONFIRM_REQUEST,
      success: ({ idDocument }) => {

        const {
          uploadSuccessCallback,
          submitSuccessCallback,
          formValues,
        } = restArguments

        if (!submitEndpoint) {
          dispatch(documentUploadInit(initEndpoint, params, componentKey, restArguments.formName))
          if (isFunction(uploadSuccessCallback)) {
            uploadSuccessCallback(
              formValues,
              idUpload,
              idDocument,
              uploadResponse,
              files
            )

            return [
              LIB_DOCUMENT_UPLOAD_CONFIRM_SUCCESS,
            ]
          }
        }

        dispatch(submitDocument(submitEndpoint, params, idUpload, restArguments)).then(result => {
          dispatch(documentUploadInit(initEndpoint, params, componentKey, restArguments.formName))
          if (isFunction(uploadSuccessCallback)) {
            uploadSuccessCallback(
              formValues,
              idUpload,
              idDocument,
              uploadResponse,
              files
            )
          }
          if (isFunction(submitSuccessCallback)) {
            submitSuccessCallback(result)
          }
        })
      },
      error: LIB_DOCUMENT_UPLOAD_CONFIRM_ERROR,
    },
    auth: AS_AUTH_JWT,
    body: {
      attributes: restArguments.attributes || [],
      documentType,
    },
    params: {
      idUpload,
      ...params,
    },
  }, {
    componentKey,
  }))

/**
 * Discard an upload batch because one of the uploads returned an error
 *
 * @param {Object} endpoint
 * @param {Object} params
 * @param {string} idUpload
 * @returns {Object}
 */
export const discardUpload = (endpoint, params = {}, idUpload) => callApi({
  endpoint,
  actions: {
    request: LIB_DOCUMENT_UPLOAD_DISCARD_REQUEST,
    success: LIB_DOCUMENT_UPLOAD_DISCARD_SUCCESS,
    error: LIB_DOCUMENT_UPLOAD_DISCARD_ERROR,
  },
  auth: AS_AUTH_JWT,
  body: {},
  params: {
    idUpload,
    ...params,
  },
})

/**
 * Submit document data with the idUpload of the uploaded files
 *
 * @param {Object} endpoint
 * @param {Object} params
 * @param {string} idUpload
 * @param {Object} restArguments
 * @returns {Object}
 */
export const submitDocument = (
  endpoint,
  params = {},
  idUpload,
  {
    formName,
  }) => callApi({
  endpoint,
  actions: {
    request: LIB_DOCUMENT_UPLOAD_SUBMIT_REQUEST,
    success: [
      LIB_DOCUMENT_UPLOAD_CONFIRM_SUCCESS,
      LIB_DOCUMENT_UPLOAD_SUBMIT_SUCCESS,
    ],
    error: LIB_DOCUMENT_UPLOAD_SUBMIT_ERROR,
  },
  auth: AS_AUTH_JWT,
  body: {
    idUpload,
  },
  params,
}, {
  formName,
})
