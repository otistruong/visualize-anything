type Row = Record<string, unknown>

export interface Db {
  query(sql: string, values: unknown[]): Promise<Row[]>
  execute(sql: string, values: unknown[]): Promise<number>
  transaction<T>(work: (tx: Db) => Promise<T>): Promise<T>
}
