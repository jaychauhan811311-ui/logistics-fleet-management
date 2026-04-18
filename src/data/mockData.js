// Vehicle fleet data
export const vehicles = [
  {
    id: 'VH001',
    plateNumber: 'ABC-1234',
    type: 'Heavy Truck',
    make: 'Volvo',
    model: 'FH16',
    year: 2022,
    status: 'active',
    fuelLevel: 75,
    mileage: 45230,
    lastService: '2024-01-15',
    nextService: '2024-04-15',
    location: { lat: 40.7128, lng: -74.0060 },
    driver: 'John Smith',
    capacity: '20 tons',
    fuelType: 'Diesel',
    insuranceExpiry: '2024-12-31',
    image: 'truck-1'
  },
  {
    id: 'VH002',
    plateNumber: 'XYZ-5678',
    type: 'Delivery Van',
    make: 'Mercedes',
    model: 'Sprinter',
    year: 2023,
    status: 'active',
    fuelLevel: 45,
    mileage: 23400,
    lastService: '2024-02-01',
    nextService: '2024-05-01',
    location: { lat: 40.7580, lng: -73.9855 },
    driver: 'Sarah Wilson',
    capacity: '3 tons',
    fuelType: 'Diesel',
    insuranceExpiry: '2024-11-15',
    image: 'van-1'
  },
  {
    id: 'VH003',
    plateNumber: 'DEF-9012',
    type: 'Refrigerated Truck',
    make: 'Scania',
    model: 'R450',
    year: 2021,
    status: 'maintenance',
    fuelLevel: 30,
    mileage: 67890,
    lastService: '2024-02-20',
    nextService: '2024-05-20',
    location: { lat: 40.6892, lng: -74.0445 },
    driver: null,
    capacity: '15 tons',
    fuelType: 'Diesel',
    insuranceExpiry: '2024-10-20',
    image: 'truck-2'
  },
  {
    id: 'VH004',
    plateNumber: 'GHI-3456',
    type: 'Box Truck',
    make: 'Isuzu',
    model: 'NPR-HD',
    year: 2022,
    status: 'active',
    fuelLevel: 90,
    mileage: 34560,
    lastService: '2024-01-28',
    nextService: '2024-04-28',
    location: { lat: 40.7484, lng: -73.9857 },
    driver: 'Mike Brown',
    capacity: '8 tons',
    fuelType: 'Diesel',
    insuranceExpiry: '2024-09-30',
    image: 'truck-3'
  },
  {
    id: 'VH005',
    plateNumber: 'JKL-7890',
    type: 'Cargo Van',
    make: 'Ford',
    model: 'Transit',
    year: 2023,
    status: 'inactive',
    fuelLevel: 10,
    mileage: 12340,
    lastService: '2024-02-10',
    nextService: '2024-05-10',
    location: { lat: 40.7614, lng: -73.9776 },
    driver: null,
    capacity: '2 tons',
    fuelType: 'Gasoline',
    insuranceExpiry: '2024-08-15',
    image: 'van-2'
  },
  {
    id: 'VH006',
    plateNumber: 'MNO-2345',
    type: 'Tanker',
    make: 'Peterbilt',
    model: '579',
    year: 2020,
    status: 'active',
    fuelLevel: 60,
    mileage: 89760,
    lastService: '2024-02-05',
    nextService: '2024-05-05',
    location: { lat: 40.7282, lng: -73.7949 },
    driver: 'Emily Davis',
    capacity: '25000 gallons',
    fuelType: 'Diesel',
    insuranceExpiry: '2024-07-20',
    image: 'tanker-1'
  }
]

