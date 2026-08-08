export default function objectToList(
    obj,
    keyName = 'attribute_id',
    valueName = 'value_id',
) {
    return Object.entries(obj)
        .filter(([, val]) => val !== '' && val !== null && val !== undefined)
        .map(([key, val]) => ({
            [keyName]: Number(key),
            [valueName]: val,
        }))
}
