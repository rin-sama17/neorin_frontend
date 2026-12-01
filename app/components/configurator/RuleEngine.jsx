'use client'
import { useEffect } from 'react'
import { useConfigurator } from './ConfiguratorProvider'

function evaluateRule(rule, selections) {
    const currentValue = selections[rule.condition_attribute_id]
    if (currentValue === undefined || currentValue === null) return false

    const target = String(currentValue)
    const condition = String(rule.condition_value)

    switch (rule.condition_operator) {
        case 'equals': return target === condition
        case 'not_equals': return target !== condition
        case 'greater_than': return Number(target) > Number(condition)
        case 'less_than': return Number(target) < Number(condition)
        case 'contains': return target.includes(condition)
        default: return false
    }
}

export function useRuleEngine(rules = []) {
    const { selections, dispatch, product, currentItemIndex } = useConfigurator()

    useEffect(() => {
        if (!rules.length || !product?.items) return

        const visibleItems = product.items.map(item => {
            const itemRules = rules.filter(r => r.target_attribute_id === `item_${item.id}`)
            if (!itemRules.length) return true
            return itemRules.some(rule => evaluateRule(rule, selections))
        })

        dispatch({ type: 'SET_VISIBLE_ITEMS', payload: visibleItems })

        const visibleAttributes = {}
        product.items.forEach((item, idx) => {
            visibleAttributes[item.id] = (item.attributes || []).map(attr => {
                const attrRules = rules.filter(r => r.target_attribute_id === attr.id)
                if (!attrRules.length) return true
                return attrRules.some(rule => evaluateRule(rule, selections))
            })
        })

        dispatch({ type: 'SET_VISIBLE_ATTRIBUTES', payload: visibleAttributes })
    }, [selections, rules, product])
}

export function RuleEngine({ rules, children }) {
    useRuleEngine(rules)
    return children
}