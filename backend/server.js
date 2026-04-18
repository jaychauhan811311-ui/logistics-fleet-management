import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { URL } from 'node:url'
import { fileURLToPath } from 'node:url'
import {
  vehicles as seedVehicles,
  drivers as seedDrivers,
  shipments as seedShipments,
  maintenanceRecords as seedMaintenanceRecords,
  routes as seedRoutes,
  dashboardStats as seedDashboardStats,
  performanceData as seedPerformanceData,
  notifications as seedNotifications,
} from '../src/data/mockData.js'

const port = Number(process.env.PORT) || 3101

const clone = (value) => JSON.parse(JSON.stringify(value))
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dataDir = path.join(__dirname, 'data')
const dataFile = path.join(dataDir, 'store.json')

const seedState = {
  vehicles: clone(seedVehicles),
  drivers: clone(seedDrivers),
  shipments: clone(seedShipments),
  maintenanceRecords: clone(seedMaintenanceRecords),
  routes: clone(seedRoutes),
  dashboardStats: clone(seedDashboardStats),
  performanceData: clone(seedPerformanceData),
  notifications: clone(seedNotifications),
  settings: {
    profile: {
      name: 'Alex Johnson',
      email: 'admin@logifleet.com',
      phone: '+1 (555) 123-4567',
      company: 'LogiFleet Pro',
      role: 'Fleet Manager',
    },
    notifications: {
      email: true,
      push: true,
      sms: false,
      deliveryUpdates: true,
      maintenanceAlerts: true,
      weeklyReports: true,
    },
    integrations: [
      { name: 'Google Maps', desc: 'Route optimization and tracking', connected: true },
      { name: 'Slack', desc: 'Team notifications and alerts', connected: false },
      { name: 'QuickBooks', desc: 'Financial and invoice sync', connected: true },
      { name: 'Salesforce', desc: 'Customer relationship management', connected: false },
    ],
  },
}

const ensureDataDir = () => {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
}

const loadState = () => {
  ensureDataDir()

  if (fs.existsSync(dataFile)) {
    try {
      return JSON.parse(fs.readFileSync(dataFile, 'utf8'))
    } catch {
      return clone(seedState)
    }
  }

  return clone(seedState)
}

let state = loadState()

const persistState = () => {
  ensureDataDir()
  fs.writeFileSync(dataFile, JSON.stringify(state, null, 2))
}

if (!fs.existsSync(dataFile)) {
  persistState()
}

const sendJson = (res, statusCode, payload) => {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  })
  res.end(JSON.stringify(payload))
}

const sendNoContent = (res) => {
  res.writeHead(204, {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  })
  res.end()
}

const readBody = (req) =>
  new Promise((resolve, reject) => {
    let body = ''
    req.on('data', (chunk) => {
      body += chunk
    })
    req.on('end', () => {
      if (!body) {
        resolve({})
        return
      }

      try {
        resolve(JSON.parse(body))
      } catch {
        reject(new Error('Invalid JSON body'))
      }
    })
    req.on('error', reject)
  })

const buildBootstrap = () => {
  const analytics = calculateAnalytics()
  return {
    dashboardStats: analytics.dashboardStats,
    performanceData: analytics.performanceData,
    vehicles: state.vehicles,
    drivers: state.drivers,
    shipments: state.shipments,
    maintenanceRecords: state.maintenanceRecords,
    routes: state.routes,
    notifications: state.notifications,
    settings: state.settings,
  }
}

const recalculateDashboardStats = () => {
  const analytics = calculateAnalytics()
  state.dashboardStats = analytics.dashboardStats
  state.performanceData = analytics.performanceData
}

const resources = {
  vehicles: 'vehicles',
  drivers: 'drivers',
  shipments: 'shipments',
  routes: 'routes',
  maintenance: 'maintenanceRecords',
}

const getNestedValue = (item, field) =>
  field.split('.').reduce((value, key) => value?.[key], item)

