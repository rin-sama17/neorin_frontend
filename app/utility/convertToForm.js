export default function convertToForm(values) {
    const formData = new FormData()

    Object.entries(values).forEach(([key, value]) => {
        if (key === 'image') {
            if (value instanceof File) formData.append('image', value)
        } else if (key === 'images') {
            if (Array.isArray(value)) {
                value.forEach((file, i) => {
                    if (file instanceof File)
                        formData.append(`images[${i}]`, file)
                })
            }
        } else if (Array.isArray(value)) {
            value.map((item, index) =>
                formData.append(`${key}[${index}]`, item),
            )
        } else if (value !== null && value !== undefined) {
            formData.append(key, value)
        }
    })

    return formData
}
