export function buildCheckoutPayload(state) {
    const items = state.order.map(productId => {
        const cfg = state.products[productId]
        const { product } = cfg

        const attributes = (product.checkout_attributes || [])
            .filter(attr => cfg.attributes[attr.id] != null)
            .map(attr => {
                const selected = cfg.attributes[attr.id]
                const isMultiValue = Array.isArray(selected)
                const valueObj = isMultiValue
                    ? selected.map(
                          valId =>
                              attr.values?.find(v => v.id === valId)?.value,
                      )
                    : attr.values?.find(v => v.id === selected)?.value ??
                      selected

                return {
                    attribute_id: attr.id,
                    type: attr.type,
                    value_id: isMultiValue
                        ? selected
                        : typeof selected === 'number' ||
                            typeof selected === 'string'
                          ? selected
                          : null,
                    value: valueObj,
                }
            })

        return {
            item_type: product.category?.slug || product.category?.id,
            product_id: product.id,
            size_id: cfg.sizeId,
            fabric_ids: cfg.fabricIds,
            quantity: cfg.quantity,
            attributes,
        }
    })

    const addons = Object.entries(state.addons).map(([addonId, quantity]) => ({
        addon_id: Number(addonId),
        quantity,
    }))

    return { items, addons }
}
