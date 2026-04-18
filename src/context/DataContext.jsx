import React, { createContext, useContext, useEffect, useState } from 'react'
import { dataApi } from '../services/api'
import { useAuth } from './AuthContext'

const DataContext = createContext(null)

const initialState = {
  dashboardStats: null,
  performanceData: null,
  vehicles: [],
  drivers: [],
  shipments: [],
  maintenanceRecords: [],
  routes: [],
  notifications: [],
  settings: null,
}

export const DataProvider = ({ children }) => {
  const { isAuthenticated, updateProfile: syncAuthProfile } = useAuth()
  const [data, setData] = useState(initialState)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const loadData = async () => {
    if (!isAuthenticated) {
      setData(initialState)
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await dataApi.bootstrap()
      setData(response)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [isAuthenticated])

  const addVehicle = async (vehicle) => {
    const savedVehicle = await dataApi.addVehicle(vehicle)
    setData((prev) => ({
      ...prev,
      vehicles: [savedVehicle, ...prev.vehicles],
      dashboardStats: prev.dashboardStats
        ? {
            ...prev.dashboardStats,
            totalVehicles: prev.vehicles.length + 1,
            activeVehicles:
              prev.vehicles.filter((item) => item.status === 'active').length +
              (savedVehicle.status === 'active' ? 1 : 0),
          }
        : prev.dashboardStats,
    }))
    return savedVehicle
  }

  const updateVehicle = async (id, updates) => {
    const savedVehicle = await dataApi.updateVehicle(id, updates)
    setData((prev) => {
      const vehicles = prev.vehicles.map((vehicle) => (vehicle.id === id ? savedVehicle : vehicle))
      return {
        ...prev,
        vehicles,
        dashboardStats: prev.dashboardStats
          ? {
              ...prev.dashboardStats,
              totalVehicles: vehicles.length,
              activeVehicles: vehicles.filter((item) => item.status === 'active').length,
            }
          : prev.dashboardStats,
      }
    })
    return savedVehicle
  }

  const deleteVehicle = async (id) => {
    await dataApi.deleteVehicle(id)
    setData((prev) => {
      const vehicles = prev.vehicles.filter((vehicle) => vehicle.id !== id)
      return {
        ...prev,
        vehicles,
        dashboardStats: prev.dashboardStats
          ? {
              ...prev.dashboardStats,
              totalVehicles: vehicles.length,
              activeVehicles: vehicles.filter((item) => item.status === 'active').length,
            }
          : prev.dashboardStats,
      }
    })
  }

  const addDriver = async (driver) => {
    const savedDriver = await dataApi.addDriver(driver)
    setData((prev) => ({
      ...prev,
      drivers: [savedDriver, ...prev.drivers],
      dashboardStats: prev.dashboardStats
        ? {
            ...prev.dashboardStats,
            totalDrivers: prev.drivers.length + 1,
            activeDrivers:
              prev.drivers.filter((item) => item.status === 'on-duty').length +
              (savedDriver.status === 'on-duty' ? 1 : 0),
          }
        : prev.dashboardStats,
    }))
    return savedDriver
  }

  const updateDriver = async (id, updates) => {
    const savedDriver = await dataApi.updateDriver(id, updates)
    setData((prev) => {
      const drivers = prev.drivers.map((driver) => (driver.id === id ? savedDriver : driver))
      return {
        ...prev,
        drivers,
        dashboardStats: prev.dashboardStats
          ? {
              ...prev.dashboardStats,
              totalDrivers: drivers.length,
              activeDrivers: drivers.filter((item) => item.status === 'on-duty').length,
            }
          : prev.dashboardStats,
      }
    })
    return savedDriver
  }

  const deleteDriver = async (id) => {
    await dataApi.deleteDriver(id)
    setData((prev) => {
      const drivers = prev.drivers.filter((driver) => driver.id !== id)
      return {
        ...prev,
        drivers,
        dashboardStats: prev.dashboardStats
          ? {
              ...prev.dashboardStats,
              totalDrivers: drivers.length,
              activeDrivers: drivers.filter((item) => item.status === 'on-duty').length,
            }
          : prev.dashboardStats,
      }
    })
  }

  const addShipment = async (shipment) => {
    const savedShipment = await dataApi.addShipment(shipment)
    setData((prev) => ({
      ...prev,
      shipments: [savedShipment, ...prev.shipments],
      dashboardStats: prev.dashboardStats
        ? {
            ...prev.dashboardStats,
            totalShipments: prev.shipments.length + 1,
            pendingShipments:
              prev.shipments.filter((item) => item.status === 'pending').length +
              (savedShipment.status === 'pending' ? 1 : 0),
            inTransitShipments:
              prev.shipments.filter((item) => item.status === 'in-transit').length +
              (savedShipment.status === 'in-transit' ? 1 : 0),
            deliveredThisMonth:
              prev.shipments.filter((item) => item.status === 'delivered').length +
              (savedShipment.status === 'delivered' ? 1 : 0),
          }
        : prev.dashboardStats,
    }))
    return savedShipment
  }

  const updateShipment = async (id, updates) => {
    const savedShipment = await dataApi.updateShipment(id, updates)
    setData((prev) => {
      const shipments = prev.shipments.map((shipment) => (shipment.id === id ? savedShipment : shipment))
      return {
        ...prev,
        shipments,
        dashboardStats: prev.dashboardStats
          ? {
              ...prev.dashboardStats,
              totalShipments: shipments.length,
              pendingShipments: shipments.filter((item) => item.status === 'pending').length,
              inTransitShipments: shipments.filter((item) => item.status === 'in-transit').length,
              deliveredThisMonth: shipments.filter((item) => item.status === 'delivered').length,
            }
          : prev.dashboardStats,
      }
    })
    return savedShipment
  }

  const deleteShipment = async (id) => {
    await dataApi.deleteShipment(id)
    setData((prev) => {
      const shipments = prev.shipments.filter((shipment) => shipment.id !== id)
      return {
        ...prev,
        shipments,
        dashboardStats: prev.dashboardStats
          ? {
              ...prev.dashboardStats,
              totalShipments: shipments.length,
              pendingShipments: shipments.filter((item) => item.status === 'pending').length,
              inTransitShipments: shipments.filter((item) => item.status === 'in-transit').length,
              deliveredThisMonth: shipments.filter((item) => item.status === 'delivered').length,
            }
          : prev.dashboardStats,
      }
    })
  }

  const addRoute = async (route) => {
    const savedRoute = await dataApi.addRoute(route)
    setData((prev) => ({
      ...prev,
      routes: [savedRoute, ...prev.routes],
    }))
    return savedRoute
  }

  const updateRoute = async (id, updates) => {
    const savedRoute = await dataApi.updateRoute(id, updates)
    setData((prev) => ({
      ...prev,
      routes: prev.routes.map((route) => (route.id === id ? savedRoute : route)),
    }))
    return savedRoute
  }

  const deleteRoute = async (id) => {
    await dataApi.deleteRoute(id)
    setData((prev) => ({
      ...prev,
      routes: prev.routes.filter((route) => route.id !== id),
    }))
  }

  const addMaintenanceRecord = async (record) => {
    const savedRecord = await dataApi.addMaintenanceRecord(record)
    setData((prev) => ({
      ...prev,
      maintenanceRecords: [savedRecord, ...prev.maintenanceRecords],
    }))
    return savedRecord
  }

  const updateMaintenanceRecord = async (id, updates) => {
    const savedRecord = await dataApi.updateMaintenanceRecord(id, updates)
    setData((prev) => ({
      ...prev,
      maintenanceRecords: prev.maintenanceRecords.map((record) => (record.id === id ? savedRecord : record)),
    }))
    return savedRecord
  }

  const deleteMaintenanceRecord = async (id) => {
    await dataApi.deleteMaintenanceRecord(id)
    setData((prev) => ({
      ...prev,
      maintenanceRecords: prev.maintenanceRecords.filter((record) => record.id !== id),
    }))
  }

  const saveProfile = async (profile) => {
    const savedProfile = await dataApi.updateProfile(profile)
    setData((prev) => ({
      ...prev,
      settings: prev.settings ? { ...prev.settings, profile: savedProfile } : prev.settings,
    }))
    syncAuthProfile(savedProfile)
    return savedProfile
  }

  const saveNotifications = async (notifications) => {
    const savedNotifications = await dataApi.updateNotifications(notifications)
    setData((prev) => ({
      ...prev,
      settings: prev.settings ? { ...prev.settings, notifications: savedNotifications } : prev.settings,
    }))
    return savedNotifications
  }

  return (
    <DataContext.Provider
      value={{
        ...data,
        loading,
        error,
        refreshData: loadData,
        addVehicle,
        updateVehicle,
        deleteVehicle,
        addDriver,
        updateDriver,
        deleteDriver,
        addShipment,
        updateShipment,
        deleteShipment,
        addRoute,
        updateRoute,
        deleteRoute,
        addMaintenanceRecord,
        updateMaintenanceRecord,
        deleteMaintenanceRecord,
        saveProfile,
        saveNotifications,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}
