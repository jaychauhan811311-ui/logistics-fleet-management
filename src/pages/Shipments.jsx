import React, { useState, useMemo } from 'react'
import { Plus, Search, Filter, Package, MapPin, ArrowRight, Clock, DollarSign, Eye, Download } from 'lucide-react'
import SearchBar from '../components/Common/SearchBar'
import StatusBadge from '../components/Common/StatusBadge'
import Button from '../components/Common/Button'
import Modal from '../components/Common/Modal'
import Table from '../components/Common/Table'
import { PageLoader } from '../components/Common/LoadingSpinner'
import { useData } from '../context/DataContext'
import { useToast } from '../context/ToastContext'
import { dataApi } from '../services/api'
import { formatDate, formatDateTime, formatCurrency, truncateText, getPriorityColor, filterBySearchTerm, generateId } from '../utils/helpers'
import useDebounce from '../hooks/useDebounce'

const Shipments = () => {
  const { shipments, addShipment, updateShipment, deleteShipment, loading } = useData()
  const { success, error } = useToast()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [selectedShipment, setSelectedShipment] = useState(null)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editingShipment, setEditingShipment] = useState(null)
  const [shipmentForm, setShipmentForm] = useState({
    customer: '',
    customerEmail: '',
    origin: '',
    destination: '',
    weight: '',
    items: '',
    priority: 'medium',
    price: '',
  })
  const [sortField, setSortField] = useState('createdAt')
  const [sortDirection, setSortDirection] = useState('desc')
  
  const debouncedSearch = useDebounce(searchTerm, 300)

  if (loading) {
    return <PageLoader />
  }

  const handleExport = () => {
    try {
      const url = dataApi.exportCollectionUrl('shipments', {
        search: debouncedSearch,
        status: statusFilter,
        priority: priorityFilter,
        sortField,
        sortDirection,
        searchFields: ['trackingNumber', 'customer', 'origin.address', 'destination.address'],
      })
      window.open(url, '_blank', 'noopener,noreferrer')
      success('Shipments export started')
    } catch {
      error('Unable to export shipments')
    }
  }

  const handleCreateShipment = async () => {
    const payload = {
      id: editingShipment?.id || generateId('SH'),
      trackingNumber: editingShipment?.trackingNumber || `LFP-${Date.now()}`,
      status: editingShipment?.status || 'pending',
      ...editingShipment,
      origin: { address: shipmentForm.origin, lat: 0, lng: 0 },
      destination: { address: shipmentForm.destination, lat: 0, lng: 0 },
      customer: shipmentForm.customer,
      customerEmail: shipmentForm.customerEmail,
      weight: shipmentForm.weight,
      dimensions: 'Custom',
      items: Number(shipmentForm.items) || 0,
      priority: shipmentForm.priority,
      vehicle: null,
      driver: null,
      estimatedDelivery: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
      actualDelivery: editingShipment?.actualDelivery || null,
      createdAt: editingShipment?.createdAt || new Date().toISOString(),
      price: Number(shipmentForm.price) || 0,
      notes: editingShipment?.notes || '',
      progress: editingShipment?.progress || 0,
    }

    if (editingShipment) {
      await updateShipment(editingShipment.id, payload)
      setSelectedShipment(payload)
      success('Shipment updated')
    } else {
      await addShipment(payload)
      success('Shipment created')
    }
    setShowCreateModal(false)
    setEditingShipment(null)
    setShipmentForm({
      customer: '',
      customerEmail: '',
      origin: '',
      destination: '',
      weight: '',
      items: '',
      priority: 'medium',
      price: '',
    })
  }

  const openEditShipmentModal = (shipment) => {
    setEditingShipment(shipment)
    setShipmentForm({
      customer: shipment.customer || '',
      customerEmail: shipment.customerEmail || '',
      origin: shipment.origin?.address || '',
      destination: shipment.destination?.address || '',
      weight: shipment.weight || '',
      items: String(shipment.items || ''),
      priority: shipment.priority || 'medium',
      price: String(shipment.price || ''),
    })
    setShowCreateModal(true)
  }

  const filteredShipments = useMemo(() => {
    let result = [...shipments]
    
    if (debouncedSearch) {
      result = filterBySearchTerm(result, debouncedSearch, [
        'trackingNumber', 'customer', 'origin.address', 'destination.address'
      ])
    }
    
    if (statusFilter !== 'all') {
      result = result.filter(s => s.status === statusFilter)
    }
    
    if (priorityFilter !== 'all') {
      result = result.filter(s => s.priority === priorityFilter)
    }
    
    return result.sort((a, b) => {
      const aVal = a[sortField]
      const bVal = b[sortField]
      const dir = sortDirection === 'asc' ? 1 : -1
      return aVal > bVal ? dir : -dir
    })
  }, [shipments, debouncedSearch, statusFilter, priorityFilter, sortField, sortDirection])

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const columns = [
    {
      header: 'Tracking #',
      field: 'trackingNumber',
      sortable: true,
      render: (row) => (
        <div>
          <p className="font-medium text-gray-900 dark:text-white">{row.trackingNumber}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{row.items} items</p>
        </div>
      )
    },
    {
      header: 'Customer',
      field: 'customer',
      sortable: true,
      render: (row) => (
        <span className="text-gray-700 dark:text-gray-300">{row.customer}</span>
      )
    },
    {
      header: 'Route',
      field: 'origin',
      render: (row) => (
        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-600 dark:text-gray-400 truncate max-w-[100px]">
            {row.origin.address.split(',')[0]}
          </span>
          <ArrowRight size={14} className="text-gray-400 flex-shrink-0" />
          <span className="text-gray-600 dark:text-gray-400 truncate max-w-[100px]">
            {row.destination.address.split(',')[0]}
          </span>
        </div>
      )
    },
    {
      header: 'Status',
      field: 'status',
      sortable: true,
      render: (row) => <StatusBadge status={row.status} />
    },
    {
      header: 'Priority',
      field: 'priority',
      sortable: true,
      render: (row) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(row.priority)}`}>
          {row.priority.charAt(0).toUpperCase() + row.priority.slice(1)}
        </span>
      )
    },
    {
      header: 'Est. Delivery',
      field: 'estimatedDelivery',
      sortable: true,
      render: (row) => (
        <span className="text-gray-600 dark:text-gray-300">{formatDateTime(row.estimatedDelivery)}</span>
      )
    },
    {
      header: 'Price',
      field: 'price',
      sortable: true,
      render: (row) => (
        <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(row.price)}</span>
      )
    },
    {
      header: '',
      field: 'actions',
      render: (row) => (
        <button
          onClick={(e) => {
            e.stopPropagation()
            setSelectedShipment(row)
          }}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-200 transition-colors"
        >
          <Eye size={16} className="text-gray-400" />
        </button>
      )
    }
  ]

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="section-title">Shipment Management</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Track and manage all shipments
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
              setEditingShipment(null)
              setShowCreateModal(true)
            }}
          >
            Create Shipment
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: 'Total', value: shipments.length, color: 'bg-gray-100 dark:bg-dark-100' },
          { label: 'Pending', value: shipments.filter(s => s.status === 'pending').length, color: 'bg-yellow-50 dark:bg-yellow-900/20' },
          { label: 'In Transit', value: shipments.filter(s => s.status === 'in-transit').length, color: 'bg-blue-50 dark:bg-blue-900/20' },
          { label: 'Delivered', value: shipments.filter(s => s.status === 'delivered').length, color: 'bg-green-50 dark:bg-green-900/20' },
          { label: 'Cancelled', value: shipments.filter(s => s.status === 'cancelled').length, color: 'bg-red-50 dark:bg-red-900/20' },
        ].map((stat) => (
          <div key={stat.label} className={`rounded-xl p-4 ${stat.color}`}>
            <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col lg:flex-row gap-4">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search shipments..."
            className="lg:w-80"
          />
          <div className="flex flex-wrap gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="select-field w-auto"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="in-transit">In Transit</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="select-field w-auto"
            >
              <option value="all">All Priorities</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <Table
          columns={columns}
          data={filteredShipments}
          sortField={sortField}
          sortDirection={sortDirection}
          onSort={handleSort}
          onRowClick={setSelectedShipment}
          emptyMessage="No shipments found"
        />
      </div>

      {/* Shipment Details Modal */}
      <Modal
        isOpen={!!selectedShipment}
        onClose={() => setSelectedShipment(null)}
        title="Shipment Details"
        size="lg"
      >
        {selectedShipment && (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  {selectedShipment.trackingNumber}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Created {formatDateTime(selectedShipment.createdAt)}
                </p>
              </div>
              <StatusBadge status={selectedShipment.status} size="lg" />
            </div>

            {/* Progress */}
            {selectedShipment.status === 'in-transit' && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-500 dark:text-gray-400">Delivery Progress</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {selectedShipment.progress}%
                  </span>
                </div>
                <div className="h-2 bg-gray-100 dark:bg-dark-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary-500 rounded-full transition-all"
                    style={{ width: `${selectedShipment.progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Route */}
            <div className="p-4 rounded-xl bg-gray-50 dark:bg-dark-200">
              <div className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-primary-500" />
                  <div className="w-0.5 h-12 bg-gray-300 dark:bg-gray-600" />
                  <div className="w-3 h-3 rounded-full bg-secondary-500" />
                </div>
                <div className="flex-1 space-y-6">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Origin</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white mt-1">
                      {selectedShipment.origin.address}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Destination</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white mt-1">
                      {selectedShipment.destination.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 rounded-lg bg-gray-50 dark:bg-dark-200">
                <p className="text-xs text-gray-500 dark:text-gray-400">Customer</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{selectedShipment.customer}</p>
              </div>
              <div className="p-3 rounded-lg bg-gray-50 dark:bg-dark-200">
                <p className="text-xs text-gray-500 dark:text-gray-400">Weight</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{selectedShipment.weight}</p>
              </div>
              <div className="p-3 rounded-lg bg-gray-50 dark:bg-dark-200">
                <p className="text-xs text-gray-500 dark:text-gray-400">Items</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{selectedShipment.items} items</p>
              </div>
              <div className="p-3 rounded-lg bg-gray-50 dark:bg-dark-200">
                <p className="text-xs text-gray-500 dark:text-gray-400">Price</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(selectedShipment.price)}</p>
              </div>
              <div className="p-3 rounded-lg bg-gray-50 dark:bg-dark-200">
                <p className="text-xs text-gray-500 dark:text-gray-400">Driver</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{selectedShipment.driver || 'Unassigned'}</p>
              </div>
              <div className="p-3 rounded-lg bg-gray-50 dark:bg-dark-200">
                <p className="text-xs text-gray-500 dark:text-gray-400">Vehicle</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{selectedShipment.vehicle || 'Unassigned'}</p>
              </div>
            </div>

            {/* Notes */}
            {selectedShipment.notes && (
              <div className="p-4 rounded-xl bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800">
                <p className="text-xs text-yellow-600 dark:text-yellow-400 font-medium uppercase tracking-wide mb-1">Notes</p>
                <p className="text-sm text-yellow-800 dark:text-yellow-200">{selectedShipment.notes}</p>
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <Button variant="primary" onClick={() => openEditShipmentModal(selectedShipment)}>
                Edit Shipment
              </Button>
              <Button
                variant="danger"
                onClick={async () => {
                  if (!window.confirm(`Delete shipment ${selectedShipment.trackingNumber}?`)) return
                  await deleteShipment(selectedShipment.id)
                  setSelectedShipment(null)
                  success('Shipment deleted')
                }}
              >
                Delete
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={showCreateModal}
        onClose={() => {
          setShowCreateModal(false)
          setEditingShipment(null)
        }}
        title={editingShipment ? 'Edit Shipment' : 'Create Shipment'}
        footer={(
          <>
            <Button variant="secondary" onClick={() => setShowCreateModal(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleCreateShipment}>
              {editingShipment ? 'Save Changes' : 'Create Shipment'}
            </Button>
          </>
        )}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            ['customer', 'Customer'],
            ['customerEmail', 'Customer Email'],
            ['origin', 'Origin Address'],
            ['destination', 'Destination Address'],
            ['weight', 'Weight'],
            ['items', 'Items'],
            ['price', 'Price'],
          ].map(([key, label]) => (
            <div key={key} className={key === 'origin' || key === 'destination' ? 'md:col-span-2' : ''}>
              <label className="label">{label}</label>
              <input
                className="input-field"
                value={shipmentForm[key]}
                onChange={(e) => setShipmentForm((prev) => ({ ...prev, [key]: e.target.value }))}
              />
            </div>
          ))}
          <div>
            <label className="label">Priority</label>
            <select
              className="select-field"
              value={shipmentForm.priority}
              onChange={(e) => setShipmentForm((prev) => ({ ...prev, priority: e.target.value }))}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default Shipments
