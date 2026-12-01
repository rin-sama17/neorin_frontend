'use client'
import { createContext, useContext, useReducer, useCallback } from 'react'

const ConfiguratorContext = createContext()

const initialState = {
    product: null,
    currentItemIndex: 0,
    selections: {},
    quantities: {},
    calculation: null,
    summary: null,
    errors: {},
    visibleItems: [],
    visibleAttributes: {},
}

function configuratorReducer(state, action) {
    switch (action.type) {
        case 'SET_PRODUCT':
            return { ...state, product: action.payload }
        case 'SET_SELECTION':
            return {
                ...state,
                selections: {
                    ...state.selections,
                    [action.itemId]: {
                        ...(state.selections[action.itemId] || {}),
                        [action.attributeId]: action.value,
                    },
                },
            }
        case 'SET_QUANTITY':
            return {
                ...state,
                quantities: { ...state.quantities, [action.itemId]: action.quantity },
            }
        case 'NEXT_ITEM':
            return { ...state, currentItemIndex: state.currentItemIndex + 1 }
        case 'PREV_ITEM':
            return { ...state, currentItemIndex: Math.max(0, state.currentItemIndex - 1) }
        case 'SET_ITEM_INDEX':
            return { ...state, currentItemIndex: action.payload }
        case 'SET_CALCULATION':
            return { ...state, calculation: action.payload }
        case 'SET_SUMMARY':
            return { ...state, summary: action.payload }
        case 'SET_VISIBLE_ITEMS':
            return { ...state, visibleItems: action.payload }
        case 'SET_VISIBLE_ATTRIBUTES':
            return { ...state, visibleAttributes: action.payload }
        case 'SET_ERRORS':
            return { ...state, errors: action.payload }
        case 'RESET':
            return initialState
        default:
            return state
    }
}

export function ConfiguratorProvider({ product, children }) {
    const [state, dispatch] = useReducer(configuratorReducer, {
        ...initialState,
        product,
        visibleItems: product?.items || [],
    })

    const setSelection = useCallback((itemId, attributeId, value) => {
        dispatch({ type: 'SET_SELECTION', itemId, attributeId, value })
    }, [])

    const setQuantity = useCallback((itemId, quantity) => {
        dispatch({ type: 'SET_QUANTITY', itemId, quantity })
    }, [])

    const navigate = useCallback((direction) => {
        dispatch({ type: direction === 'next' ? 'NEXT_ITEM' : 'PREV_ITEM' })
    }, [])

    const goToItem = useCallback((index) => {
        dispatch({ type: 'SET_ITEM_INDEX', payload: index })
    }, [])

    const setCalculation = useCallback((data) => {
        dispatch({ type: 'SET_CALCULATION', payload: data })
    }, [])

    const reset = useCallback(() => {
        dispatch({ type: 'RESET' })
    }, [])

    return (
        <ConfiguratorContext.Provider
            value={{
                ...state,
                setSelection,
                setQuantity,
                navigate,
                goToItem,
                setCalculation,
                reset,
                dispatch,
            }}
        >
            {children}
        </ConfiguratorContext.Provider>
    )
}

export function useConfigurator() {
    const ctx = useContext(ConfiguratorContext)
    if (!ctx) throw new Error('useConfigurator must be used within ConfiguratorProvider')
    return ctx
}