'use server'

const options = {
    method: 'GET',
    headers: {
        Accept: 'application/json',
    },
    cache: 'no-store',
}
export async function fetchJson(url) {
    try {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/admin/${url}`,
            options,
        )

        const data = await res.json().catch(() => null)

        if (!res.ok) {
            throw new Error(
                data?.message ||
                    data?.error ||
                    `Request failed with status ${res.status}`,
            )
        }

        return data
    } catch (error) {
        console.error(error)
        throw error
    }
}

export async function getUser(id) {
    return fetchJson(`users/user/${id}`)
}

export async function getUsers() {
    return fetchJson(`users/user`)
}

export async function getSliders() {
    return fetchJson(`content/slider`)
}

export async function getSlider(id) {
    return fetchJson(`content/slider/${id}`)
}

export async function getAttribute(id) {
    return fetchJson(`product/category-attribute/${id}`)
}

export async function getAttributes() {
    return fetchJson(`product/category-attribute`)
}

export async function getCategories() {
    return fetchJson(`product/category`)
}

export async function getCategory(id) {
    return fetchJson(`product/category/${id}`)
}

export async function getCategoryValues() {
    return fetchJson(`product/category-value`)
}

export async function getCategoryValue(id) {
    return fetchJson(`product/category-value/${id}`)
}

export async function getPages() {
    return fetchJson(`content/page`)
}

export async function getPage(id) {
    return fetchJson(`content/page/${id}`)
}

export async function getProducts() {
    return fetchJson(`product/products`)
}

export async function getProduct(id) {
    return fetchJson(`product/products/${id}`)
}

export async function getFabrics() {
    return fetchJson(`product/fabrics`)
}

export async function getFabric(id) {
    return fetchJson(`product/fabrics/${id}`)
}

export async function getColors() {
    return fetchJson(`product/colors`)
}

export async function getColor(id) {
    return fetchJson(`product/colors/${id}`)
}

export async function getDiscounts() {
    return fetchJson(`product/discounts`)
}

export async function getDiscount(id) {
    return fetchJson(`product/discounts/${id}`)
}

export async function getSizes() {
    return fetchJson(`product/sizes`)
}

export async function getSize(id) {
    return fetchJson(`product/sizes/${id}`)
}
export async function getCities() {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/cities`,
        options,
    )
    if (!res.ok) {
        throw new Error('خطا در دریافت شهر ها')
    }
    return res.json()
}
