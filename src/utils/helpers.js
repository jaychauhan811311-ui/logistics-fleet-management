import { format, formatDistanceToNow, parseISO, isValid } from 'date-fns'

// Date formatting utilities
export const formatDate = (date, formatStr = 'MMM dd, yyyy') => {
  if (!date) return 'N/A'
  const parsedDate = typeof date === 'string' ? parseISO(date) : date
  return isValid(parsedDate) ? format(parsedDate, formatStr) : 'Invalid Date'
}

export const formatDateTime = (date) => {
  return formatDate(date, 'MMM dd, yyyy HH:mm')
}

export const formatRelativeTime = (date) => {
  if (!date) return 'N/A'
  const parsedDate = typeof date === 'string' ? parseISO(date) : date
  return isValid(parsedDate) ? formatDistanceToNow(parsedDate, { addSuffix: true }) : 'Invalid Date'
}

// Number formatting
export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(amount)
}

export const formatNumber = (num) => {
  return new Intl.NumberFormat('en-US').format(num)
}

export const formatPercentage = (num, decimals = 1) => {
  return `${num.toFixed(decimals)}%`
}

// Status utilities
export const getStatusColor = (status) => {
  const statusColors = {
    active: 'status-online',
    'on-duty': 'status-online',
    delivered: 'status-online',
    completed: 'status-online',
    inactive: 'status-offline',
    'off-duty': 'status-offline',
    cancelled: 'status-offline',
    maintenance: 'status-warning',
    'in-progress': 'status-warning',
    'in-transit': 'status-warning',
    scheduled: 'status-warning',
    pending: 'status-warning',
    'on-leave': 'status-warning',
    urgent: 'status-danger',
    emergency: 'status-danger',
    overdue: 'status-danger'
  }
  return statusColors[status?.toLowerCase()] || 'status-offline'
}

export const getStatusLabel = (status) => {
  const statusLabels = {
    active: 'Active',
    inactive: 'Inactive',
    maintenance: 'In Maintenance',
    'on-duty': 'On Duty',
    'off-duty': 'Off Duty',
    'on-leave': 'On Leave',
    'in-transit': 'In Transit',
    delivered: 'Delivered',
    pending: 'Pending',
    cancelled: 'Cancelled',
    scheduled: 'Scheduled',
    'in-progress': 'In Progress',
    completed: 'Completed',
    emergency: 'Emergency',
    repair: 'Repair'
  }
  return statusLabels[status?.toLowerCase()] || status
}

export const getPriorityColor = (priority) => {
  const colors = {
    low: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
    medium: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    high: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    urgent: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
  }
  return colors[priority?.toLowerCase()] || colors.medium
}

// Vehicle utilities
export const getVehicleIcon = (type) => {
  const icons = {
    'heavy truck': '🚛',
    'delivery van': '🚐',
    'refrigerated truck': '🧊',
    'box truck': '📦',
    'cargo van': '🚚',
    'tanker': '⛽'
  }
  return icons[type?.toLowerCase()] || '🚗'
}

export const getFuelLevelColor = (level) => {
  if (level >= 60) return 'text-green-500'
  if (level >= 30) return 'text-yellow-500'
  return 'text-red-500'
}

export const getFuelLevelBg = (level) => {
  if (level >= 60) return 'bg-green-500'
  if (level >= 30) return 'bg-yellow-500'
  return 'bg-red-500'
}

// String utilities
export const truncateText = (text, maxLength = 50) => {
  if (!text || text.length <= maxLength) return text
  return `${text.substring(0, maxLength)}...`
}

export const generateId = (prefix = 'ID') => {
  return `${prefix}${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).substring(2, 5).toUpperCase()}`
}

// Calculation utilities
export const calculateProgress = (current, total) => {
  if (!total || total === 0) return 0
  return Math.min(Math.round((current / total) * 100), 100)
}

export const calculateGrowth = (current, previous) => {
  if (!previous || previous === 0) return 0
  return ((current - previous) / previous) * 100
}

// Search/Filter utilities
export const filterBySearchTerm = (items, searchTerm, fields) => {
  if (!searchTerm) return items
  const term = searchTerm.toLowerCase()
  return items.filter(item =>
    fields.some(field => {
      const value = field.split('.').reduce((obj, key) => obj?.[key], item)
      return value?.toString().toLowerCase().includes(term)
    })
  )
}

export const sortByField = (items, field, direction = 'asc') => {
  return [...items].sort((a, b) => {
    const aVal = field.split('.').reduce((obj, key) => obj?.[key], a)
    const bVal = field.split('.').reduce((obj, key) => obj?.[key], b)
    
    if (aVal < bVal) return direction === 'asc' ? -1 : 1
    if (aVal > bVal) return direction === 'asc' ? 1 : -1
    return 0
  })
}

// Validation utilities
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

export const isValidPhone = (phone) => {
  const regex = /^\+?[\d\s-()]{10,}$/
  return regex.test(phone)
}

// Local storage utilities
export const getFromStorage = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : defaultValue
  } catch {
    return defaultValue
  }
}

export const setToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

// Debounce utility
export const debounce = (func, wait) => {
  let timeout
  return (...args) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func.apply(this, args), wait)
  }
}
