import React from 'react'
import { motion } from 'framer-motion'
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react'

const Table = ({
  columns,
  data,
  sortField,
  sortDirection,
  onSort,
  onRowClick,
  emptyMessage = 'No data available',
  loading = false
}) => {
  const renderSortIcon = (field) => {
    if (sortField !== field) {
      return <ChevronsUpDown size={14} className="text-gray-400" />
    }
    return sortDirection === 'asc' 
      ? <ChevronUp size={14} className="text-primary-500" />
      : <ChevronDown size={14} className="text-primary-500" />
  }

  if (loading) {
    return (
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-800">
              {columns.map((col, idx) => (
                <th key={idx} className="px-4 py-3 text-left">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-20"></div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...Array(5)].map((_, rowIdx) => (
              <tr key={rowIdx} className="border-b border-gray-50 dark:border-gray-800">
                {columns.map((_, colIdx) => (
                  <td key={colIdx} className="px-4 py-4">
                    <div className="h-4 bg-gray-100 dark:bg-gray-800 rounded animate-pulse"></div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  if (!data || data.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-100 dark:border-gray-800">
            {columns.map((col, idx) => (
              <th
                key={idx}
                className={`px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider ${
                  col.sortable ? 'cursor-pointer hover:text-gray-700 dark:hover:text-gray-200' : ''
                }`}
                style={{ width: col.width }}
                onClick={() => col.sortable && onSort && onSort(col.field)}
              >
                <div className="flex items-center gap-1">
                  {col.header}
                  {col.sortable && renderSortIcon(col.field)}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIdx) => (
            <motion.tr
              key={row.id || rowIdx}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: rowIdx * 0.02 }}
              className={`table-row ${onRowClick ? 'cursor-pointer' : ''}`}
              onClick={() => onRowClick && onRowClick(row)}
            >
              {columns.map((col, colIdx) => (
                <td key={colIdx} className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300">
                  {col.render ? col.render(row) : row[col.field]}
                </td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Table
