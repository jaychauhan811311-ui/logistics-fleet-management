import React, { useState, useMemo } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Plus, Grid3X3, List, Filter, Download } from 'lucide-react'
import VehicleCard from '../components/Fleet/VehicleCard'
import VehicleList from '../components/Fleet/VehicleList'
import VehicleDetails from '../components/Fleet/VehicleDetails'
import AddVehicleModal from '../components/Fleet/AddVehicleModal'
import SearchBar from '../components/Common/SearchBar'
import Button from '../components/Common/Button'
import { PageLoader } from '../components/Common/LoadingSpinner'
import { useData } from '../context/DataContext'
import { useToast } from '../context/ToastContext'
import { dataApi } from '../services/api'
import { filterBySearchTerm, sortByField } from '../utils/helpers'
import useDebounce from '../hooks/useDebounce'

const Fleet = () => {
  const { vehicles, addVehicle, updateVehicle, deleteVehicle, loading } = useData()
  const { success, error } = useToast()
  const [searchTerm, setSearchTerm] = useState('')
  const [viewMode, setViewMode] = useState('grid') // 'grid' | 'list'
  const [selectedVehicle, setSelectedVehicle] = useState(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingVehicle, setEditingVehicle] = useState(null)
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [sortField, setSortField] = useState('plateNumber')
  const [sortDirection, setSortDirection] = useState('asc')

  const debouncedSearch = useDebounce(searchTerm, 300)

  const vehicleTypes = [...new Set(vehicles.map(v => v.type))]
  const statuses = ['all', 'active', 'maintenance', 'inactive']

  const filteredVehicles = useMemo(() => {
    let result = [...vehicles]

    // Search filter
    if (debouncedSearch) {
      result = filterBySearchTerm(result, debouncedSearch, [
        'plateNumber', 'make', 'model', 'type', 'driver'
      ])
    }

    // Status filter
    if (statusFilter !== 'all') {
      result = result.filter(v => v.status === statusFilter)
    }

    // Type filter
    if (typeFilter !== 'all') {
      result = result.filter(v => v.type === typeFilter)
    }

    // Sort
    result = sortByField(result, sortField, sortDirection)

    return result
  }, [vehicles, debouncedSearch, statusFilter, typeFilter, sortField, sortDirection])

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  if (loading) {
    return <PageLoader />
  }

  const handleExport = () => {
    try {
      const url = dataApi.exportCollectionUrl('vehicles', {
        search: debouncedSearch,
        status: statusFilter,
        type: typeFilter,
        sortField,
        sortDirection,
        searchFields: ['plateNumber', 'make', 'model', 'type', 'driver'],
      })
      window.open(url, '_blank', 'noopener,noreferrer')
      success('Vehicles export started')
    } catch (err) {
      error('Unable to export vehicles')
    }
  }

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="section-title">Fleet Management</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage and monitor your vehicle fleet
          </p>
        </div>
        <div className="flex items-center gap-3">
        <Button variant="secondary" icon={Download} onClick={handleExport}>
          Export
        </Button>
          <Button
            variant="primary"
            icon={Plus}
            onClick={() => {
              setEditingVehicle(null)
              setShowAddModal(true)
            }}
          >
            Add Vehicle
          </Button>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="card">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          {/* Search */}
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search vehicles..."
            className="lg:w-80"
          />

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3 flex-1">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="select-field w-auto"
            >
              <option value="all">All Statuses</option>
              {statuses.slice(1).map(status => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="select-field w-auto"
            >
              <option value="all">All Types</option>
              {vehicleTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-2 bg-gray-100 dark:bg-dark-200 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-all ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-dark-100 shadow-sm text-primary-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Grid3X3 size={18} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-all ${
                viewMode === 'list'
                  ? 'bg-white dark:bg-dark-100 shadow-sm text-primary-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <List size={18} />
            </button>
          </div>
        </div>

        {/* Results count */}
        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing <span className="font-medium text-gray-900 dark:text-white">{filteredVehicles.length}</span> of{' '}
            <span className="font-medium text-gray-900 dark:text-white">{vehicles.length}</span> vehicles
          </p>
        </div>
      </div>

      {/* Content */}
      <div className={`grid gap-6 ${selectedVehicle && viewMode === 'grid' ? 'lg:grid-cols-[1fr,400px]' : ''}`}>
        <div>
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredVehicles.map((vehicle, index) => (
                <VehicleCard
                  key={vehicle.id}
                  vehicle={vehicle}
                  onClick={setSelectedVehicle}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <VehicleList
              vehicles={filteredVehicles}
              sortField={sortField}
              sortDirection={sortDirection}
              onSort={handleSort}
              onVehicleClick={setSelectedVehicle}
            />
          )}

          {filteredVehicles.length === 0 && (
            <div className="card text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">No vehicles found matching your criteria.</p>
            </div>
          )}
        </div>

        {/* Vehicle Details Panel */}
        <AnimatePresence>
          {selectedVehicle && viewMode === 'grid' && (
            <VehicleDetails
              vehicle={selectedVehicle}
              onClose={() => setSelectedVehicle(null)}
              onEdit={(vehicle) => {
                setEditingVehicle(vehicle)
                setShowAddModal(true)
              }}
              onDelete={async (vehicle) => {
                if (!window.confirm(`Delete vehicle ${vehicle.plateNumber}?`)) return
                await deleteVehicle(vehicle.id)
                setSelectedVehicle(null)
                success('Vehicle deleted')
              }}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Add Vehicle Modal */}
      <AddVehicleModal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false)
          setEditingVehicle(null)
        }}
        onSave={
          editingVehicle
            ? async (vehicle) => {
                const updatedVehicle = await updateVehicle(editingVehicle.id, vehicle)
                setSelectedVehicle(updatedVehicle)
                success('Vehicle updated')
              }
            : async (vehicle) => {
                await addVehicle(vehicle)
                success('Vehicle added')
              }
        }
        initialVehicle={editingVehicle}
      />
    </div>
  )
}

export default Fleet
