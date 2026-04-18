import React, { useState } from 'react'
import { Plus, Wrench, DollarSign, AlertTriangle, CheckCircle, Clock, Pencil } from 'lucide-react'
import StatusBadge from '../components/Common/StatusBadge'
import Button from '../components/Common/Button'
import SearchBar from '../components/Common/SearchBar'
import Table from '../components/Common/Table'
import { PageLoader } from '../components/Common/LoadingSpinner'
import { useData } from '../context/DataContext'
import { useToast } from '../context/ToastContext'
import Modal from '../components/Common/Modal'
import { formatDate, formatCurrency, generateId } from '../utils/helpers'

const Maintenance = () => {
  const {
    maintenanceRecords: records,
    vehicles,
    addMaintenanceRecord,
    updateMaintenanceRecord,
    deleteMaintenanceRecord,
    loading,
  } = useData()
  const { success } = useToast()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingRecord, setEditingRecord] = useState(null)
  const [maintenanceForm, setMaintenanceForm] = useState({
    vehicleId: '',
    category: '',
    description: '',
    type: 'scheduled',
    vendor: '',
    cost: '',
    scheduledDate: new Date().toISOString().split('T')[0],
  })

  if (loading) {
    return <PageLoader />
  }

  const resetMaintenanceForm = () => {
    setMaintenanceForm({
      vehicleId: '',
      category: '',
      description: '',
      type: 'scheduled',
      vendor: '',
      cost: '',
      scheduledDate: new Date().toISOString().split('T')[0],
    })
  }

  const handleSaveMaintenance = async () => {
    const payload = {
      id: editingRecord?.id || generateId('MT'),
      vehicleId: maintenanceForm.vehicleId,
      type: maintenanceForm.type,
      category: maintenanceForm.category,
      description: maintenanceForm.description,
      status: editingRecord?.status || 'scheduled',
      scheduledDate: maintenanceForm.scheduledDate,
      completedDate: editingRecord?.completedDate || null,
      cost: Number(maintenanceForm.cost) || 0,
      vendor: maintenanceForm.vendor,
      technician: editingRecord?.technician || null,
      notes: editingRecord?.notes || '',
      nextScheduled: editingRecord?.nextScheduled || null,
    }

    if (editingRecord) {
      await updateMaintenanceRecord(editingRecord.id, payload)
      success('Maintenance updated')
    } else {
      await addMaintenanceRecord(payload)
      success('Maintenance scheduled')
    }

    setShowAddModal(false)
    setEditingRecord(null)
    resetMaintenanceForm()
  }

  const openCreateModal = () => {
    setEditingRecord(null)
    resetMaintenanceForm()
    setShowAddModal(true)
  }

  const openEditModal = (record) => {
    setEditingRecord(record)
    setMaintenanceForm({
      vehicleId: record.vehicleId || '',
      category: record.category || '',
      description: record.description || '',
      type: record.type || 'scheduled',
      vendor: record.vendor || '',
      cost: String(record.cost ?? ''),
      scheduledDate: record.scheduledDate || new Date().toISOString().split('T')[0],
    })
    setShowAddModal(true)
  }

  const filteredRecords = records.filter(record => {
    const vehicle = vehicles.find(v => v.id === record.vehicleId)
    const matchesSearch = record.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vehicle?.plateNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || record.status === statusFilter
    const matchesType = typeFilter === 'all' || record.type === typeFilter
    return matchesSearch && matchesStatus && matchesType
  })

  const getVehiclePlate = (vehicleId) => {
    const vehicle = vehicles.find(v => v.id === vehicleId)
    return vehicle?.plateNumber || 'Unknown'
  }

  const totalCost = records.reduce((sum, r) => sum + r.cost, 0)
  const pendingCount = records.filter(r => r.status === 'scheduled' || r.status === 'in-progress').length
  const completedCount = records.filter(r => r.status === 'completed').length

  const columns = [
    {
      header: 'Vehicle',
      field: 'vehicleId',
      sortable: true,
      render: (row) => (
        <span className="font-medium text-gray-900 dark:text-white">
          {getVehiclePlate(row.vehicleId)}
        </span>
      )
    },
    {
      header: 'Category',
      field: 'category',
      sortable: true,
      render: (row) => (
        <div>
          <p className="font-medium text-gray-900 dark:text-white">{row.category}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{row.description}</p>
        </div>
      )
    },
    {
      header: 'Type',
      field: 'type',
      sortable: true,
      render: (row) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          row.type === 'emergency' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
          row.type === 'repair' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
          'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
        }`}>
          {row.type.charAt(0).toUpperCase() + row.type.slice(1)}
        </span>
      )
    },
    {
      header: 'Status',
      field: 'status',
      sortable: true,
      render: (row) => <StatusBadge status={row.status} />
    },
    {
      header: 'Scheduled',
      field: 'scheduledDate',
      sortable: true,
      render: (row) => (
        <span className="text-gray-600 dark:text-gray-300">{formatDate(row.scheduledDate)}</span>
      )
    },
    {
      header: 'Cost',
      field: 'cost',
      sortable: true,
      render: (row) => (
        <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(row.cost)}</span>
      )
    },
    {
      header: 'Vendor',
      field: 'vendor',
      render: (row) => (
        <span className="text-gray-600 dark:text-gray-300">{row.vendor}</span>
      )
    },
    {
      header: '',
      field: 'actions',
      render: (row) => (
        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="sm"
            icon={Pencil}
            onClick={(e) => {
              e.stopPropagation()
              openEditModal(row)
            }}
          >
            Edit
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={async (e) => {
              e.stopPropagation()
              if (!window.confirm(`Delete maintenance record ${row.id}?`)) return
              await deleteMaintenanceRecord(row.id)
              success('Maintenance record deleted')
            }}
          >
            Delete
          </Button>
        </div>
      )
    }
  ]

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="section-title">Maintenance Management</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Schedule and track vehicle maintenance
          </p>
        </div>
        <Button variant="primary" icon={Plus} onClick={openCreateModal}>
          Schedule Maintenance
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-primary-100 dark:bg-primary-900/30">
              <Wrench size={20} className="text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{records.length}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Records</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-yellow-100 dark:bg-yellow-900/30">
              <Clock size={20} className="text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{pendingCount}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Pending</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-100 dark:bg-green-900/30">
              <CheckCircle size={20} className="text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{completedCount}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Completed</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-red-100 dark:bg-red-900/30">
              <DollarSign size={20} className="text-red-600 dark:text-red-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(totalCost)}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Cost</p>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Maintenance Alert */}
      <div className="p-4 rounded-xl bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800">
        <div className="flex items-center gap-3">
          <AlertTriangle size={20} className="text-yellow-600 dark:text-yellow-400" />
          <div>
            <p className="font-medium text-yellow-800 dark:text-yellow-200">
              Upcoming Maintenance
            </p>
            <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
              {records.filter(r => r.status === 'scheduled').length} vehicles have scheduled maintenance in the next 30 days
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col lg:flex-row gap-4">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search maintenance records..."
            className="lg:w-80"
          />
          <div className="flex flex-wrap gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="select-field w-auto"
            >
              <option value="all">All Statuses</option>
              <option value="scheduled">Scheduled</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="select-field w-auto"
            >
              <option value="all">All Types</option>
              <option value="scheduled">Scheduled</option>
              <option value="repair">Repair</option>
              <option value="emergency">Emergency</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <Table
          columns={columns}
          data={filteredRecords}
          emptyMessage="No maintenance records found"
        />
      </div>

      <Modal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false)
          setEditingRecord(null)
          resetMaintenanceForm()
        }}
        title={editingRecord ? 'Edit Maintenance Record' : 'Schedule Maintenance'}
        footer={(
          <>
            <Button
              variant="secondary"
              onClick={() => {
                setShowAddModal(false)
                setEditingRecord(null)
                resetMaintenanceForm()
              }}
            >
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSaveMaintenance}>
              {editingRecord ? 'Save Changes' : 'Save Record'}
            </Button>
          </>
        )}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label">Vehicle</label>
            <select
              className="select-field"
              value={maintenanceForm.vehicleId}
              onChange={(e) => setMaintenanceForm((prev) => ({ ...prev, vehicleId: e.target.value }))}
            >
              <option value="">Select Vehicle</option>
              {vehicles.map((vehicle) => (
                <option key={vehicle.id} value={vehicle.id}>{vehicle.plateNumber}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Type</label>
            <select
              className="select-field"
              value={maintenanceForm.type}
              onChange={(e) => setMaintenanceForm((prev) => ({ ...prev, type: e.target.value }))}
            >
              <option value="scheduled">Scheduled</option>
              <option value="repair">Repair</option>
              <option value="emergency">Emergency</option>
            </select>
          </div>
          {[
            ['category', 'Category'],
            ['vendor', 'Vendor'],
            ['cost', 'Cost'],
            ['scheduledDate', 'Scheduled Date'],
          ].map(([key, label]) => (
            <div key={key}>
              <label className="label">{label}</label>
              <input
                type={key === 'scheduledDate' ? 'date' : 'text'}
                className="input-field"
                value={maintenanceForm[key]}
                onChange={(e) => setMaintenanceForm((prev) => ({ ...prev, [key]: e.target.value }))}
              />
            </div>
          ))}
          <div className="md:col-span-2">
            <label className="label">Description</label>
            <textarea
              className="input-field min-h-24"
              value={maintenanceForm.description}
              onChange={(e) => setMaintenanceForm((prev) => ({ ...prev, description: e.target.value }))}
            />
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default Maintenance