// Drivers data
export const drivers = [
  {
    id: 'DR001',
    name: 'John Smith',
    email: 'john.smith@logifleet.com',
    phone: '+1 (555) 123-4567',
    licenseNumber: 'DL-123456',
    licenseExpiry: '2025-06-15',
    status: 'on-duty',
    rating: 4.8,
    totalTrips: 342,
    totalDistance: 45230,
    joinDate: '2021-03-15',
    assignedVehicle: 'VH001',
    currentLocation: { lat: 40.7128, lng: -74.0060 },
    avatar: null,
    emergencyContact: '+1 (555) 987-6543'
  },
  {
    id: 'DR002',
    name: 'Sarah Wilson',
    email: 'sarah.wilson@logifleet.com',
    phone: '+1 (555) 234-5678',
    licenseNumber: 'DL-234567',
    licenseExpiry: '2024-09-20',
    status: 'on-duty',
    rating: 4.9,
    totalTrips: 289,
    totalDistance: 38400,
    joinDate: '2020-08-22',
    assignedVehicle: 'VH002',
    currentLocation: { lat: 40.7580, lng: -73.9855 },
    avatar: null,
    emergencyContact: '+1 (555) 876-5432'
  },
  {
    id: 'DR003',
    name: 'Mike Brown',
    email: 'mike.brown@logifleet.com',
    phone: '+1 (555) 345-6789',
    licenseNumber: 'DL-345678',
    licenseExpiry: '2025-01-10',
    status: 'on-duty',
    rating: 4.6,
    totalTrips: 198,
    totalDistance: 28560,
    joinDate: '2022-01-10',
    assignedVehicle: 'VH004',
    currentLocation: { lat: 40.7484, lng: -73.9857 },
    avatar: null,
    emergencyContact: '+1 (555) 765-4321'
  },
  {
    id: 'DR004',
    name: 'Emily Davis',
    email: 'emily.davis@logifleet.com',
    phone: '+1 (555) 456-7890',
    licenseNumber: 'DL-456789',
    licenseExpiry: '2024-11-25',
    status: 'on-duty',
    rating: 4.7,
    totalTrips: 256,
    totalDistance: 52340,
    joinDate: '2020-05-18',
    assignedVehicle: 'VH006',
    currentLocation: { lat: 40.7282, lng: -73.7949 },
    avatar: null,
    emergencyContact: '+1 (555) 654-3210'
  },
  {
    id: 'DR005',
    name: 'Robert Taylor',
    email: 'robert.taylor@logifleet.com',
    phone: '+1 (555) 567-8901',
    licenseNumber: 'DL-567890',
    licenseExpiry: '2025-04-30',
    status: 'off-duty',
    rating: 4.5,
    totalTrips: 176,
    totalDistance: 21890,
    joinDate: '2022-06-05',
    assignedVehicle: null,
    currentLocation: null,
    avatar: null,
    emergencyContact: '+1 (555) 543-2109'
  },
  {
    id: 'DR006',
    name: 'Jennifer Martinez',
    email: 'jennifer.m@logifleet.com',
    phone: '+1 (555) 678-9012',
    licenseNumber: 'DL-678901',
    licenseExpiry: '2024-08-12',
    status: 'on-leave',
    rating: 4.9,
    totalTrips: 312,
    totalDistance: 41560,
    joinDate: '2019-11-20',
    assignedVehicle: null,
    currentLocation: null,
    avatar: null,
    emergencyContact: '+1 (555) 432-1098'
  }
]

