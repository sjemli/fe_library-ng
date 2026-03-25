import { useLayoutEffect, useState } from 'react'
/**
 * DOM elements functions
 */

/**
 * Returns true if the element has focus
 * @param {Element} element
 * @returns {boolean}
 */
export const hasFocus = element => {
  if (element instanceof Element) {
    return document.activeElement === element
  }

  return false
}

/**
 * Get size of element - resize handled
 * @param {Object} ref
 * @return {Object} size
 * @return {Number} size.width
 * @return {Number} size.height
 */
export const useSize = ref => {
  const [size, setSize] = useState({ width: 0, height: 0 })

  useLayoutEffect(() => {
    const element = ref?.current || document.body
    let rtime
    let timeout = false
    const delta = 300

    /**
     * Check size for change
     * set new size to state
     */
    const updateSize = () => {
      const newWidth = element?.offsetWidth
      const newHeight = element?.offsetHeight

      if (size.width !== newWidth || size.height !== newHeight) {
        setSize({ width: element?.offsetWidth, height: element?.offsetHeight })
      }
    }

    /**
     * Check resizing treshold
     */
    const resizeEnd = () => {
      if (Date.now() - rtime < delta) {
        setTimeout(resizeEnd, delta)
      } else {
        timeout = false
        updateSize()
      }
    }

    /**
     * Resize handler
     */
    const checkResizing = () => {
      rtime = Date.now()
      if (timeout === false) {
        timeout = true
        setTimeout(resizeEnd, delta)
      }
    }

    const observer = new ResizeObserver(checkResizing)
    try {
      observer.observe(element)
    } catch (e) { /* just not observe */ }
    updateSize()
    return () => observer.disconnect()
  }, [ref, size, setSize])

  return size
}