const applyCollectionQuery = (items, searchParams) => {
  let result = [...items]
  const search = searchParams.get('search')?.trim().toLowerCase()
  const status = searchParams.get('status')
  const type = searchParams.get('type')
  const priority = searchParams.get('priority')
  const sortField = searchParams.get('sortField')
  const sortDirection = searchParams.get('sortDirection') === 'desc' ? 'desc' : 'asc'
  const searchFields = searchParams.get('searchFields')?.split(',').filter(Boolean) || []

  if (search && searchFields.length > 0) {
    result = result.filter((item) =>
      searchFields.some((field) => getNestedValue(item, field)?.toString().toLowerCase().includes(search))
    )
  }

  if (status && status !== 'all') {
    result = result.filter((item) => item.status === status)
  }

  if (type && type !== 'all') {
    result = result.filter((item) => item.type === type)
  }

  if (priority && priority !== 'all') {
    result = result.filter((item) => item.priority === priority)
  }

  if (sortField) {
    result.sort((a, b) => {
      const aValue = getNestedValue(a, sortField)
      const bValue = getNestedValue(b, sortField)

      if (aValue == null && bValue == null) return 0
      if (aValue == null) return sortDirection === 'asc' ? -1 : 1
      if (bValue == null) return sortDirection === 'asc' ? 1 : -1
      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1
      return 0
    })
  }

  return result
}

const flattenValue = (value) => {
  if (value == null) return ''
  if (typeof value === 'object') return JSON.stringify(value)
  return String(value)
}

const toCsv = (items) => {
  if (!items.length) {
    return 'id\n'
  }

  const headers = Array.from(new Set(items.flatMap((item) => Object.keys(item))))
  const escapeCsv = (value) => `"${flattenValue(value).replace(/"/g, '""')}"`
  const rows = items.map((item) => headers.map((header) => escapeCsv(item[header])).join(','))
  return [headers.join(','), ...rows].join('\n')
}

const sendCsv = (res, filename, csv) => {
  res.writeHead(200, {
    'Content-Type': 'text/csv; charset=utf-8',
    'Content-Disposition': `attachment; filename="${filename}"`,
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  })
  res.end(csv)
}

const getMonthLabel = (date) =>
  new Intl.DateTimeFormat('en-US', { month: 'short' }).format(date)

const getDayLabel = (date) =>
  new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date)

