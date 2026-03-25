import React from 'react'
import './CardDashboard.scss'

const BLOCK_NAME = 'lib-card-dashboard'

/**
 * Dashboard layour for cards
 * @return {ReactElement}
 */
const CardDashboard = ({ children }) => {
  return (
    <div className={BLOCK_NAME}>
      {children}
    </div>
  )
}

export default CardDashboard
