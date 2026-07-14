import axios from 'axios'
import { message } from 'antd'

const instance = axios.create({
  baseURL: '/',
  timeout: 10000,
})

instance.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
)

instance.interceptors.response.use(
  (response) => {
    const res = response.data
    if (res.code && res.code !== 200) {
      message.error(res.message || '请求失败')
      return Promise.reject(new Error(res.message || 'Error'))
    }
    return res.data !== undefined ? res.data : res
  },
  (error) => {
    message.error(error.message || '网络异常')
    return Promise.reject(error)
  }
)

/** 带类型的请求封装：interceptor 已剥离外层 { code, message, data }，直接返回 data */
function request<T = any>(url: string, config?: Parameters<typeof instance.get>[1]): Promise<T> {
  return instance.get(url, config) as unknown as Promise<T>
}

request.get = <T = any>(url: string, config?: Parameters<typeof instance.get>[1]) =>
  instance.get(url, config) as unknown as Promise<T>

request.post = <T = any>(url: string, data?: any, config?: Parameters<typeof instance.post>[2]) =>
  instance.post(url, data, config) as unknown as Promise<T>

request.put = <T = any>(url: string, data?: any, config?: Parameters<typeof instance.put>[2]) =>
  instance.put(url, data, config) as unknown as Promise<T>

request.delete = <T = any>(url: string, config?: Parameters<typeof instance.delete>[1]) =>
  instance.delete(url, config) as unknown as Promise<T>

export default request
