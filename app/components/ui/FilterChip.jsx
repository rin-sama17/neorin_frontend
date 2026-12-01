'use client'

import { X } from 'lucide-react'
import { motion } from 'framer-motion'

export default function FilterChip({ label, onRemove }) {
  return (
    <motion.button
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      type="button"
      onClick={onRemove}
      className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-full pl-2 pr-3 py-1.5 text-xs text-primary hover:border-secondary transition-colors"
    >
      {label}
      <X size={12} className="text-gray-400" />
    </motion.button>
  )
}
