import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/auth-store'

export function useAuth(requireAuth = true) {
  const router = useRouter()
  const { isAuthenticated, user } = useAuthStore()

  useEffect(() => {
    if (requireAuth && !isAuthenticated) {
      router.push('/login')
    } else if (!requireAuth && isAuthenticated) {
      router.push('/dashboard')
    }
  }, [isAuthenticated, requireAuth, router])

  return {
    isAuthenticated,
    user,
    isLoading: false, // You can add loading state if needed
  }
}
