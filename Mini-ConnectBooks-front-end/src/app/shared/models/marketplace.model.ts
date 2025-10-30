export interface MarketplaceData {
  id: number;
  marketplaceName: string;
  totalSales: number;
  totalFees: number;
  netRevenue: number;
  syncDate: string;
}

export interface MarketplaceStats {
  marketplaceName: string;
  netRevenue: number;
  totalSales: number;
  totalFees: number;
  profitMargin: number;
  lastSync: Date;
}

export interface DashboardSummary {
  totalRevenue: number;
  totalSales: number;
  totalFees: number;
  totalMarketplaces: number;
  topPerformer: string;
}