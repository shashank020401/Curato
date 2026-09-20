
import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL
})

//* Inject JWT from LOcalStorage into Every Request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('auth_token')

    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
})

//* Handle All Headers Globally
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('auth_token')
            localStorage.removeItem('auth_user')

            //* Only Redirect If Not Already On AUth Pages
            if (!window.location.pathname.includes('/login') && !window.location.pathname.includes('/register')) {
                window.location.href = '/login'
            }
        }
        return Promise.reject(error)
    }
)

export default api