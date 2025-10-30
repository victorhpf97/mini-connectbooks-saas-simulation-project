import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Package, DashboardSummary } from '../models';

@Injectable({
  providedIn: 'root'
})
export class PackageService {
  private readonly apiUrl = 'http://localhost:5224/api/Packages';

  constructor(private http: HttpClient) {}

  getPackages(): Observable<Package[]> {
    return this.http.get<Package[]>(this.apiUrl);
  }

  getDashboardSummary(): Observable<DashboardSummary> {
    return this.getPackages().pipe(
      map(packages => {
        const summary: DashboardSummary = {
          totalRevenue: packages.reduce((sum, pkg) => sum + pkg.netRevenue, 0),
          totalSales: packages.reduce((sum, pkg) => sum + pkg.totalSales, 0),
          totalFees: packages.reduce((sum, pkg) => sum + pkg.totalFees, 0),
          totalImports: packages.length // Usando a quantidade de registros como total de imports
        };
        return summary;
      })
    );
  }

  importData(): Observable<any> {
    // Simula uma importação de dados - você pode ajustar para o endpoint correto
    return this.http.post(`${this.apiUrl}`, {});
  }

  exportToExcel(): Observable<any> {
    // Simula exportação para Excel - você pode ajustar para o endpoint correto
    return this.http.get(`${this.apiUrl}/export`, { responseType: 'blob' });
  }
}