const parseDate = (value) => {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

const calculateAnalytics = () => {
  const now = new Date()
  const thisMonth = now.getMonth()
  const thisYear = now.getFullYear()
  const previousMonthDate = new Date(thisYear, thisMonth - 1, 1)
  const previousMonth = previousMonthDate.getMonth()
  const previousYear = previousMonthDate.getFullYear()

  const shipmentsWithDates = state.shipments
    .map((shipment) => ({
      ...shipment,
      createdDate: parseDate(shipment.createdAt),
      deliveredDate: parseDate(shipment.actualDelivery || shipment.estimatedDelivery),
    }))
    .filter((shipment) => shipment.createdDate)

  const shipmentsThisMonth = shipmentsWithDates.filter(
    (shipment) =>
      shipment.createdDate.getMonth() === thisMonth &&
      shipment.createdDate.getFullYear() === thisYear
  )

  const shipmentsLastMonth = shipmentsWithDates.filter(
    (shipment) =>
      shipment.createdDate.getMonth() === previousMonth &&
      shipment.createdDate.getFullYear() === previousYear
  )

  const deliveredThisMonth = shipmentsThisMonth.filter((shipment) => shipment.status === 'delivered')
  const deliveredLastMonth = shipmentsLastMonth.filter((shipment) => shipment.status === 'delivered')
  const inTransitThisMonth = shipmentsThisMonth.filter((shipment) => shipment.status === 'in-transit')
  const pendingThisMonth = shipmentsThisMonth.filter((shipment) => shipment.status === 'pending')

  const revenueThisMonth = shipmentsThisMonth.reduce((sum, shipment) => sum + (Number(shipment.price) || 0), 0)
  const revenueLastMonth = shipmentsLastMonth.reduce((sum, shipment) => sum + (Number(shipment.price) || 0), 0)

  const maintenanceThisMonth = state.maintenanceRecords
    .filter((record) => {
      const scheduled = parseDate(record.scheduledDate)
      return scheduled && scheduled.getMonth() === thisMonth && scheduled.getFullYear() === thisYear
    })
    .reduce((sum, record) => sum + (Number(record.cost) || 0), 0)

  const maintenanceLastMonth = state.maintenanceRecords
    .filter((record) => {
      const scheduled = parseDate(record.scheduledDate)
      return scheduled && scheduled.getMonth() === previousMonth && scheduled.getFullYear() === previousYear
    })
    .reduce((sum, record) => sum + (Number(record.cost) || 0), 0)

  const fuelEstimateThisMonth = shipmentsThisMonth.reduce((sum, shipment) => {
    const relatedRoute = state.routes.find(
      (route) =>
        route.origin === shipment.origin?.address?.split(',')[0] ||
        route.destination === shipment.destination?.address?.split(',')[0]
    )
    return sum + (relatedRoute?.fuelEstimate || 75)
  }, 0)

  const fuelEstimateLastMonth = shipmentsLastMonth.reduce((sum, shipment) => {
    const relatedRoute = state.routes.find(
      (route) =>
        route.origin === shipment.origin?.address?.split(',')[0] ||
        route.destination === shipment.destination?.address?.split(',')[0]
    )
    return sum + (relatedRoute?.fuelEstimate || 75)
  }, 0)

  const monthlyBuckets = Array.from({ length: 4 }, (_, offset) => {
    const monthDate = new Date(thisYear, thisMonth - (3 - offset), 1)
    const bucketMonth = monthDate.getMonth()
    const bucketYear = monthDate.getFullYear()
    const monthShipments = shipmentsWithDates.filter(
      (shipment) =>
        shipment.createdDate.getMonth() === bucketMonth &&
        shipment.createdDate.getFullYear() === bucketYear
    )
    const monthMaintenance = state.maintenanceRecords.filter((record) => {
      const scheduled = parseDate(record.scheduledDate)
      return scheduled && scheduled.getMonth() === bucketMonth && scheduled.getFullYear() === bucketYear
    })

    return {
      name: getMonthLabel(monthDate),
      deliveries: monthShipments.filter((shipment) => shipment.status === 'delivered').length,
      revenue: monthShipments.reduce((sum, shipment) => sum + (Number(shipment.price) || 0), 0),
      fuel: monthShipments.length ? monthShipments.length * 75 : 0,
      maintenance: monthMaintenance.reduce((sum, record) => sum + (Number(record.cost) || 0), 0),
    }
  })

  const weeklyBuckets = Array.from({ length: 7 }, (_, offset) => {
    const day = new Date(now)
    day.setDate(now.getDate() - (6 - offset))
    const keyDate = day.toISOString().split('T')[0]
    const dayShipments = shipmentsWithDates.filter(
      (shipment) => shipment.createdDate.toISOString().split('T')[0] === keyDate
    )

    return {
      name: getDayLabel(day),
      deliveries: dayShipments.filter((shipment) => shipment.status === 'delivered').length,
      revenue: dayShipments.reduce((sum, shipment) => sum + (Number(shipment.price) || 0), 0),
    }
  })

  const vehiclePerformance = state.vehicles.map((vehicle) => {
    const vehicleShipments = state.shipments.filter((shipment) => shipment.vehicle === vehicle.id)
    const trips = vehicleShipments.length
    const distance = trips * 120
    const fuel = Math.round((distance / 8.5) * 10) / 10
    const efficiency = fuel > 0 ? Math.round((distance / fuel) * 10) / 10 : 0

    return {
      vehicle: vehicle.id,
      trips,
      distance,
      fuel,
      efficiency,
    }
  })

  const driverPerformance = state.drivers.map((driver) => {
    const driverShipments = state.shipments.filter((shipment) => shipment.driver === driver.name)
    const trips = driverShipments.length
    const deliveredTrips = driverShipments.filter((shipment) => shipment.status === 'delivered').length
    const onTime = trips ? Math.round((deliveredTrips / trips) * 100) : 0

    return {
      driver: driver.name,
      trips,
      rating: driver.rating || 0,
      onTime,
    }
  })

  const growth = revenueLastMonth ? ((revenueThisMonth - revenueLastMonth) / revenueLastMonth) * 100 : 0
  const fuelChange = fuelEstimateLastMonth
    ? ((fuelEstimateThisMonth - fuelEstimateLastMonth) / fuelEstimateLastMonth) * 100
    : 0
  const maintenanceChange = maintenanceLastMonth
    ? ((maintenanceThisMonth - maintenanceLastMonth) / maintenanceLastMonth) * 100
    : 0

  const onTimeDelivery = shipmentsWithDates.length
    ? Math.round(
        (shipmentsWithDates.filter((shipment) => shipment.status === 'delivered').length / shipmentsWithDates.length) * 1000
      ) / 10
    : 0

  const totalFuelLevel = state.vehicles.reduce((sum, vehicle) => sum + (Number(vehicle.fuelLevel) || 0), 0)
  const fuelEfficiency = state.vehicles.length ? Math.round((totalFuelLevel / state.vehicles.length) * 10) / 10 : 0
  const vehicleUtilization = state.vehicles.length
    ? Math.round((state.vehicles.filter((vehicle) => vehicle.status === 'active').length / state.vehicles.length) * 1000) / 10
    : 0

  return {
    dashboardStats: {
      totalVehicles: state.vehicles.length,
      activeVehicles: state.vehicles.filter((vehicle) => vehicle.status === 'active').length,
      totalDrivers: state.drivers.length,
      activeDrivers: state.drivers.filter((driver) => driver.status === 'on-duty').length,
      totalShipments: state.shipments.length,
      pendingShipments: pendingThisMonth.length,
      inTransitShipments: inTransitThisMonth.length,
      deliveredThisMonth: deliveredThisMonth.length,
      revenue: {
        thisMonth: revenueThisMonth,
        lastMonth: revenueLastMonth,
        growth: Math.round(growth * 10) / 10,
      },
      fuelCost: {
        thisMonth: fuelEstimateThisMonth,
        lastMonth: fuelEstimateLastMonth,
        change: Math.round(fuelChange * 10) / 10,
      },
      maintenanceCost: {
        thisMonth: maintenanceThisMonth,
        lastMonth: maintenanceLastMonth,
        change: Math.round(maintenanceChange * 10) / 10,
      },
      efficiency: {
        onTimeDelivery,
        fuelEfficiency,
        vehicleUtilization,
      },
    },
    performanceData: {
      weekly: weeklyBuckets,
      monthly: monthlyBuckets,
      vehiclePerformance: vehiclePerformance.sort((a, b) => b.trips - a.trips).slice(0, 5),
      driverPerformance: driverPerformance.sort((a, b) => b.trips - a.trips).slice(0, 5),
    },
  }
}

recalculateDashboardStats()

const updateResourceItem = (resourceKey, id, payload) => {
  const list = state[resourceKey]
  const index = list.findIndex((item) => item.id === id)

  if (index === -1) {
    return null
  }

  state[resourceKey][index] = {
    ...state[resourceKey][index],
    ...payload,
    id,
  }

  if (['vehicles', 'drivers', 'shipments'].includes(resourceKey)) {
    recalculateDashboardStats()
  }

  persistState()
  return state[resourceKey][index]
}

const deleteResourceItem = (resourceKey, id) => {
  const list = state[resourceKey]
  const index = list.findIndex((item) => item.id === id)

  if (index === -1) {
    return false
  }

  state[resourceKey].splice(index, 1)

  if (['vehicles', 'drivers', 'shipments'].includes(resourceKey)) {
    recalculateDashboardStats()
  }

  persistState()
  return true
}

const buildDashboard = () => {
  const analytics = calculateAnalytics()
  return {
    stats: analytics.dashboardStats,
    performanceData: analytics.performanceData,
    recentShipments: [...state.shipments]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5),
    fleetStatus: state.vehicles.reduce((acc, vehicle) => {
      acc[vehicle.status] = (acc[vehicle.status] || 0) + 1
      return acc
    }, {}),
  }
}

