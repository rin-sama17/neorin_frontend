const LoadingSkeleton = () => {
    return (
        <div className="space-y-6 animate-pulse">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="bg-white rounded-2xl shadow-card p-5">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-slate-200" />
                            <div className="space-y-2 flex-1">
                                <div className="h-4 w-20 bg-slate-200 rounded" />
                                <div className="h-8 w-24 bg-slate-200 rounded" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="bg-white rounded-2xl shadow-card p-8">
                <div className="h-8 w-48 bg-slate-200 rounded mx-auto mb-4" />
                <div className="h-4 w-64 bg-slate-200 rounded mx-auto" />
            </div>
        </div>
    )
}

export default LoadingSkeleton
