import React from 'react'
import { motion } from 'framer-motion'
import { Truck, Users, Package, DollarSign, Fuel, Wrench, TrendingUp, Clock } from 'lucide-react'
import StatCard from '../components/Dashboard/StatCard'
import FleetOverview from '../components/Dashboard/FleetOverview'
import RecentDeliveries from '../components/Dashboard/RecentDeliveries'
import PerformanceChart from '../components/Dashboard/PerformanceChart'
import { PageLoader } from '../components/Common/LoadingSpinner'
import { useData } from '../context/DataContext'

const Dashboard = () => {
  const { dashboardStats, performanceData, vehicles, shipments, loading } = useData()

  if (loading || !dashboardStats || !performanceData) {
    return <PageLoader />
  }

  const stats = [
    {
      title: 'Total Vehicles',
      value: dashboardStats.totalVehicles,
      change: dashboardStats.efficiency.vehicleUtilization,
      icon: Truck,
      iconColor: 'primary',
      format: 'number'
    },
    {
      title: 'Active Drivers',
      value: dashboardStats.activeDrivers,
      change: dashboardStats.totalDrivers ? (dashboardStats.activeDrivers / dashboardStats.totalDrivers) * 100 : 0,
      icon: Users,
      iconColor: 'secondary',
      format: 'number'
    },
    {
      title: 'Monthly Revenue',
      value: dashboardStats.revenue.thisMonth,
      change: dashboardStats.revenue.growth,
      icon: DollarSign,
      iconColor: 'accent',
      format: 'currency'
    },
    {
      title: 'Deliveries This Month',
      value: dashboardStats.deliveredThisMonth,
      change: dashboardStats.revenue.growth,
      icon: Package,
      iconColor: 'primary',
      format: 'number'
    }
  ]

  const secondaryStats = [
    {
      title: 'On-Time Delivery Rate',
      value: dashboardStats.efficiency.onTimeDelivery,
      icon: Clock,
      iconColor: 'secondary',
      format: 'percentage'
    },
    {
      title: 'Fleet Utilization',
      value: dashboardStats.efficiency.vehicleUtilization,
      icon: TrendingUp,
      iconColor: 'primary',
      format: 'percentage'
    },
    {
      title: 'Fuel Costs',
      value: dashboardStats.fuelCost.thisMonth,
      change: dashboardStats.fuelCost.change,
      icon: Fuel,
      iconColor: 'accent',
      format: 'currency'
    },
    {
      title: 'Maintenance Costs',
      value: dashboardStats.maintenanceCost.thisMonth,
      change: dashboardStats.maintenanceCost.change,
      icon: Wrench,
      iconColor: 'red',
      format: 'currency'
    }
  ]

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title">Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Welcome back! Here's your fleet overview.
          </p>
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Last updated: {new Date().toLocaleString()}
        </div>
      </div>

      {/* Primary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat, index) => (
          <StatCard key={stat.title} {...stat} delay={index * 0.1} />
        ))}
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {secondaryStats.map((stat, index) => (
          <StatCard key={stat.title} {...stat} delay={0.4 + index * 0.1} />
        ))}
      </div>

      {/* Charts and Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance Chart - takes 2 columns */}
        <div className="lg:col-span-2">
          <PerformanceChart />
        </div>
        
        {/* Fleet Overview */}
        <FleetOverview vehicles={vehicles} />
      </div>

      {/* Recent Deliveries */}
      <RecentDeliveries shipments={shipments} />
    </div>
  )
}

export default Dashboard