// Shipments data
export const shipments = [
  {
    id: 'SH001',
    trackingNumber: 'LFP-2024-001234',
    status: 'in-transit',
    origin: {
      address: '123 Warehouse Ave, New York, NY 10001',
      lat: 40.7128,
      lng: -74.0060
    },
    destination: {
      address: '456 Delivery St, Boston, MA 02101',
      lat: 42.3601,
      lng: -71.0589
    },
    customer: 'TechCorp Industries',
    customerEmail: 'logistics@techcorp.com',
    weight: '2,500 kg',
    dimensions: '4m x 2m x 2m',
    items: 45,
    priority: 'high',
    vehicle: 'VH001',
    driver: 'John Smith',
    estimatedDelivery: '2024-03-15 14:00',
    actualDelivery: null,
    createdAt: '2024-03-12 09:30',
    price: 1250.00,
    notes: 'Fragile electronics - handle with care',
    progress: 65
  },
  {
    id: 'SH002',
    trackingNumber: 'LFP-2024-001235',
    status: 'delivered',
    origin: {
      address: '789 Industrial Park, Newark, NJ 07102',
      lat: 40.7357,
      lng: -74.1724
    },
    destination: {
      address: '321 Commerce Blvd, Philadelphia, PA 19103',
      lat: 39.9526,
      lng: -75.1652
    },
    customer: 'RetailMax Corp',
    customerEmail: 'shipping@retailmax.com',
    weight: '1,200 kg',
    dimensions: '3m x 1.5m x 1.5m',
    items: 120,
    priority: 'medium',
    vehicle: 'VH002',
    driver: 'Sarah Wilson',
    estimatedDelivery: '2024-03-13 16:00',
    actualDelivery: '2024-03-13 15:45',
    createdAt: '2024-03-11 14:20',
    price: 780.00,
    notes: '',
    progress: 100
  },
  {
    id: 'SH003',
    trackingNumber: 'LFP-2024-001236',
    status: 'pending',
    origin: {
      address: '555 Factory Lane, Edison, NJ 08817',
      lat: 40.5187,
      lng: -74.4121
    },
    destination: {
      address: '888 Store Plaza, Washington, DC 20001',
      lat: 38.9072,
      lng: -77.0369
    },
    customer: 'GreenLife Foods',
    customerEmail: 'orders@greenlifefoods.com',
    weight: '3,800 kg',
    dimensions: '5m x 2.5m x 2.5m',
    items: 200,
    priority: 'high',
    vehicle: null,
    driver: null,
    estimatedDelivery: '2024-03-16 10:00',
    actualDelivery: null,
    createdAt: '2024-03-14 08:00',
    price: 2100.00,
    notes: 'Refrigerated transport required',
    progress: 0
  },
  {
    id: 'SH004',
    trackingNumber: 'LFP-2024-001237',
    status: 'in-transit',
    origin: {
      address: '222 Distribution Center, Jersey City, NJ 07302',
      lat: 40.7178,
      lng: -74.0431
    },
    destination: {
      address: '444 Mall Road, Hartford, CT 06103',
      lat: 41.7658,
      lng: -72.6734
    },
    customer: 'Fashion Forward LLC',
    customerEmail: 'supply@fashionforward.com',
    weight: '890 kg',
    dimensions: '2.5m x 2m x 2m',
    items: 75,
    priority: 'low',
    vehicle: 'VH004',
    driver: 'Mike Brown',
    estimatedDelivery: '2024-03-15 18:00',
    actualDelivery: null,
    createdAt: '2024-03-13 11:45',
    price: 650.00,
    notes: 'Clothing items - keep dry',
    progress: 40
  },
  {
    id: 'SH005',
    trackingNumber: 'LFP-2024-001238',
    status: 'cancelled',
    origin: {
      address: '777 Supplier St, Trenton, NJ 08608',
      lat: 40.2206,
      lng: -74.7597
    },
    destination: {
      address: '999 Retail Ave, Baltimore, MD 21201',
      lat: 39.2904,
      lng: -76.6122
    },
    customer: 'HomeGoods Plus',
    customerEmail: 'procurement@homegoodsplus.com',
    weight: '1,500 kg',
    dimensions: '3m x 2m x 2m',
    items: 50,
    priority: 'medium',
    vehicle: null,
    driver: null,
    estimatedDelivery: '2024-03-14 12:00',
    actualDelivery: null,
    createdAt: '2024-03-10 16:30',
    price: 890.00,
    notes: 'Cancelled by customer',
    progress: 0
  },
  {
    id: 'SH006',
    trackingNumber: 'LFP-2024-001239',
    status: 'in-transit',
    origin: {
      address: '333 Logistics Hub, Elizabeth, NJ 07201',
      lat: 40.6640,
      lng: -74.2107
    },
    destination: {
      address: '666 Business Park, Providence, RI 02903',
      lat: 41.8240,
      lng: -71.4128
    },
    customer: 'MedSupply Corp',
    customerEmail: 'orders@medsupply.com',
    weight: '450 kg',
    dimensions: '1.5m x 1m x 1m',
    items: 30,
    priority: 'urgent',
    vehicle: 'VH006',
    driver: 'Emily Davis',
    estimatedDelivery: '2024-03-15 08:00',
    actualDelivery: null,
    createdAt: '2024-03-14 20:00',
    price: 1850.00,
    notes: 'Medical supplies - urgent delivery',
    progress: 80
  }
]

