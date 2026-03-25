/**
 * Function copies text to clipboard
 *
 * @param {string} text
 * @returns {boolean}
 */
export const copyToClipboard = text => {
  const {
    clipboardData,
    document,
  } = window

  if (clipboardData && clipboardData.setData) {
    // IE specific code path to prevent textarea being shown while dialog is visible.
    return clipboardData.setData('Text', text)
  }

  if (document.queryCommandSupported && document.queryCommandSupported('copy')) {
    const textarea = document.createElement('textarea')
    textarea.textContent = text
    textarea.style.position = 'fixed'  // Prevent scrolling to bottom of page in MS Edge.
    document.body.appendChild(textarea)
    textarea.select()
    try {
      return document.execCommand('copy')
    } catch (ex) {

      // eslint-disable-next-line no-console
      console.warn('Copy to clipboard failed.', ex)
      return false
    } finally {
      document.body.removeChild(textarea)
    }
  }
  // eslint-disable-next-line no-console
  console.warn('Copy to clipboard failed.')
  return false
}
