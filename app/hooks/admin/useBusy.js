import { useCallback, useState } from 'react'

export const useBusy = fn => {
    const [busy, setBusy] = useState(false)

    const run = useCallback(
        async (...args) => {
            setBusy(true)
            try {
                return await fn(...args)
            } finally {
                setBusy(false)
            }
        },
        [fn],
    )

    return [busy, run]
}
