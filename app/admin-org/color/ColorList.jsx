'use client'
import Link from 'next/link'
import Table from '@/common/other/Table'
import { converterToJalali } from '@/utility'
import DeleteColor from './delete/DeleteColor'

const ColorList = ({ colors }) => {
    return (
        <Table headers={['#', 'رنگ', 'تاریخ', '']}>
            {colors.data.map(color => (
                <tr
                    key={color.id}
                    className="border-b hover:bg-slate-50 transition-colors">
                    <td className="px-3 py-3 text-sm">{color.id}</td>

                    <td className="px-3 py-3">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <div
                                    className="h-10 w-10 rounded-lg border border-slate-300 shadow"
                                    style={{ backgroundColor: color.hex }}
                                />
                                <div className="absolute inset-0 rounded-lg ring-1 ring-inset ring-white/20" />
                            </div>

                            <div>
                                <p className="text-sm font-semibold text-slate-800">
                                    {color.name}
                                </p>
                                <p className="font-mono text-xs text-slate-500">
                                    {color.hex.toUpperCase()}
                                </p>
                            </div>
                        </div>
                    </td>

                    <td className="px-3 py-3 text-slate-500">
                        {converterToJalali(color.created_at)}
                    </td>

                    <td className="px-3 py-3">
                        <div className="flex items-center gap-1">
                            <Link
                                href={`/admin/color/edit/${color.id}`}
                                className="icon-btn hover:text-blue-600 hover:bg-blue-50">
                                <i className="fa-solid fa-pen" />
                            </Link>
                            <DeleteColor id={color.id} name={color.name} />
                        </div>
                    </td>
                </tr>
            ))}
        </Table>
    )
}

export default ColorList
