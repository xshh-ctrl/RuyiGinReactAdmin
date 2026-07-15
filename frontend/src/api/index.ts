import requestFn, { withRetry as wr, axiosInstance as ai } from './request/index'
export { errorCodeMap } from './request/error-codes'
export const request = requestFn
export const withRetry = wr
export const axiosInstance = ai
export default request