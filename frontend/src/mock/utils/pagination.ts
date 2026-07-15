import Mock from 'mockjs'

const Random = Mock.Random

/** 生成分页数据 */
export function paginate<T>(generator: () => T, total = Random.integer(10, 100)) {
  return {
    total,
    rows: Array.from({ length: Math.min(total, 20) }, () => generator()),
  }
}