// Maintenance records
export const maintenanceRecords = [
  {
    id: 'MT001',
    vehicleId: 'VH001',
    type: 'scheduled',
    category: 'Oil Change',
    description: 'Regular oil change and filter replacement',
    status: 'completed',
    scheduledDate: '2024-01-15',
    completedDate: '2024-01-15',
    cost: 250.00,
    vendor: 'AutoCare Plus',
    technician: 'James Wilson',
    notes: 'Used synthetic oil as recommended',
    nextScheduled: '2024-04-15'
  },
  {
    id: 'MT002',
    vehicleId: 'VH003',
    type: 'repair',
    category: 'Refrigeration Unit',
    description: 'Compressor replacement for cooling unit',
    status: 'in-progress',
    scheduledDate: '2024-02-20',
    completedDate: null,
    cost: 3500.00,
    vendor: 'CoolTech Services',
    technician: 'Mark Thompson',
    notes: 'Parts ordered - ETA 3 days',
    nextScheduled: null
  },
  {
    id: 'MT003',
    vehicleId: 'VH002',
    type: 'scheduled',
    category: 'Brake Inspection',
    description: 'Comprehensive brake system inspection and pad replacement',
    status: 'scheduled',
    scheduledDate: '2024-03-20',
    completedDate: null,
    cost: 450.00,
    vendor: 'FleetFix Pro',
    technician: null,
    notes: '',
    nextScheduled: null
  },
  {
    id: 'MT004',
    vehicleId: 'VH004',
    type: 'scheduled',
    category: 'Tire Rotation',
    description: 'Tire rotation and alignment check',
    status: 'completed',
    scheduledDate: '2024-01-28',
    completedDate: '2024-01-28',
    cost: 180.00,
    vendor: 'TireWorld',
    technician: 'Alex Rivera',
    notes: 'Front tires showing wear - monitor closely',
    nextScheduled: '2024-04-28'
  },
  {
    id: 'MT005',
    vehicleId: 'VH006',
    type: 'emergency',
    category: 'Engine',
    description: 'Engine overheating issue - thermostat replacement',
    status: 'completed',
    scheduledDate: '2024-02-05',
    completedDate: '2024-02-06',
    cost: 890.00,
    vendor: 'FleetFix Pro',
    technician: 'James Wilson',
    notes: 'Replaced thermostat and coolant flush',
    nextScheduled: null
  },
  {
    id: 'MT006',
    vehicleId: 'VH001',
    type: 'scheduled',
    category: 'Full Service',
    description: 'Comprehensive vehicle inspection and service',
    status: 'scheduled',
    scheduledDate: '2024-04-15',
    completedDate: null,
    cost: 850.00,
    vendor: 'AutoCare Plus',
    technician: null,
    notes: '',
    nextScheduled: null
  }
]

// Route data
export const routes = [
  {
    id: 'RT001',
    name: 'Northeast Express',
    origin: 'New York, NY',
    destination: 'Boston, MA',
    distance: 215,
    estimatedTime: '4h 30m',
    stops: 2,
    status: 'active',
    frequency: 'daily',
    assignedVehicles: ['VH001', 'VH002'],
    tollCost: 45.00,
    fuelEstimate: 85.00
  },
  {
    id: 'RT002',
    name: 'Capital Route',
    origin: 'New York, NY',
    destination: 'Washington, DC',
    distance: 228,
    estimatedTime: '4h 45m',
    stops: 3,
    status: 'active',
    frequency: 'daily',
    assignedVehicles: ['VH004', 'VH006'],
    tollCost: 52.00,
    fuelEstimate: 92.00
  },
  {
    id: 'RT003',
    name: 'Philly Link',
    origin: 'Newark, NJ',
    destination: 'Philadelphia, PA',
    distance: 85,
    estimatedTime: '1h 45m',
    stops: 1,
    status: 'active',
    frequency: 'twice-daily',
    assignedVehicles: ['VH002'],
    tollCost: 18.00,
    fuelEstimate: 35.00
  },
  {
    id: 'RT004',
    name: 'New England Circuit',
    origin: 'Jersey City, NJ',
    destination: 'Providence, RI',
    distance: 185,
    estimatedTime: '3h 30m',
    stops: 4,
    status: 'active',
    frequency: 'weekly',
    assignedVehicles: ['VH001'],
    tollCost: 38.00,
    fuelEstimate: 75.00
  },
  {
    id: 'RT005',
    name: 'Hartford Express',
    origin: 'Jersey City, NJ',
    destination: 'Hartford, CT',
    distance: 120,
    estimatedTime: '2h 15m',
    stops: 1,
    status: 'inactive',
    frequency: 'on-demand',
    assignedVehicles: [],
    tollCost: 25.00,
    fuelEstimate: 48.00
  }
]

