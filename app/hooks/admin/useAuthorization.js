import useSWR from 'swr'
import axios from '@/lib/axios'

export const useAuthorization = () => {
    const { data: user, isLoading, error, mutate } = useSWR('/api/me', () =>
        axios.get('/api/me').then(res => res.data),
    )

    const roles = user?.roles || []
    const roleSlugs = roles.map(role => role.slug)
    const isSuperAdmin = roleSlugs.includes('super-admin')

    const permissions = Array.from(
        new Set(
            roles.flatMap(role =>
                (role.permissions || []).map(permission =>
                    typeof permission === 'string'
                        ? permission
                        : permission.slug,
                ),
            ),
        ),
    )

    const hasRole = role => roleSlugs.includes(role)

    const hasPermission = permission =>
        isSuperAdmin || permissions.includes(permission)

    const hasAnyPermission = (...required) =>
        isSuperAdmin || required.some(permission => permissions.includes(permission))

    const hasAllPermissions = (...required) =>
        isSuperAdmin || required.every(permission => permissions.includes(permission))

    return {
        user,
        roles,
        roleSlugs,
        permissions,
        isSuperAdmin,
        isLoading,
        error,
        mutate,
        hasRole,
        hasPermission,
        hasAnyPermission,
        hasAllPermissions,
    }
}
