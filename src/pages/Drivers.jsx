import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Plus, Star, Phone, Mail, MapPin, Calendar, Award, Truck, Download } from 'lucide-react'
import SearchBar from '../components/Common/SearchBar'
import StatusBadge from '../components/Common/StatusBadge'
import Button from '../components/Common/Button'
import Modal from '../components/Common/Modal'
import { PageLoader } from '../components/Common/LoadingSpinner'
import { useData } from '../context/DataContext'
import { useToast } from '../context/ToastContext'
import { dataApi } from '../services/api'
import { formatDate, formatNumber, filterBySearchTerm, generateId } from '../utils/helpers'
import useDebounce from '../hooks/useDebounce'

const Drivers = () => {
  const { drivers, addDriver, updateDriver, deleteDriver, loading } = useData()
  const { success, error } = useToast()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedDriver, setSelectedDriver] = useState(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingDriver, setEditingDriver] = useState(null)
  const [driverForm, setDriverForm] = useState({
    name: '',
    email: '',
    phone: '',
    licenseNumber: '',
    assignedVehicle: '',
    emergencyContact: '',
  })
  
  const debouncedSearch = useDebounce(searchTerm, 300)

  const filteredDrivers = useMemo(() => {
    let result = [...drivers]
    
    if (debouncedSearch) {
      result = filterBySearchTerm(result, debouncedSearch, ['name', 'email', 'phone', 'licenseNumber'])
    }
    
    if (statusFilter !== 'all') {
      result = result.filter(d => d.status === statusFilter)
    }
    
    return result
  }, [drivers, debouncedSearch, statusFilter])

  if (loading) {
    return <PageLoader />
  }

  const handleExport = () => {
    try {
      const url = dataApi.exportCollectionUrl('drivers', {
        search: debouncedSearch,
        status: statusFilter,
        sortField: 'name',
        sortDirection: 'asc',
        searchFields: ['name', 'email', 'phone', 'licenseNumber'],
      })
      window.open(url, '_blank', 'noopener,noreferrer')
      success('Drivers export started')
    } catch {
      error('Unable to export drivers')
    }
  }

  const handleCreateDriver = async () => {
    const payload = {
      id: editingDriver?.id || generateId('DR'),
      ...editingDriver,
      ...driverForm,
      status: editingDriver?.status || 'off-duty',
      rating: editingDriver?.rating || 4.5,
      totalTrips: editingDriver?.totalTrips || 0,
      totalDistance: editingDriver?.totalDistance || 0,
      joinDate: editingDriver?.joinDate || new Date().toISOString().split('T')[0],
      licenseExpiry:
        editingDriver?.licenseExpiry ||
        new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
      currentLocation: editingDriver?.currentLocation || null,
      avatar: editingDriver?.avatar || null,
    }

    if (editingDriver) {
      await updateDriver(editingDriver.id, payload)
      setSelectedDriver(payload)
      success('Driver updated')
    } else {
      await addDriver(payload)
      success('Driver added')
    }
    setShowAddModal(false)
    setEditingDriver(null)
    setDriverForm({
      name: '',
      email: '',
      phone: '',
      licenseNumber: '',
      assignedVehicle: '',
      emergencyContact: '',
    })
  }

  const openEditModal = (driver) => {
    setEditingDriver(driver)
    setDriverForm({
      name: driver.name || '',
      email: driver.email || '',
      phone: driver.phone || '',
      licenseNumber: driver.licenseNumber || '',
      assignedVehicle: driver.assignedVehicle || '',
      emergencyContact: driver.emergencyContact || '',
    })
    setShowAddModal(true)
  }

  const DriverCard = ({ driver, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      onClick={() => setSelectedDriver(driver)}
      className="card-hover"
    >
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
          {driver.name.charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-semibold text-gray-900 dark:text-white truncate">
              {driver.name}
            </h3>
            <StatusBadge status={driver.status} size="sm" />
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{driver.email}</p>
          
          <div className="flex items-center gap-4 mt-3 text-sm">
            <div className="flex items-center gap-1">
              <Star size={14} className="text-yellow-500 fill-yellow-500" />
              <span className="font-medium text-gray-900 dark:text-white">{driver.rating}</span>
            </div>
            <div className="text-gray-500 dark:text-gray-400">
              {formatNumber(driver.totalTrips)} trips
            </div>
            <div className="text-gray-500 dark:text-gray-400">
              {formatNumber(driver.totalDistance)} km
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="section-title">Driver Management</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage your driver roster and track performance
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
              setEditingDriver(null)
              setDriverForm({
                name: '',
                email: '',
                phone: '',
                licenseNumber: '',
                assignedVehicle: '',
                emergencyContact: '',
              })
              setShowAddModal(true)
            }}
          >
            Add Driver
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Drivers', value: drivers.length, color: 'primary' },
          { label: 'On Duty', value: drivers.filter(d => d.status === 'on-duty').length, color: 'green' },
          { label: 'Off Duty', value: drivers.filter(d => d.status === 'off-duty').length, color: 'gray' },
          { label: 'On Leave', value: drivers.filter(d => d.status === 'on-leave').length, color: 'yellow' },
        ].map((stat) => (
          <div key={stat.label} className="card">
            <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search drivers..."
            className="sm:w-80"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="select-field w-auto"
          >
            <option value="all">All Statuses</option>
            <option value="on-duty">On Duty</option>
            <option value="off-duty">Off Duty</option>
            <option value="on-leave">On Leave</option>
          </select>
        </div>
      </div>

      {/* Driver Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredDrivers.map((driver, index) => (
          <DriverCard key={driver.id} driver={driver} index={index} />
        ))}
      </div>

      {filteredDrivers.length === 0 && (
        <div className="card text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No drivers found.</p>
        </div>
      )}

      {/* Driver Details Modal */}
      <Modal
        isOpen={!!selectedDriver}
        onClose={() => setSelectedDriver(null)}
        title="Driver Details"
        size="lg"
      >
        {selectedDriver && (
          <div className="space-y-6">
            {/* Profile header */}
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-xl gradient-bg flex items-center justify-center text-white text-3xl font-bold">
                {selectedDriver.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {selectedDriver.name}
                </h3>
                <StatusBadge status={selectedDriver.status} size="md" />
              </div>
            </div>

            {/* Contact info */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-dark-200">
                <Mail size={18} className="text-gray-400" />
                <span className="text-sm text-gray-700 dark:text-gray-300">{selectedDriver.email}</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-dark-200">
                <Phone size={18} className="text-gray-400" />
                <span className="text-sm text-gray-700 dark:text-gray-300">{selectedDriver.phone}</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 rounded-xl bg-primary-50 dark:bg-primary-900/20">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Star size={18} className="text-yellow-500 fill-yellow-500" />
                  <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                    {selectedDriver.rating}
                  </span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Rating</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-secondary-50 dark:bg-secondary-900/20">
                <p className="text-2xl font-bold text-secondary-600 dark:text-secondary-400">
                  {formatNumber(selectedDriver.totalTrips)}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Total Trips</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-accent-50 dark:bg-accent-900/20">
                <p className="text-2xl font-bold text-accent-600 dark:text-accent-400">
                  {formatNumber(selectedDriver.totalDistance)}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Total km</p>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-gray-500 dark:text-gray-400">License Number</span>
                <span className="font-medium text-gray-900 dark:text-white">{selectedDriver.licenseNumber}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-gray-500 dark:text-gray-400">License Expiry</span>
                <span className="font-medium text-gray-900 dark:text-white">{formatDate(selectedDriver.licenseExpiry)}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-gray-500 dark:text-gray-400">Join Date</span>
                <span className="font-medium text-gray-900 dark:text-white">{formatDate(selectedDriver.joinDate)}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-gray-500 dark:text-gray-400">Assigned Vehicle</span>
                <span className="font-medium text-gray-900 dark:text-white">{selectedDriver.assignedVehicle || 'None'}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-gray-500 dark:text-gray-400">Emergency Contact</span>
                <span className="font-medium text-gray-900 dark:text-white">{selectedDriver.emergencyContact}</span>
              </div>

              <div className="flex gap-3 pt-4">
                <Button variant="primary" onClick={() => openEditModal(selectedDriver)}>Edit Driver</Button>
                <Button
                  variant="danger"
                  onClick={async () => {
                    if (!window.confirm(`Delete driver ${selectedDriver.name}?`)) return
                    await deleteDriver(selectedDriver.id)
                    setSelectedDriver(null)
                    success('Driver deleted')
                  }}
                >
                  Delete
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false)
          setEditingDriver(null)
        }}
        title={editingDriver ? 'Edit Driver' : 'Add Driver'}
        footer={(
          <>
            <Button variant="secondary" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleCreateDriver}>
              {editingDriver ? 'Save Changes' : 'Save Driver'}
            </Button>
          </>
        )}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            ['name', 'Full Name'],
            ['email', 'Email'],
            ['phone', 'Phone'],
            ['licenseNumber', 'License Number'],
            ['assignedVehicle', 'Assigned Vehicle'],
            ['emergencyContact', 'Emergency Contact'],
          ].map(([key, label]) => (
            <div key={key}>
              <label className="label">{label}</label>
              <input
                className="input-field"
                value={driverForm[key]}
                onChange={(e) => setDriverForm((prev) => ({ ...prev, [key]: e.target.value }))}
              />
            </div>
          ))}
        </div>
      </Modal>
    </div>
  )
}

export default Drivers
