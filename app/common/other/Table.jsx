const Table = ({ headers, children, emptyMessage = 'داده‌ای یافت نشد' }) => {
    if (!children) {
        return (
            <div className="bg-white rounded-2xl border border-slate-100 p-12 flex flex-col items-center justify-center">
                <svg className="w-12 h-12 text-slate-200 mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V9z" />
                    <polyline points="13 2 13 9 20 9" />
                </svg>
                <h5 className="text-sm text-text-secondary">{emptyMessage}</h5>
            </div>
        )
    }

    return (
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full min-w-max">
                    <thead>
                        <tr className="bg-slate-50 border-b border-slate-100">
                            {headers.map(header => (
                                <th
                                    key={header}
                                    className="px-4 py-3.5 text-right text-xs font-semibold text-text-secondary uppercase tracking-wider"
                                >
                                    {header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">{children}</tbody>
                </table>
            </div>
        </div>
    )
}

export default Table
