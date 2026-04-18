import React from 'react'
import { motion } from 'framer-motion'
import {
  Truck,
  Fuel,
  MapPin,
  Calendar,
  User,
  Settings,
  Shield,
  Clock,
  Wrench,
  X,
  Trash2
} from 'lucide-react'
import StatusBadge from '../Common/StatusBadge'
import Button from '../Common/Button'
import { formatDate, formatNumber, getFuelLevelBg, getVehicleIcon } from '../../utils/helpers'

const VehicleDetails = ({ vehicle, onClose, onEdit, onDelete }) => {
  if (!vehicle) return null

  const detailItems = [
    { icon: Truck, label: 'Type', value: vehicle.type },
    { icon: Calendar, label: 'Year', value: vehicle.year },
    { icon: Settings, label: 'Mileage', value: `${formatNumber(vehicle.mileage)} km` },
    { icon: Fuel, label: 'Fuel Type', value: vehicle.fuelType },
    { icon: MapPin, label: 'Capacity', value: vehicle.capacity },
    { icon: Shield, label: 'Insurance Expiry', value: formatDate(vehicle.insuranceExpiry) },
    { icon: Clock, label: 'Last Service', value: formatDate(vehicle.lastService) },
    { icon: Wrench, label: 'Next Service', value: formatDate(vehicle.nextService) },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="card h-fit sticky top-24"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="text-5xl">{getVehicleIcon(vehicle.type)}</div>
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {vehicle.plateNumber}
            </h2>
            <p className="text-gray-500 dark:text-gray-400">
              {vehicle.make} {vehicle.model}
            </p>
            <div className="mt-2">
              <StatusBadge status={vehicle.status} size="lg" />
            </div>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-200 transition-colors"
        >
          <X size={20} className="text-gray-400" />
        </button>
      </div>

      {/* Fuel level */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Fuel Level</span>
          <span className="text-lg font-bold text-gray-900 dark:text-white">{vehicle.fuelLevel}%</span>
        </div>
        <div className="h-3 bg-gray-100 dark:bg-dark-200 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${getFuelLevelBg(vehicle.fuelLevel)}`}
            style={{ width: `${vehicle.fuelLevel}%` }}
          />
        </div>
      </div>

      {/* Driver info */}
      <div className="p-4 rounded-xl bg-gray-50 dark:bg-dark-200 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
            <User size={24} className="text-primary-600 dark:text-primary-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Assigned Driver</p>
            <p className="font-semibold text-gray-900 dark:text-white">
              {vehicle.driver || 'No driver assigned'}
            </p>
          </div>
        </div>
      </div>

      {/* Details grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {detailItems.map((item, index) => (
          <div key={index} className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-gray-100 dark:bg-dark-200">
              <item.icon size={16} className="text-gray-500 dark:text-gray-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">{item.label}</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <Button variant="primary" fullWidth icon={Settings} onClick={() => onEdit(vehicle)}>
          Edit Vehicle
        </Button>
        <Button variant="danger" fullWidth icon={Trash2} onClick={() => onDelete(vehicle)}>
          Delete
        </Button>
      </div>
    </motion.div>
  )
}

export default VehicleDetails
