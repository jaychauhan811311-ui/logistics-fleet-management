import React, { Suspense, lazy, useState } from 'react'
import { Download, TrendingUp, Truck, Package, DollarSign } from 'lucide-react'
import Button from '../components/Common/Button'
import { PageLoader } from '../components/Common/LoadingSpinner'
import { useData } from '../context/DataContext'
import { useToast } from '../context/ToastContext'
import { formatCurrency, formatNumber } from '../utils/helpers'

const ReportsCharts = lazy(() => import('../components/Reports/ReportsCharts'))

const Reports = () => {
  const { performanceData, dashboardStats, vehicles, loading } = useData()
  const { success } = useToast()
  const [dateRange, setDateRange] = useState('monthly')
  const [reportType, setReportType] = useState('overview')

  const pieData = [
    { name: 'Active', value: vehicles.filter((vehicle) => vehicle.status === 'active').length },
    { name: 'Maintenance', value: vehicles.filter((vehicle) => vehicle.status === 'maintenance').length },
    { name: 'Inactive', value: vehicles.filter((vehicle) => vehicle.status === 'inactive').length },
  ]

  if (loading || !performanceData || !dashboardStats) {
    return <PageLoader />
  }

  const downloadCsv = (filename, rows) => {
    const csv = rows
      .map((row) => row.map((value) => `"${String(value ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\n')

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    link.click()
    URL.revokeObjectURL(url)
  }

  const handleExportReport = () => {
    const summaryRows = [
      ['Section', 'Metric', 'Value'],
      ['Overview', 'Deliveries', dashboardStats.deliveredThisMonth],
      ['Overview', 'Revenue', dashboardStats.revenue.thisMonth],
      ['Overview', 'Fleet Utilization', `${dashboardStats.efficiency.vehicleUtilization}%`],
      ['Overview', 'On-Time Delivery', `${dashboardStats.efficiency.onTimeDelivery}%`],
      ['Financial', 'Fuel Cost', dashboardStats.fuelCost.thisMonth],
      ['Financial', 'Maintenance Cost', dashboardStats.maintenanceCost.thisMonth],
    ]

    const monthlyRows = [
      ['Month', 'Deliveries', 'Revenue', 'Fuel', 'Maintenance'],
      ...performanceData.monthly.map((item) => [item.name, item.deliveries, item.revenue, item.fuel, item.maintenance]),
    ]

    const driverRows = [
      ['Driver', 'Trips', 'On-Time %', 'Rating'],
      ...performanceData.driverPerformance.map((driver) => [driver.driver, driver.trips, driver.onTime, driver.rating]),
    ]

    downloadCsv(
      `logifleet-report-${reportType}-${new Date().toISOString().split('T')[0]}.csv`,
      [...summaryRows, [], ...monthlyRows, [], ...driverRows]
    )
    success('Report exported successfully')
  }

  return (
    <div className="page-container">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="section-title">Reports & Analytics</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Comprehensive insights into your fleet performance
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="select-field w-auto"
          >
            <option value="weekly">Last 7 Days</option>
            <option value="monthly">Last 30 Days</option>
            <option value="quarterly">Last Quarter</option>
            <option value="yearly">This Year</option>
          </select>
          <Button variant="primary" icon={Download} onClick={handleExportReport}>
            Export Report
          </Button>
        </div>
      </div>

      <div className="flex gap-2 bg-gray-100 dark:bg-dark-100 p-1 rounded-lg w-fit">
        {['overview', 'fleet', 'financial', 'drivers'].map((type) => (
          <button
            key={type}
            onClick={() => setReportType(type)}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
              reportType === type
                ? 'bg-white dark:bg-dark-200 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'
            }`}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-primary-100 dark:bg-primary-900/30">
              <Package size={20} className="text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatNumber(dashboardStats.deliveredThisMonth)}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Deliveries</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-100 dark:bg-green-900/30">
              <DollarSign size={20} className="text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(dashboardStats.revenue.thisMonth)}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Revenue</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-yellow-100 dark:bg-yellow-900/30">
              <Truck size={20} className="text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardStats.efficiency.vehicleUtilization}%</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Utilization</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-purple-100 dark:bg-purple-900/30">
              <TrendingUp size={20} className="text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{dashboardStats.efficiency.onTimeDelivery}%</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">On-Time Rate</p>
            </div>
          </div>
        </div>
      </div>

      <Suspense fallback={<PageLoader />}>
        <ReportsCharts performanceData={performanceData} pieData={pieData} />
      </Suspense>
    </div>
  )
}

export default Reports
