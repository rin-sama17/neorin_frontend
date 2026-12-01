'use client'

import { useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

export function Drawer({ open, onClose, children, side = 'right', className }) {
    const handleKeyDown = useCallback(
        e => {
            if (e.key === 'Escape') onClose()
        },
        [onClose],
    )

    useEffect(() => {
        if (open) {
            document.addEventListener('keydown', handleKeyDown)
            document.body.style.overflow = 'hidden'
        }
        return () => {
            document.removeEventListener('keydown', handleKeyDown)
            document.body.style.overflow = ''
        }
    }, [open, handleKeyDown])

    const sideStyles = {
        right: 'right-0 top-0 h-full',
        left: 'left-0 top-0 h-full',
        bottom: 'bottom-0 left-0 w-full',
        top: 'top-0 left-0 w-full',
    }

    const slideVariants = {
        right: { initial: { x: '100%' }, animate: { x: 0 }, exit: { x: '100%' } },
        left: { initial: { x: '-100%' }, animate: { x: 0 }, exit: { x: '-100%' } },
        bottom: { initial: { y: '100%' }, animate: { y: 0 }, exit: { y: '100%' } },
        top: { initial: { y: '-100%' }, animate: { y: 0 }, exit: { y: '-100%' } },
    }

    return (
        <AnimatePresence>
            {open && (
                <div className="fixed inset-0 z-50">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                        onClick={onClose}
                    />
                    <motion.div
                        initial={slideVariants[side].initial}
                        animate={slideVariants[side].animate}
                        exit={slideVariants[side].exit}
                        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                        className={cn(
                            'absolute bg-white shadow-2xl overflow-y-auto',
                            sideStyles[side],
                            side === 'bottom' || side === 'top' ? 'max-h-[80vh] rounded-t-3xl' : 'w-[min(400px,90vw)]',
                            className,
                        )}
                    >
                        {children}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )
}

export function DrawerHeader({ children, onClose, className }) {
    return (
        <div className={cn('flex items-center justify-between p-5 border-b border-slate-100 sticky top-0 bg-white z-10', className)}>
            <h2 className="text-lg font-semibold text-text-primary">{children}</h2>
            {onClose && (
                <button onClick={onClose} className="icon-btn" aria-label="بستن">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>
            )}
        </div>
    )
}

export function DrawerBody({ children, className }) {
    return <div className={cn('p-5', className)}>{children}</div>
}
