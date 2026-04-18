import React from 'react'
import { motion } from 'framer-motion'
import { Fuel, MapPin, Calendar, User, Settings } from 'lucide-react'
import StatusBadge from '../Common/StatusBadge'
import { formatDate, getFuelLevelBg, getVehicleIcon, formatNumber } from '../../utils/helpers'

const VehicleCard = ({ vehicle, onClick, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      onClick={() => onClick && onClick(vehicle)}
      className="card-hover group"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="text-3xl">{getVehicleIcon(vehicle.type)}</div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              {vehicle.plateNumber}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {vehicle.make} {vehicle.model}
            </p>
          </div>
        </div>
        <StatusBadge status={vehicle.status} />
      </div>

      {/* Fuel level */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Fuel size={16} />
            <span>Fuel Level</span>
          </div>
          <span className="text-sm font-medium text-gray-900 dark:text-white">
            {vehicle.fuelLevel}%
          </span>
        </div>
        <div className="h-2 bg-gray-100 dark:bg-dark-200 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${getFuelLevelBg(vehicle.fuelLevel)}`}
            style={{ width: `${vehicle.fuelLevel}%` }}
          />
        </div>
      </div>

      {/* Details grid */}
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
          <User size={14} />
          <span className="truncate">{vehicle.driver || 'Unassigned'}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
          <Settings size={14} />
          <span>{formatNumber(vehicle.mileage)} km</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
          <Calendar size={14} />
          <span>{vehicle.year}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
          <MapPin size={14} />
          <span>{vehicle.capacity}</span>
        </div>
      </div>

      {/* Next service */}
      <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500 dark:text-gray-400">Next Service</span>
          <span className="font-medium text-gray-900 dark:text-white">
            {formatDate(vehicle.nextService)}
          </span>
        </div>
      </div>
    </motion.div>
  )
}

export default VehicleCard
