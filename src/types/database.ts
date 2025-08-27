export interface QueryResult {
  rowCount: number;
  rows: any[];
}

export interface IDatabase {
  query: (text: string, params: any[]) => Promise<QueryResult>;
  getClient: () => Promise<any>;
}