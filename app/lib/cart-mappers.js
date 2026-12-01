export function mapCartItemConfiguration(item) {
    return {
        sizeLabel: item.size?.name,
        fabricLabels: item.fabrics?.map(fabric => fabric.title) ?? [],
        attributes:
            item.attributes?.map(attribute => ({
                attributeId: attribute?.attribute_id,
                attributeLabel: attribute?.attribute_name,
                valueLabel: attribute?.value ?? '',
            })) ?? [],
    }
}