const parseAuthUser = (payload) => {
  const baseProfile = {
    phone: state.settings.profile.phone,
    company: 'LogiFleet Pro',
  }

  if (payload.email === 'admin@logifleet.com' && payload.password === 'admin123') {
    return {
      id: 1,
      name: 'Alex Johnson',
      email: payload.email,
      role: 'Fleet Manager',
      avatar: null,
      company: 'LogiFleet Pro',
      permissions: ['all'],
      ...baseProfile,
    }
  }

  if (payload.email && payload.password) {
    return {
      id: 2,
      name: payload.email.split('@')[0],
      email: payload.email,
      role: 'Operator',
      avatar: null,
      company: 'LogiFleet Pro',
      permissions: ['view', 'edit'],
      ...baseProfile,
    }
  }

  return null
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`)
  const { pathname } = url

  if (req.method === 'OPTIONS') {
    sendNoContent(res)
    return
  }

  try {
    if (req.method === 'GET' && pathname === '/api/health') {
      sendJson(res, 200, { ok: true, service: 'logifleet-backend' })
      return
    }

    if (req.method === 'POST' && pathname === '/api/auth/login') {
      const payload = await readBody(req)
      const user = parseAuthUser(payload)

      if (!user) {
        sendJson(res, 401, { message: 'Invalid credentials' })
        return
      }

      state.settings.profile = {
        ...state.settings.profile,
        name: user.name,
        email: user.email,
        company: user.company,
        role: user.role,
      }

      sendJson(res, 200, {
        user,
        token: `demo-token-${user.id}`,
      })
      return
    }

    if (req.method === 'GET' && pathname === '/api/bootstrap') {
      sendJson(res, 200, buildBootstrap())
      return
    }

    if (req.method === 'GET' && pathname === '/api/dashboard') {
      sendJson(res, 200, buildDashboard())
      return
    }

    const exportMatch = pathname.match(/^\/api\/(vehicles|drivers|shipments|routes|maintenance)\/export$/)

    if (req.method === 'GET' && exportMatch) {
      const [, resourceName] = exportMatch
      const resourceKey = resources[resourceName]
      const rows = applyCollectionQuery(state[resourceKey], url.searchParams)
      sendCsv(res, `${resourceName}.csv`, toCsv(rows))
      return
    }

    const collectionMatch = pathname.match(/^\/api\/(vehicles|drivers|shipments|routes|maintenance)$/)

    if (req.method === 'GET' && collectionMatch) {
      const [, resourceName] = collectionMatch
      const resourceKey = resources[resourceName]
      sendJson(res, 200, applyCollectionQuery(state[resourceKey], url.searchParams))
      return
    }

    if (req.method === 'POST' && pathname === '/api/vehicles') {
      const payload = await readBody(req)
      state.vehicles.unshift(payload)
      recalculateDashboardStats()
      persistState()
      sendJson(res, 201, payload)
      return
    }

    if (req.method === 'POST' && pathname === '/api/drivers') {
      const payload = await readBody(req)
      state.drivers.unshift(payload)
      recalculateDashboardStats()
      persistState()
      sendJson(res, 201, payload)
      return
    }

    if (req.method === 'POST' && pathname === '/api/shipments') {
      const payload = await readBody(req)
      state.shipments.unshift(payload)
      recalculateDashboardStats()
      persistState()
      sendJson(res, 201, payload)
      return
    }

    if (req.method === 'POST' && pathname === '/api/routes') {
      const payload = await readBody(req)
      state.routes.unshift(payload)
      persistState()
      sendJson(res, 201, payload)
      return
    }

    if (req.method === 'POST' && pathname === '/api/maintenance') {
      const payload = await readBody(req)
      state.maintenanceRecords.unshift(payload)
      persistState()
      sendJson(res, 201, payload)
      return
    }

    if (req.method === 'GET' && pathname === '/api/reports') {
      sendJson(res, 200, {
        dashboardStats: state.dashboardStats,
        performanceData: state.performanceData,
      })
      return
    }

    if (req.method === 'GET' && pathname === '/api/notifications') {
      sendJson(res, 200, state.notifications)
      return
    }

    if (req.method === 'GET' && pathname === '/api/settings') {
      sendJson(res, 200, state.settings)
      return
    }

    if (req.method === 'PUT' && pathname === '/api/settings/profile') {
      const payload = await readBody(req)
      state.settings.profile = {
        ...state.settings.profile,
        ...payload,
      }
      persistState()
      sendJson(res, 200, state.settings.profile)
      return
    }

    if (req.method === 'PUT' && pathname === '/api/settings/notifications') {
      const payload = await readBody(req)
      state.settings.notifications = {
        ...state.settings.notifications,
        ...payload,
      }
      persistState()
      sendJson(res, 200, state.settings.notifications)
      return
    }

    const matchedResource = pathname.match(/^\/api\/(vehicles|drivers|shipments|routes|maintenance)\/([^/]+)$/)

    if (matchedResource) {
      const [, resourceName, id] = matchedResource
      const resourceKey = resources[resourceName]

      if (req.method === 'PUT') {
        const payload = await readBody(req)
        const updatedItem = updateResourceItem(resourceKey, id, payload)

        if (!updatedItem) {
          sendJson(res, 404, { message: 'Item not found' })
          return
        }

        sendJson(res, 200, updatedItem)
        return
      }

      if (req.method === 'DELETE') {
        const deleted = deleteResourceItem(resourceKey, id)

        if (!deleted) {
          sendJson(res, 404, { message: 'Item not found' })
          return
        }

        sendJson(res, 200, { success: true })
        return
      }
    }

    sendJson(res, 404, { message: 'Route not found' })
  } catch (error) {
    sendJson(res, 500, { message: error.message || 'Internal server error' })
  }
})

server.listen(port, () => {
  console.log(`LogiFleet backend running on http://localhost:${port}`)
})
