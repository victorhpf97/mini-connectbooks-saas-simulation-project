import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError, of } from 'rxjs';
import { MarketplaceData, MarketplaceStats, DashboardSummary } from '../models';

@Injectable({
  providedIn: 'root'
})
export class MarketplaceService {
  private readonly apiUrl = 'http://localhost:5078/api/Marketplace';
  private readonly quickBooksUrl = 'http://localhost:5078/api/QuickBooksIntegration/export';

  constructor(private http: HttpClient) {}

  /**
   * Fetches all marketplace data
   */
  getMarketplaceData(): Observable<MarketplaceData[]> {
    return this.http.get<MarketplaceData[]>(this.apiUrl);
  }

  /**
   * Processes raw data and returns formatted statistics
   */
  getMarketplaceStats(): Observable<MarketplaceStats[]> {
    return this.getMarketplaceData().pipe(
      map(data => this.transformToStats(data))
    );
  }

  /**
   * Calculates dashboard summary
   */
  getDashboardSummary(): Observable<DashboardSummary> {
    return this.getMarketplaceData().pipe(
      map(data => this.calculateSummary(data))
    );
  }

  /**
   * Transforms raw data into calculated statistics
   */
  private transformToStats(data: MarketplaceData[]): MarketplaceStats[] {
    return data.map(item => ({
      marketplaceName: item.marketplaceName,
      netRevenue: item.netRevenue,
      totalSales: item.totalSales,
      totalFees: item.totalFees,
      profitMargin: this.calculateProfitMargin(item.netRevenue, item.totalSales),
      lastSync: new Date(item.syncDate)
    }));
  }

  /**
   * Calculates profit margin
   */
  private calculateProfitMargin(netRevenue: number, totalSales: number): number {
    return totalSales > 0 ? (netRevenue / totalSales) * 100 : 0;
  }

  /**
   * Calculates general data summary
   */
  private calculateSummary(data: MarketplaceData[]): DashboardSummary {
    const totalRevenue = data.reduce((sum, item) => sum + item.netRevenue, 0);
    const totalSales = data.reduce((sum, item) => sum + item.totalSales, 0);
    const totalFees = data.reduce((sum, item) => sum + item.totalFees, 0);
    const topPerformer = data.reduce((prev, current) => 
      prev.netRevenue > current.netRevenue ? prev : current
    );

    return {
      totalRevenue,
      totalSales,
      totalFees,
      totalMarketplaces: data.length,
      topPerformer: topPerformer.marketplaceName
    };
  }

  /**
   * Exports data to QuickBooks
   */
  exportToQuickBooks(): Observable<any> {
    return this.http.post(this.quickBooksUrl, {});
  }
}