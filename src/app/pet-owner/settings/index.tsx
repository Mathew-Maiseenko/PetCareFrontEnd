import { SettingsScreen } from '@/feature/settings/ui/settingsScreen'
import { useLogout } from '@/feature/home/lib/logout'

export default function SettingsRoute() {
    const logout = useLogout()
    return <SettingsScreen onLogout={logout} />
}