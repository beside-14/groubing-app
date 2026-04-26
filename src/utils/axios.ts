import axios, {AxiosError} from 'axios'
import {API_URL} from 'api/restful'
import {getToken} from 'utils/asyncStorage'

export const API = axios.create({
  baseURL: API_URL,
  withCredentials: true,
})

API.interceptors.request.use(
  async config => {
    const token = await getToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  error => Promise.reject(error),
)

export {axios, AxiosError}
