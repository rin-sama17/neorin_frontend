'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

export function Accordion({ items, className }) {
    const [openIndex, setOpenIndex] = useState(null)

    return (
        <div className={cn('divide-y divide-slate-100', className)}>
            {items.map((item, index) => {
                const isOpen = openIndex === index
                return (
                    <div key={item.key || index}>
                        <button
                            type="button"
                            onClick={() => setOpenIndex(isOpen ? null : index)}
                            className="flex items-center justify-between w-full py-4 text-right"
                        >
                            <span className="text-sm font-medium text-text-primary">
                                {item.label}
                            </span>
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className={cn('text-slate-400 transition-transform shrink-0', isOpen && 'rotate-180')}
                            >
                                <path d="M6 9l6 6 6-6" />
                            </svg>
                        </button>
                        <AnimatePresence>
                            {isOpen && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden"
                                >
                                    <div className="pb-4 text-sm text-text-secondary">
                                        {item.content}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                )
            })}
        </div>
    )
}

export function AccordionFilter({ title, count, children, className }) {
    const [open, setOpen] = useState(true)

    return (
        <div className={cn('py-3', className)}>
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className="flex items-center justify-between w-full text-right"
            >
                <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-text-primary">{title}</span>
                    {count > 0 && (
                        <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded-full font-medium">
                            {count}
                        </span>
                    )}
                </div>
                <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={cn('text-slate-400 transition-transform shrink-0', open && 'rotate-180')}
                >
                    <path d="M6 9l6 6 6-6" />
                </svg>
            </button>
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        <div className="pt-3">{children}</div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default AccordionFilter
