import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Truck,
  Users,
  Package,
  Route,
  Wrench,
  BarChart3,
  Settings,
  ChevronLeft,
  X
} from 'lucide-react'

const Sidebar = ({ isOpen, mobileOpen, onMobileClose }) => {
  const location = useLocation()

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/fleet', icon: Truck, label: 'Fleet' },
    { path: '/drivers', icon: Users, label: 'Drivers' },
    { path: '/shipments', icon: Package, label: 'Shipments' },
    { path: '/routes', icon: Route, label: 'Routes' },
    { path: '/maintenance', icon: Wrench, label: 'Maintenance' },
    { path: '/reports', icon: BarChart3, label: 'Reports' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ]

  const NavItem = ({ item }) => {
    const isActive = location.pathname === item.path
    const Icon = item.icon

    return (
      <NavLink
        to={item.path}
        onClick={onMobileClose}
        className={`
          nav-link group
          ${isActive ? 'nav-link-active' : ''}
        `}
      >
        <Icon size={20} className={isActive ? 'text-primary-600 dark:text-primary-400' : ''} />
        <AnimatePresence>
          {isOpen && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              className="whitespace-nowrap overflow-hidden"
            >
              {item.label}
            </motion.span>
          )}
        </AnimatePresence>
      </NavLink>
    )
  }

  const sidebarContent = (
    <>
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-6 border-b border-gray-100 dark:border-gray-800">
        <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-lg shadow-primary-500/20">
          <Truck size={22} className="text-white" />
        </div>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              className="overflow-hidden"
            >
              <h1 className="text-xl font-bold text-gradient whitespace-nowrap">
                LogiFleet Pro
              </h1>
            </motion.div>
          )}
        </AnimatePresence>
        {/* Mobile close button */}
        <button
          onClick={onMobileClose}
          className="lg:hidden ml-auto p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-200"
        >
          <X size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavItem key={item.path} item={item} />
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-100 dark:border-gray-800">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center"
            >
              <p className="text-xs text-gray-400 dark:text-gray-500">
                © 2024 LogiFleet Pro
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                Version 1.0.0
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isOpen ? 256 : 80 }}
        className="hidden lg:flex flex-col fixed top-0 left-0 h-full bg-white dark:bg-dark-100 border-r border-gray-100 dark:border-gray-800 z-30"
      >
        {sidebarContent}
      </motion.aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="lg:hidden fixed top-0 left-0 h-full w-64 bg-white dark:bg-dark-100 border-r border-gray-100 dark:border-gray-800 z-50 flex flex-col"
          >
            {sidebarContent}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}

export default Sidebar