// Dashboard statistics
export const dashboardStats = {
  totalVehicles: 6,
  activeVehicles: 4,
  totalDrivers: 6,
  activeDrivers: 4,
  totalShipments: 156,
  pendingShipments: 12,
  inTransitShipments: 8,
  deliveredThisMonth: 134,
  revenue: {
    thisMonth: 125430,
    lastMonth: 118920,
    growth: 5.5
  },
  fuelCost: {
    thisMonth: 18540,
    lastMonth: 17890,
    change: 3.6
  },
  maintenanceCost: {
    thisMonth: 8920,
    lastMonth: 12450,
    change: -28.4
  },
  efficiency: {
    onTimeDelivery: 94.5,
    fuelEfficiency: 8.2,
    vehicleUtilization: 87.3
  }
}

// Performance data for charts
export const performanceData = {
  weekly: [
    { name: 'Mon', deliveries: 24, revenue: 4200 },
    { name: 'Tue', deliveries: 28, revenue: 4800 },
    { name: 'Wed', deliveries: 32, revenue: 5400 },
    { name: 'Thu', deliveries: 26, revenue: 4500 },
    { name: 'Fri', deliveries: 35, revenue: 5900 },
    { name: 'Sat', deliveries: 22, revenue: 3800 },
    { name: 'Sun', deliveries: 15, revenue: 2600 }
  ],
  monthly: [
    { name: 'Jan', deliveries: 580, revenue: 98500, fuel: 14200, maintenance: 8500 },
    { name: 'Feb', deliveries: 620, revenue: 105200, fuel: 15100, maintenance: 12450 },
    { name: 'Mar', deliveries: 710, revenue: 125430, fuel: 18540, maintenance: 8920 }
  ],
  vehiclePerformance: [
    { vehicle: 'VH001', trips: 45, distance: 4520, fuel: 580, efficiency: 7.8 },
    { vehicle: 'VH002', trips: 62, distance: 3100, fuel: 320, efficiency: 9.7 },
    { vehicle: 'VH004', trips: 38, distance: 2840, fuel: 340, efficiency: 8.4 },
    { vehicle: 'VH006', trips: 28, distance: 3600, fuel: 490, efficiency: 7.3 }
  ],
  driverPerformance: [
    { driver: 'John Smith', trips: 45, rating: 4.8, onTime: 96 },
    { driver: 'Sarah Wilson', trips: 62, rating: 4.9, onTime: 98 },
    { driver: 'Mike Brown', trips: 38, rating: 4.6, onTime: 92 },
    { driver: 'Emily Davis', trips: 28, rating: 4.7, onTime: 95 }
  ]
}

// Notifications
export const notifications = [
  {
    id: 1,
    type: 'alert',
    title: 'Vehicle Maintenance Due',
    message: 'VH002 (Mercedes Sprinter) is due for scheduled maintenance in 3 days.',
    timestamp: '2024-03-14T10:30:00',
    read: false
  },
  {
    id: 2,
    type: 'success',
    title: 'Delivery Completed',
    message: 'Shipment LFP-2024-001235 has been successfully delivered.',
    timestamp: '2024-03-13T15:45:00',
    read: true
  },
  {
    id: 3,
    type: 'warning',
    title: 'Low Fuel Alert',
    message: 'VH005 (Ford Transit) fuel level is below 15%. Refueling recommended.',
    timestamp: '2024-03-14T08:15:00',
    read: false
  },
  {
    id: 4,
    type: 'info',
    title: 'New Driver Assignment',
    message: 'Robert Taylor has been assigned to route RT002 starting tomorrow.',
    timestamp: '2024-03-13T14:00:00',
    read: true
  },
  {
    id: 5,
    type: 'alert',
    title: 'License Expiry Warning',
    message: 'Driver Sarah Wilson license expires in 6 months. Schedule renewal.',
    timestamp: '2024-03-12T09:00:00',
    read: false
  }
]
