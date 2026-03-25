import React, { Component, Fragment } from 'react'
import ReactDOM from 'react-dom'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import {
  injectRouter,
} from '@leveris/platform-router'

import { bindFunction } from '@leveris/library-utils/errors'
import { composeClassName } from '@leveris/library-utils/components'
import { createBem } from '@leveris/library-utils/bem'
import { isDefined, isFunction, decorate } from '@leveris/library-utils/common'

import Close from '@leveris/library-close'

import { hideModal, setModalScope } from './actions'
import { isFirstModal } from './selectors'
import {
  MODAL_ELEMENT_ID,
  MODAL_SCOPE_TYPE,
} from './constants'

const BLOCK_NAME = 'modal'
const bem = createBem(BLOCK_NAME)

const SIZES = {
  SMALL: 'small',
  BIG: 'big',
  FULL: 'full',
}

const OVERLAY_COLORS = {
  LIGHT: 'light',
  DARK: 'dark',
}

const HEADER_SIZES = {
  SMALL: 'small',
  BIG: 'big',
}

const MODIFIERS = {
  NO_MARGIN: 'no-margin',
  NO_MAX_WIDTH: 'no-max-width',
}

/**
 * Modal dialog element
 */
export class Modal extends Component {
  static OVERLAY_COLORS = OVERLAY_COLORS
  static SIZES = SIZES
  static HEADER_SIZES = HEADER_SIZES
  static MODIFIERS = MODIFIERS

  static propTypes = {
    id: PropTypes.string.isRequired,
    hideModal: PropTypes.func.isRequired,
    dismissButton: PropTypes.bool,
    dismissButtonText: PropTypes.node,
    dismissShowSymbol: PropTypes.bool,
    dismissSymbol: PropTypes.node,
    dismissButtonClass: PropTypes.string,
    sectionHeader: PropTypes.bool,
    headerClassName: PropTypes.string,
    headerText: PropTypes.node,
    headerTextSize: PropTypes.oneOf([
      HEADER_SIZES.SMALL,
      HEADER_SIZES.BIG,
    ]),
    setModalScope: PropTypes.func.isRequired,
    cancelClick: PropTypes.func,
    overlayColor: PropTypes.oneOf(Object.values(OVERLAY_COLORS)),
    size: PropTypes.oneOf(Object.values(SIZES)),
    system: PropTypes.bool,
    subheaderClassName: PropTypes.string,
    subheaderText: PropTypes.node,
    firstModal: PropTypes.bool.isRequired,
    history: PropTypes.object.isRequired,
    location: PropTypes.object.isRequired,
    previousLocation: PropTypes.string.isRequired,
    currentLocation: PropTypes.string.isRequired,
    modifiers: PropTypes.array,
  }

  static defaultProps = {
    overlayColor: OVERLAY_COLORS.DARK,
    size: SIZES.BIG,
    dismissButtonText: '',
    dismissShowSymbol: true,
    system: false,
    headerTextSize: HEADER_SIZES.BIG,
    dismissButton: false,
    dismissSymbol: undefined,
    dismissButtonClass: '',
    sectionHeader: false,
    headerClassName: '',
    headerText: '',
    cancelClick: undefined,
    subheaderClassName: '',
    subheaderText: '',
    modifiers: [],
  }

  /**
   * @constructor
   */
  constructor() {
    super(...arguments)

    this.handleKeyDown = bindFunction(this.handleKeyDown, this)
    this.closeModal = bindFunction(this.closeModal, this)
    this.modalRoot = document.getElementById(MODAL_ELEMENT_ID)
    this.modalEl = document.createElement('div')
  }

  /**
   * Add modal to modal root
   */
  componentDidMount() {
    this.modalRoot.appendChild(this.modalEl)

    const {
      system,
      id,
      setModalScope,
      history: {
        action,
        go,
        push,
        listen,
      } = {},
      location: {
        pathname,
        search,
      } = {},
      previousLocation,
      currentLocation,
      firstModal,
    } = this.props

    // We want to listen for browser back only in first open modal
    // This prevents adding listener to confirmation modals that might open on modal close
    if (firstModal) {
      // This either:
      // -Duplicates the location so on browser back you get on the same duplicated location
      // -In rare case when you already duplicated location by other modal, then backed on the first
      // location, the push will forward you to the second location
      if (currentLocation !== previousLocation || action === 'POP') {
        push({
          pathname,
          search,
        })
      }
      // On browser back call proper closeModal() and go forward to the latest location
      this.historyListener = listen((newLocation, action) => {
        if (action === 'POP') {
          go(1)
          this.closeModal()
        }
      })
    }

    if (system) {
      setModalScope(id, MODAL_SCOPE_TYPE.SYSTEM)
    }

    if (this.modalContainerEl) {
      this.modalContainerEl.focus()
    }
  }

