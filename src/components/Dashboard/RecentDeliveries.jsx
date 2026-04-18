import React from 'react'
import { motion } from 'framer-motion'
import { Package, ArrowRight, MapPin } from 'lucide-react'
import StatusBadge from '../Common/StatusBadge'
import { formatRelativeTime, truncateText } from '../../utils/helpers'

const RecentDeliveries = ({ shipments = [] }) => {
  const recentShipments = [...shipments]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.3 }}
      className="card"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Shipments</h3>
        <button className="text-sm text-primary-600 dark:text-primary-400 font-medium hover:underline">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {recentShipments.map((shipment, index) => (
          <motion.div
            key={shipment.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 dark:bg-dark-200 hover:bg-gray-100 dark:hover:bg-dark-300 transition-colors cursor-pointer"
          >
            <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/30">
              <Package size={20} className="text-primary-600 dark:text-primary-400" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium text-gray-900 dark:text-white text-sm">
                  {shipment.trackingNumber}
                </span>
                <StatusBadge status={shipment.status} size="sm" />
              </div>
              
              <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                <MapPin size={12} />
                <span>{truncateText(shipment.origin.address.split(',')[0], 20)}</span>
                <ArrowRight size={12} />
                <span>{truncateText(shipment.destination.address.split(',')[0], 20)}</span>
              </div>
              
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-gray-400 dark:text-gray-500">
                  {shipment.customer}
                </span>
                <span className="text-xs text-gray-400 dark:text-gray-500">
                  {formatRelativeTime(shipment.createdAt)}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default RecentDeliveries
