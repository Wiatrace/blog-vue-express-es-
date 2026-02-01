import api from '../api/axios'
import { useRouter } from 'vue-router'

export function useAuth() {
  const router = useRouter()

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', {
      email,
      password
    })

    localStorage.setItem('token', data.accessToken)
    router.push('/')
  }

  const logout = async () => {
    await api.post('/auth/logout')
    localStorage.removeItem('token')
    router.push('/login')
  }

  return { login, logout }
}
