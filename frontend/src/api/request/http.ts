import axios, { AxiosRequestConfig } from 'axios'
import { message } from 'antd'
import { useAuthStore } from '../../store/auth.store'
import { errorCodeMap } from './error-codes'

const instance = axios.create({
  baseURL: '/',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json;charset=utf-8' },
})

// 请求拦截器：Token 注入
instance.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => Promise.reject(error)
)

// 响应拦截器：错误码 + Token 自动刷新
let isRefreshing = false
type QueueItem = { resolve: (token: string) => void; reject: (err: unknown) => void }
let pendingQueue: QueueItem[] = []

async function refreshTokenAndRetry(originalConfig: AxiosRequestConfig): Promise<unknown> {
  if (!isRefreshing) {
    isRefreshing = true
    try {
      const newToken = await useAuthStore.getState().refreshToken?.()
      if (!newToken) throw new Error('refresh failed')
      pendingQueue.forEach(({ resolve }) => resolve(newToken))
      pendingQueue = []
      originalConfig.headers!.Authorization = `Bearer ${newToken}`
      return instance(originalConfig)
    } catch (err) {
      pendingQueue.forEach(({ reject }) => reject(err))
      pendingQueue = []
      useAuthStore.getState().logout()
      window.location.href = '/login'
      return Promise.reject(err)
    } finally { isRefreshing = false }
  }
  return new Promise<string>((resolve, reject) => {
    pendingQueue.push({ resolve, reject })
  }).then((newToken) => {
    originalConfig.headers!.Authorization = `Bearer ${newToken}`
    return instance(originalConfig)
  })
}

instance.interceptors.response.use(
  (response) => {
    const { code, data, message: msg } = response.data
    if (code === 200 || code === 0) return data ?? response.data
    if (code === 401) return refreshTokenAndRetry(response.config)
    const errorMsg = errorCodeMap[code as number] || msg || '未知错误'
    message.error(errorMsg)
    return Promise.reject(new Error(errorMsg))
  },
  (error) => {
    if (error.code === 'ECONNABORTED') message.error('请求超时，请重试')
    else if (!error.response) message.error('网络异常，请检查连接')
    return Promise.reject(error)
  }
)

// 请求重试工具
export async function withRetry<T>(
  fn: () => Promise<T>, retries = 2, delay = 1000
): Promise<T> {
  try { return await fn() }
  catch (err) {
    if (retries <= 0) throw err
    await new Promise((r) => setTimeout(r, delay))
    return withRetry(fn, retries - 1, delay * 2)
  }
}

// request 函数
function request<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
  return instance(url, config) as unknown as Promise<T>
}
request.get = <T = any>(url: string, config?: AxiosRequestConfig) =>
  instance.get(url, config) as unknown as Promise<T>
request.post = <T = any>(url: string, data?: any, config?: AxiosRequestConfig) =>
  instance.post(url, data, config) as unknown as Promise<T>
request.put = <T = any>(url: string, data?: any, config?: AxiosRequestConfig) =>
  instance.put(url, data, config) as unknown as Promise<T>
request.delete = <T = any>(url: string, config?: AxiosRequestConfig) =>
  instance.delete(url, config) as unknown as Promise<T>

export { instance as axiosInstance }
export default request