import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, MapPin, Clock, DollarSign, Fuel, Pencil, Route as RouteIcon } from 'lucide-react'
import StatusBadge from '../components/Common/StatusBadge'
import Button from '../components/Common/Button'
import SearchBar from '../components/Common/SearchBar'
import { PageLoader } from '../components/Common/LoadingSpinner'
import { useData } from '../context/DataContext'
import { useToast } from '../context/ToastContext'
import Modal from '../components/Common/Modal'
import { formatCurrency, generateId } from '../utils/helpers'

const RoutesPage = () => {
  const { routes, addRoute, updateRoute, deleteRoute, loading } = useData()
  const { success } = useToast()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingRoute, setEditingRoute] = useState(null)
  const [routeForm, setRouteForm] = useState({
    name: '',
    origin: '',
    destination: '',
    distance: '',
    estimatedTime: '',
    stops: '',
  })

  if (loading) {
    return <PageLoader />
  }

  const resetRouteForm = () => {
    setRouteForm({
      name: '',
      origin: '',
      destination: '',
      distance: '',
      estimatedTime: '',
      stops: '',
    })
  }

  const handleSaveRoute = async () => {
    const payload = {
      id: editingRoute?.id || generateId('RT'),
      name: routeForm.name,
      origin: routeForm.origin,
      destination: routeForm.destination,
      distance: Number(routeForm.distance) || 0,
      estimatedTime: routeForm.estimatedTime,
      stops: Number(routeForm.stops) || 0,
      status: editingRoute?.status || 'active',
      frequency: editingRoute?.frequency || 'on-demand',
      assignedVehicles: editingRoute?.assignedVehicles || [],
      tollCost: Math.max(10, Math.round((Number(routeForm.distance) || 0) * 0.2)),
      fuelEstimate: Math.max(20, Math.round((Number(routeForm.distance) || 0) * 0.4)),
    }

    if (editingRoute) {
      await updateRoute(editingRoute.id, payload)
      success('Route updated')
    } else {
      await addRoute(payload)
      success('Route created')
    }

    setShowAddModal(false)
    setEditingRoute(null)
    resetRouteForm()
  }

  const openCreateModal = () => {
    setEditingRoute(null)
    resetRouteForm()
    setShowAddModal(true)
  }

  const openEditModal = (route) => {
    setEditingRoute(route)
    setRouteForm({
      name: route.name || '',
      origin: route.origin || '',
      destination: route.destination || '',
      distance: String(route.distance ?? ''),
      estimatedTime: route.estimatedTime || '',
      stops: String(route.stops ?? ''),
    })
    setShowAddModal(true)
  }

  const filteredRoutes = routes.filter(route => {
    const matchesSearch = route.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      route.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
      route.destination.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || route.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="section-title">Route Management</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Plan and optimize delivery routes
          </p>
        </div>
        <Button variant="primary" icon={Plus} onClick={openCreateModal}>
          Create Route
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-primary-100 dark:bg-primary-900/30">
              <RouteIcon size={20} className="text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{routes.length}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Routes</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-100 dark:bg-green-900/30">
              <MapPin size={20} className="text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {routes.filter(r => r.status === 'active').length}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Active Routes</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-accent-100 dark:bg-accent-900/30">
              <Fuel size={20} className="text-accent-600 dark:text-accent-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatCurrency(routes.reduce((sum, r) => sum + r.fuelEstimate, 0))}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Est. Fuel Costs</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-purple-100 dark:bg-purple-900/30">
              <DollarSign size={20} className="text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatCurrency(routes.reduce((sum, r) => sum + r.tollCost, 0))}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Tolls</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search routes..."
            className="sm:w-80"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="select-field w-auto"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Routes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredRoutes.map((route, index) => (
          <motion.div
            key={route.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="card-hover"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{route.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{route.id}</p>
              </div>
              <StatusBadge status={route.status} />
            </div>

            {/* Route visualization */}
            <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 dark:bg-dark-200 mb-4">
              <div className="flex flex-col items-center">
                <div className="w-3 h-3 rounded-full bg-primary-500" />
                <div className="w-0.5 h-8 bg-gray-300 dark:bg-gray-600" />
                <div className="w-3 h-3 rounded-full bg-secondary-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900 dark:text-white">{route.origin}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 my-2">{route.stops} stops</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{route.destination}</p>
              </div>
            </div>

            {/* Route details */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <MapPin size={14} className="text-gray-400" />
                <span className="text-gray-600 dark:text-gray-300">{route.distance} km</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock size={14} className="text-gray-400" />
                <span className="text-gray-600 dark:text-gray-300">{route.estimatedTime}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Fuel size={14} className="text-gray-400" />
                <span className="text-gray-600 dark:text-gray-300">{formatCurrency(route.fuelEstimate)}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <DollarSign size={14} className="text-gray-400" />
                <span className="text-gray-600 dark:text-gray-300">{formatCurrency(route.tollCost)}</span>
              </div>
            </div>

            {/* Assigned vehicles */}
            <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Assigned Vehicles</p>
              <div className="flex flex-wrap gap-2">
                {route.assignedVehicles.length > 0 ? (
                  route.assignedVehicles.map(v => (
                    <span key={v} className="px-2 py-1 text-xs font-medium bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400 rounded-md">
                      {v}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-gray-400 dark:text-gray-500 italic">No vehicles assigned</span>
                )}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" icon={Pencil} onClick={() => openEditModal(route)}>
                  Edit Route
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={async () => {
                    if (!window.confirm(`Delete route ${route.name}?`)) return
                    await deleteRoute(route.id)
                    success('Route deleted')
                  }}
                >
                  Delete Route
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredRoutes.length === 0 && (
        <div className="card text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No routes found.</p>
        </div>
      )}

      <Modal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false)
          setEditingRoute(null)
          resetRouteForm()
        }}
        title={editingRoute ? 'Edit Route' : 'Create Route'}
        footer={(
          <>
            <Button
              variant="secondary"
              onClick={() => {
                setShowAddModal(false)
                setEditingRoute(null)
                resetRouteForm()
              }}
            >
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSaveRoute}>
              {editingRoute ? 'Save Changes' : 'Save Route'}
            </Button>
          </>
        )}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            ['name', 'Route Name'],
            ['origin', 'Origin'],
            ['destination', 'Destination'],
            ['distance', 'Distance (km)'],
            ['estimatedTime', 'Estimated Time'],
            ['stops', 'Stops'],
          ].map(([key, label]) => (
            <div key={key}>
              <label className="label">{label}</label>
              <input
                className="input-field"
                value={routeForm[key]}
                onChange={(e) => setRouteForm((prev) => ({ ...prev, [key]: e.target.value }))}
              />
            </div>
          ))}
        </div>
      </Modal>
    </div>
  )
}

export default RoutesPage
