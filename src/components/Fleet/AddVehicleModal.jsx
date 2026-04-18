import React, { useEffect, useState } from 'react'
import Modal from '../Common/Modal'
import Button from '../Common/Button'
import { Save, X } from 'lucide-react'
import { generateId } from '../../utils/helpers'

const vehicleTypes = [
  'Heavy Truck',
  'Delivery Van',
  'Refrigerated Truck',
  'Box Truck',
  'Cargo Van',
  'Tanker',
]

const fuelTypes = ['Diesel', 'Gasoline', 'Electric', 'Hybrid', 'CNG']

const getInitialState = (vehicle) => ({
  plateNumber: vehicle?.plateNumber || '',
  type: vehicle?.type || 'Heavy Truck',
  make: vehicle?.make || '',
  model: vehicle?.model || '',
  year: vehicle?.year || new Date().getFullYear(),
  fuelType: vehicle?.fuelType || 'Diesel',
  capacity: vehicle?.capacity || '',
  insuranceExpiry: vehicle?.insuranceExpiry || '',
  driver: vehicle?.driver || '',
  status: vehicle?.status || 'active',
  fuelLevel: vehicle?.fuelLevel ?? 100,
  mileage: vehicle?.mileage ?? 0,
})

const AddVehicleModal = ({ isOpen, onClose, onSave, initialVehicle = null }) => {
  const isEditMode = Boolean(initialVehicle)
  const [formData, setFormData] = useState(getInitialState(initialVehicle))
  const [errors, setErrors] = useState({})

  useEffect(() => {
    setFormData(getInitialState(initialVehicle))
    setErrors({})
  }, [initialVehicle, isOpen])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }))
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.plateNumber.trim()) newErrors.plateNumber = 'Plate number is required'
    if (!formData.make.trim()) newErrors.make = 'Make is required'
    if (!formData.model.trim()) newErrors.model = 'Model is required'
    if (!formData.capacity.trim()) newErrors.capacity = 'Capacity is required'
    if (!formData.insuranceExpiry) newErrors.insuranceExpiry = 'Insurance expiry is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    const payload = {
      id: initialVehicle?.id || generateId('VH'),
      ...initialVehicle,
      ...formData,
      year: parseInt(formData.year, 10),
      fuelLevel: parseInt(formData.fuelLevel, 10),
      mileage: parseInt(formData.mileage, 10),
      lastService: initialVehicle?.lastService || new Date().toISOString().split('T')[0],
      nextService:
        initialVehicle?.nextService ||
        new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      location: initialVehicle?.location || { lat: 40.7128, lng: -74.006 },
      driver: formData.driver || null,
    }

    await onSave(payload)
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditMode ? 'Edit Vehicle' : 'Add New Vehicle'}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} icon={X}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit} icon={Save}>
            {isEditMode ? 'Save Changes' : 'Add Vehicle'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Plate Number *</label>
            <input
              type="text"
              name="plateNumber"
              value={formData.plateNumber}
              onChange={handleChange}
              className={`input-field ${errors.plateNumber ? 'border-red-500 focus:ring-red-500' : ''}`}
            />
            {errors.plateNumber && <p className="text-xs text-red-500 mt-1">{errors.plateNumber}</p>}
          </div>

          <div>
            <label className="label">Vehicle Type *</label>
            <select name="type" value={formData.type} onChange={handleChange} className="select-field">
              {vehicleTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="label">Make *</label>
            <input
              type="text"
              name="make"
              value={formData.make}
              onChange={handleChange}
              className={`input-field ${errors.make ? 'border-red-500 focus:ring-red-500' : ''}`}
            />
            {errors.make && <p className="text-xs text-red-500 mt-1">{errors.make}</p>}
          </div>

          <div>
            <label className="label">Model *</label>
            <input
              type="text"
              name="model"
              value={formData.model}
              onChange={handleChange}
              className={`input-field ${errors.model ? 'border-red-500 focus:ring-red-500' : ''}`}
            />
            {errors.model && <p className="text-xs text-red-500 mt-1">{errors.model}</p>}
          </div>

          <div>
            <label className="label">Year</label>
            <input
              type="number"
              name="year"
              value={formData.year}
              onChange={handleChange}
              min="2000"
              max={new Date().getFullYear() + 1}
              className="input-field"
            />
          </div>

          <div>
            <label className="label">Fuel Type</label>
            <select name="fuelType" value={formData.fuelType} onChange={handleChange} className="select-field">
              {fuelTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="label">Capacity *</label>
            <input
              type="text"
              name="capacity"
              value={formData.capacity}
              onChange={handleChange}
              className={`input-field ${errors.capacity ? 'border-red-500 focus:ring-red-500' : ''}`}
            />
            {errors.capacity && <p className="text-xs text-red-500 mt-1">{errors.capacity}</p>}
          </div>

          <div>
            <label className="label">Insurance Expiry *</label>
            <input
              type="date"
              name="insuranceExpiry"
              value={formData.insuranceExpiry}
              onChange={handleChange}
              className={`input-field ${errors.insuranceExpiry ? 'border-red-500 focus:ring-red-500' : ''}`}
            />
            {errors.insuranceExpiry && <p className="text-xs text-red-500 mt-1">{errors.insuranceExpiry}</p>}
          </div>

          <div>
            <label className="label">Assigned Driver</label>
            <input type="text" name="driver" value={formData.driver} onChange={handleChange} className="input-field" />
          </div>

          <div>
            <label className="label">Fuel Level</label>
            <input
              type="number"
              name="fuelLevel"
              value={formData.fuelLevel}
              onChange={handleChange}
              min="0"
              max="100"
              className="input-field"
            />
          </div>

          <div>
            <label className="label">Mileage</label>
            <input type="number" name="mileage" value={formData.mileage} onChange={handleChange} min="0" className="input-field" />
          </div>

          <div>
            <label className="label">Status</label>
            <select name="status" value={formData.status} onChange={handleChange} className="select-field">
              <option value="active">Active</option>
              <option value="maintenance">Maintenance</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
      </form>
    </Modal>
  )
}

export default AddVehicleModal
