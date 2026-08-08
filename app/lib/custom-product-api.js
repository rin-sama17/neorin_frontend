import axios from '@/lib/axios'

export const customProductApi = {
    list: () => axios.get('/api/custom-products').then(r => r.data),
    detail: slug => axios.get(`/api/custom-products/${slug}`).then(r => r.data),
    getItem: itemId => axios.get(`/api/custom-products/item/${itemId}`).then(r => r.data),
    evaluateRules: (itemId, selections) =>
        axios.post('/api/custom-products/rules', { item_id: itemId, selections }).then(r => r.data),
    evaluateAllRules: (customProductId, selections) =>
        axios.post('/api/custom-products/rules/all', { custom_product_id: customProductId, selections }).then(r => r.data),
    calculate: payload =>
        axios.post('/api/custom-products/calculate', payload).then(r => r.data),
    addToCart: payload =>
        axios.post('/api/cart/add', { ...payload, item_type: 'custom_product' }).then(r => r.data),
}
