import React from 'react'
import { motion } from 'framer-motion'
import { Truck, AlertTriangle, CheckCircle, XCircle } from 'lucide-react'

const FleetOverview = ({ vehicles = [] }) => {
  const statusCounts = vehicles.reduce((acc, vehicle) => {
    acc[vehicle.status] = (acc[vehicle.status] || 0) + 1
    return acc
  }, {})

  const statusConfig = [
    { key: 'active', label: 'Active', icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-900/30' },
    { key: 'maintenance', label: 'In Maintenance', icon: AlertTriangle, color: 'text-yellow-500', bg: 'bg-yellow-100 dark:bg-yellow-900/30' },
    { key: 'inactive', label: 'Inactive', icon: XCircle, color: 'text-gray-500', bg: 'bg-gray-100 dark:bg-gray-800' }
  ]

  const activePercentage = vehicles.length ? ((statusCounts.active || 0) / vehicles.length) * 100 : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2 }}
      className="card"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Fleet Overview</h3>
        <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/30">
          <Truck size={20} className="text-primary-600 dark:text-primary-400" />
        </div>
      </div>

      {/* Progress circle */}
      <div className="flex items-center justify-center mb-6">
        <div className="relative w-32 h-32">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="currentColor"
              strokeWidth="12"
              fill="none"
              className="text-gray-100 dark:text-dark-200"
            />
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="currentColor"
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
              className="text-primary-500"
              strokeDasharray={`${activePercentage * 3.51} 351`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-gray-900 dark:text-white">
              {vehicles.length}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">Vehicles</span>
          </div>
        </div>
      </div>

      {/* Status breakdown */}
      <div className="space-y-3">
        {statusConfig.map((status) => (
          <div key={status.key} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${status.bg}`}>
                <status.icon size={16} className={status.color} />
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-300">{status.label}</span>
            </div>
            <span className="text-sm font-semibold text-gray-900 dark:text-white">
              {statusCounts[status.key] || 0}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default FleetOverview
