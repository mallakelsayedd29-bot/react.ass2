import axios from 'axios'

const api = axios.create({
  baseURL: 'https://route-posts.routemisr.com',
})

// attach the token to every request if the user is logged in
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export function getErrorMessage(err) {
  const data = err.response?.data
  if (data?.errors) {
    return Array.isArray(data.errors) ? data.errors.join(', ') : String(data.errors)
  }
  return data?.message || err.message || 'Something went wrong'
}

export default api
