import React from 'react'
import { getStatusColor, getStatusLabel } from '../../utils/helpers'

const StatusBadge = ({ status, size = 'md', showDot = true, className = '' }) => {
  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm'
  }

  const dotSizes = {
    sm: 'w-1.5 h-1.5',
    md: 'w-2 h-2',
    lg: 'w-2.5 h-2.5'
  }

  const statusColorClass = getStatusColor(status)
  const label = getStatusLabel(status)

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 font-medium rounded-full
        ${sizes[size]}
        ${statusColorClass}
        ${className}
      `}
    >
      {showDot && (
        <span className={`${dotSizes[size]} rounded-full bg-current opacity-70`} />
      )}
      {label}
    </span>
  )
}

export default StatusBadge
