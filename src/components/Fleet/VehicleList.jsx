import React from 'react'
import { motion } from 'framer-motion'
import { Fuel, MapPin, Settings, User, MoreVertical } from 'lucide-react'
import Table from '../Common/Table'
import StatusBadge from '../Common/StatusBadge'
import { formatDate, formatNumber, getFuelLevelBg, getVehicleIcon } from '../../utils/helpers'

const VehicleList = ({ vehicles, sortField, sortDirection, onSort, onVehicleClick }) => {
  const columns = [
    {
      header: 'Vehicle',
      field: 'plateNumber',
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="text-2xl">{getVehicleIcon(row.type)}</div>
          <div>
            <p className="font-medium text-gray-900 dark:text-white">{row.plateNumber}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {row.make} {row.model} ({row.year})
            </p>
          </div>
        </div>
      )
    },
    {
      header: 'Type',
      field: 'type',
      sortable: true,
      render: (row) => (
        <span className="text-gray-600 dark:text-gray-300">{row.type}</span>
      )
    },
    {
      header: 'Status',
      field: 'status',
      sortable: true,
      render: (row) => <StatusBadge status={row.status} />
    },
    {
      header: 'Driver',
      field: 'driver',
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-2">
          <User size={14} className="text-gray-400" />
          <span className={row.driver ? 'text-gray-700 dark:text-gray-300' : 'text-gray-400 dark:text-gray-500 italic'}>
            {row.driver || 'Unassigned'}
          </span>
        </div>
      )
    },
    {
      header: 'Fuel',
      field: 'fuelLevel',
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-2 min-w-[100px]">
          <div className="flex-1 h-2 bg-gray-100 dark:bg-dark-200 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full ${getFuelLevelBg(row.fuelLevel)}`}
              style={{ width: `${row.fuelLevel}%` }}
            />
          </div>
          <span className="text-xs font-medium text-gray-600 dark:text-gray-400 w-10">
            {row.fuelLevel}%
          </span>
        </div>
      )
    },
    {
      header: 'Mileage',
      field: 'mileage',
      sortable: true,
      render: (row) => (
        <span className="text-gray-600 dark:text-gray-300">
          {formatNumber(row.mileage)} km
        </span>
      )
    },
    {
      header: 'Next Service',
      field: 'nextService',
      sortable: true,
      render: (row) => (
        <span className="text-gray-600 dark:text-gray-300">
          {formatDate(row.nextService)}
        </span>
      )
    },
    {
      header: '',
      field: 'actions',
      width: '50px',
      render: (row) => (
        <button 
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-200 transition-colors"
          onClick={(e) => {
            e.stopPropagation()
            // Handle more actions
          }}
        >
          <MoreVertical size={16} className="text-gray-400" />
        </button>
      )
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="card overflow-hidden"
    >
      <Table
        columns={columns}
        data={vehicles}
        sortField={sortField}
        sortDirection={sortDirection}
        onSort={onSort}
        onRowClick={onVehicleClick}
        emptyMessage="No vehicles found"
      />
    </motion.div>
  )
}

export default VehicleList
