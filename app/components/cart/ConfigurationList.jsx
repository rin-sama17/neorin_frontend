'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { ConfigurationChip } from './ConfigurationChip'
import { cn } from '@/lib/utils'

// ConfigurationList — renders a product/order item's configuration
// (size, fabrics, colors, category attributes, custom inputs) dynamically.
// Collapsed by default beyond `previewCount` chips, expandable on demand.
// `configuration` shape: see lib/constants.js
export function ConfigurationList({ configuration, previewCount = 3 }) {
    const [expanded, setExpanded] = useState(false)

    const chips = []

    if (configuration.sizeLabel) {
        chips.push({ label: 'سایز', value: configuration.sizeLabel })
    }
    configuration.fabricLabels?.forEach(f =>
        chips.push({ label: 'پارچه', value: f }),
    )
    configuration.colorLabels?.forEach(c =>
        chips.push({ label: 'رنگ', value: c.label, colorHex: c.hex }),
    )
    configuration.attributes?.forEach(a =>
        chips.push({ label: a.attributeLabel, value: a.valueLabel }),
    )
    configuration.customInputs?.forEach(c =>
        chips.push({ label: c.label, value: c.value }),
    )

    if (chips.length === 0) return null

    const visible = expanded ? chips : chips.slice(0, previewCount)
    const hasMore = chips.length > previewCount

    return (
        <div>
            <div className="flex flex-wrap gap-1.5">
                <AnimatePresence initial={false}>
                    {visible.map((chip, i) => (
                        <motion.div
                            key={`${chip.label}-${chip.value}-${i}`}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.15 }}>
                            <ConfigurationChip {...chip} />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {hasMore && (
                <button
                    onClick={() => setExpanded(e => !e)}
                    className="mt-2 flex items-center gap-1 text-xs font-medium text-gray-400 hover:text-primary">
                    {expanded
                        ? 'نمایش کمتر'
                        : `+${chips.length - previewCount} مورد دیگر`}
                    <ChevronDown
                        className={cn(
                            'h-3 w-3 transition-transform',
                            expanded && 'rotate-180',
                        )}
                    />
                </button>
            )}
        </div>
    )
}
