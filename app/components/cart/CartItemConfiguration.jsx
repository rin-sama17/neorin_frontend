// CartItemConfiguration.jsx
const CartItemConfiguration = ({ item }) => {
    const hasConfig =
        item.size || item.fabrics?.length > 0 || item.attributes?.length > 0

    if (!hasConfig) return null

    return (
        <div className="flex flex-wrap gap-1.5">
            div
            {item.fabrics?.map(f => (
                <span
                    key={f.id}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-slate-200 text-xs text-slate-500 bg-white">
                    <i className="fa-solid fa-layer-group text-[9px] text-slate-400" />
                    {f.title}
                </span>
            ))}
            {item.attributes?.map(attr => (
                <span
                    key={attr.attribute_id}
                    className="inline-flex text-center items-center gap-1 px-2 py-0.5 rounded-full border border-slate-200 text-xs text-slate-500 bg-white">
                    <span className="text-slate-300">
                        {attr.attribute_name}:
                    </span>
                    <p>{attr.value ?? '—'}</p>
                </span>
            ))}
        </div>
    )
}

export default CartItemConfiguration