  /**
   * Remove modal from state
   */
  componentWillUnmount() {
    this.modalRoot.removeChild(this.modalEl)
    this.props.hideModal(this.props.id)
    // If historyListener is defined, unsubscribe it
    if (isDefined(this.historyListener)) {
      this.historyListener()
    }
  }

  /**
   * Handle keydown event
   *
   * @param  {SyntheticEvent} event
   */
  handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.stopPropagation()
      this.closeModal()
    }
  }

  /**
   * Close modal
   */
  closeModal() {
    const {
      cancelClick,
      hideModal,
      id,
    } = this.props

    if (isFunction(cancelClick)) {
      cancelClick(id)
    } else {
      hideModal(id)
    }
  }

  /**
   * Modal renderer
   *
   * @return {ReactNode}
   */
  render() {
    const {
      id,
      children,
      className,
      dismissButton,
      dismissButtonText,
      dismissButtonClass,
      dismissShowSymbol,
      dismissSymbol,
      sectionHeader,
      headerClassName,
      headerText,
      headerTextSize,
      subheaderClassName,
      subheaderText,
      overlayColor,
      size,
      system,
      modifiers,
    } = this.props

    const modalClasses = composeClassName(
      bem(null, [
        String(id).toLowerCase().replace(/_/g, '-'),
        size,
        system && 'system',
      ])
    )

    const dialogClasses = composeClassName(
      bem('dialog', size),
      modifiers?.length && bem('dialog', modifiers),
      className
    )

    const contentClasses = composeClassName(
      bem('content', size),
    )

    const overlayClasses = composeClassName(
      bem('overlay', overlayColor),
      system && `${BLOCK_NAME}_system`
    )

    const headerClasses = composeClassName(
      bem('header', headerTextSize),
      !subheaderText && bem('header', 'with-bottom-margin'),
      headerClassName,
    )

    const subHeaderClasses = composeClassName(
      bem('subheader'),
      subheaderClassName,
    )

    const dismissButtonClasses = composeClassName(
      bem('dismiss-button'),
      dismissButtonClass,
    )

    const symbol = isDefined(dismissSymbol)
      ? dismissSymbol
      : <span className={`${BLOCK_NAME}__dismiss-icon`} />

    return ReactDOM.createPortal((
      <Fragment>
        <div className={overlayClasses} />
        <div
          className={modalClasses}
          onKeyDown={this.handleKeyDown}
          tabIndex="0"
          ref={ref => this.modalContainerEl = ref}
        >
          <div className={dialogClasses}>
            <div className={contentClasses}>
              {dismissButton &&
                <Close
                  onClick={this.closeModal}
                  className={dismissButtonClasses}
                >
                  <div className={`${dismissButtonClasses}_symbol`}>
                    {dismissShowSymbol === true && symbol}
                  </div>
                  <div className={`${dismissButtonClasses}_text`}>
                    {dismissButtonText}
                  </div>
                </Close>
              }

              {sectionHeader &&
                <div className={headerClasses}>
                  <h2>{headerText}</h2>
                </div>
              }

              {subheaderText &&
                <div className={subHeaderClasses}>
                  {subheaderText}
                </div>
              }

              <div className={`${BLOCK_NAME}__body`}>
                {children}
              </div>
            </div>
          </div>
        </div>
      </Fragment>
    ), this.modalEl)
  }

}

const mapDispatchToProps = {
  hideModal,
  setModalScope,
}

const ConnectedModal = decorate(
  connect(
    isFirstModal,
    mapDispatchToProps,
  ),
  injectRouter,
)(Modal)

ConnectedModal.SIZES = Modal.SIZES
ConnectedModal.OVERLAY_COLORS = Modal.OVERLAY_COLORS
ConnectedModal.HEADER_SIZES = Modal.HEADER_SIZES
ConnectedModal.MODIFIERS = Modal.MODIFIERS

export default ConnectedModal
