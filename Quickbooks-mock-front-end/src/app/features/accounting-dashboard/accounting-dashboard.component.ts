import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { Package, DashboardSummary } from '../../shared/models';
import { PackageService } from '../../shared/services';

@Component({
  selector: 'app-accounting-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    CardModule,
    TableModule,
    ButtonModule,
    DialogModule,
    ToastModule
  ],
  providers: [MessageService],
  templateUrl: './accounting-dashboard.component.html',
  styleUrls: ['./accounting-dashboard.component.scss']
})
export class AccountingDashboardComponent implements OnInit {
  packages: Package[] = [];
  summary: DashboardSummary = {
    totalRevenue: 0,
    totalSales: 0,
    totalFees: 0,
    totalImports: 0
  };
  loading = false;
  showImportDialog = false;

  constructor(
    private packageService: PackageService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    
    // Carrega os pacotes
    this.packageService.getPackages().subscribe({
      next: (packages) => {
        this.packages = packages;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading packages:', error);
        this.loading = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error loading data'
        });
      }
    });

    // Carrega o resumo
    this.packageService.getDashboardSummary().subscribe({
      next: (summary) => {
        this.summary = summary;
      },
      error: (error) => {
        console.error('Error loading summary:', error);
      }
    });
  }

  importData(): void {
    this.showImportDialog = true;
    
    this.packageService.importData().subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: 'Data imported successfully!'
        });
        this.loadData(); // Recarrega os dados
      },
      error: (error) => {
        console.error('Error importing data:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error importing data'
        });
      }
    });

    // Simula o fechamento do modal após 2 segundos
    setTimeout(() => {
      this.showImportDialog = false;
    }, 2000);
  }

  exportToExcel(): void {
    this.packageService.exportToExcel().subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: 'Data exported to Excel successfully!'
        });
      },
      error: (error) => {
        console.error('Error exporting data:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error exporting data'
        });
      }
    });
  }

  formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value);
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  }
}