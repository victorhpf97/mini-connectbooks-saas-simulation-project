export interface Package {
  id: number;
  marketplaceName: string;
  totalSales: number;
  totalFees: number;
  netRevenue: number;
  importDate: string;
}

export interface DashboardSummary {
  totalRevenue: number;
  totalSales: number;
  totalFees: number;
  totalImports: number;
}