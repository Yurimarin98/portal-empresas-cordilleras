export interface GetAccountMovementsInput {
  accountNumber: string;
  fromDate: Date;
  toDate: Date;
  searchText?: string;
  cursor?: string;
  limit?: number;
}
