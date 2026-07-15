/** Mock 响应包装 */
export function success<T = any>(data: T, message = 'success') {
  return { code: 200, message, data }
}

export function fail(code = 500, message = 'error') {
  return { code, message, data: null }
}
