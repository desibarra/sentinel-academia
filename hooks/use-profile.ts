import { useEffect, useState } from "react"
import { userService, Profile } from "@/lib/services/user-service"
import { useUser } from "./use-user"

export function useProfile() {
    const { user, loading: userLoading } = useUser()
    const [profile, setProfile] = useState<Profile | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<Error | null>(null)

    useEffect(() => {
        if (userLoading) return

        if (!user) {
            setProfile(null)
            setLoading(false)
            return
        }

        async function loadProfile() {
            try {
                setLoading(true)
                const data = await userService.getProfile()
                setProfile(data)
            } catch (err) {
                console.error(err)
                setError(err instanceof Error ? err : new Error("Failed to load profile"))
            } finally {
                setLoading(false)
            }
        }

        loadProfile()
    }, [user, userLoading])

    return { profile, loading: loading || userLoading, error }
}
