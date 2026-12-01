'use client'
import Link from 'next/link'
import Table from '@/common/other/Table'
import DeleteSize from './delete/DeleteSize'

const SizeList = ({ sizes }) => {
    return (
        <Table
            headers={[
                '#',
                'نام',
                'ابعاد',
                'موجودی',
                'قیمت',
                'تخفیف',
                'قیمت نهایی',
                '',
            ]}>
            {sizes.map(size => (
                <tr
                    key={size.id}
                    className="border-b hover:bg-slate-50 transition-colors">
                    <td className="px-3 py-3 text-sm">{size.id}</td>

                    <td className="px-3 py-3">
                        <p className="font-medium text-sm">{size.name}</p>
                    </td>

                    <td className="px-3 py-3 text-sm text-slate-600">
                        {size.width} × {size.height}
                    </td>

                    <td className="px-3 py-3 text-sm text-slate-600">
                        {size.stock}
                    </td>

                    <td className="px-3 py-3 text-sm font-medium">
                        {Number(size.original_price).toLocaleString()}
                    </td>

                    <td className="px-3 py-3 text-sm text-slate-600">
                        {size.discount ? (
                            <span className="inline-flex px-2 py-1 rounded-full text-xs bg-orange-50 text-orange-700">
                                {size.discount.value}%
                            </span>
                        ) : (
                            '-'
                        )}
                    </td>

                    <td className="px-3 py-3 text-sm font-medium">
                        {size.discount
                            ? Number(size.discount.final_price).toLocaleString()
                            : '-'}
                    </td>

                    <td className="px-3 py-3">
                        <div className="flex items-center gap-1">
                            <Link
                                href={`/admin/size/edit/${size.id}`}
                                className="icon-btn hover:text-blue-600 hover:bg-blue-50">
                                <i className="fa-solid fa-pen" />
                            </Link>
                            <DeleteSize id={size.id} name={size.name} />
                        </div>
                    </td>
                </tr>
            ))}
        </Table>
    )
}

export default SizeList
