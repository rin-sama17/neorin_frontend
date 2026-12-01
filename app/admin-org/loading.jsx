import Table from '@/common/other/Table'
import React from 'react'

const loading = () => {
    return (
        <Table headers={['#']}>
            {Array.from({ length: 8 }).map((_, index) => (
                <tr key={index} className="border-b animate-pulse">
                    {/* ID */}
                    <td className="px-3 py-4">
                        <div className="h-4 w-8 rounded bg-slate-200" />
                    </td>

                    {/* Name */}
                    <td className="px-3 py-4">
                        <div className="h-4 w-36 rounded bg-slate-200" />
                    </td>

                    {/* Parent */}
                    <td className="px-3 py-4">
                        <div className="h-4 w-28 rounded bg-slate-200" />
                    </td>

                    {/* Status */}
                    <td className="px-3 py-4">
                        <div className="h-6 w-16 rounded-full bg-slate-200" />
                    </td>

                    {/* Date */}
                    <td className="px-3 py-4">
                        <div className="h-4 w-24 rounded bg-slate-200" />
                    </td>

                    {/* Actions */}
                    <td className="px-3 py-4">
                        <div className="flex gap-2">
                            <div className="h-9 w-9 rounded-md bg-slate-200" />
                            <div className="h-9 w-9 rounded-md bg-slate-200" />
                        </div>
                    </td>
                </tr>
            ))}
        </Table>
    )
}

export default loading
