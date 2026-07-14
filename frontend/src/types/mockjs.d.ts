declare module 'mockjs' {
  const Mock: {
    Random: {
      integer(min: number, max: number): number
      string(): string
      date(format?: string): string
      datetime(format?: string): string
      cname(): string
      word(min?: number, max?: number): string
      [key: string]: any
    }
    mock(template: any): any
    setup(settings: any): void
  }
  export default Mock
}
