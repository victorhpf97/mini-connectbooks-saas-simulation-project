import { Component, signal, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ChartModule } from 'primeng/chart';
import { TableModule } from 'primeng/table';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { ToastModule } from 'primeng/toast';
import { DialogModule } from 'primeng/dialog';
import { MessageService } from 'primeng/api';
import { MarketplaceCardComponent } from './components/marketplace-card.component';
import { MarketplaceService } from '../../shared/services';
import { MarketplaceStats, DashboardSummary } from '../../shared/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule, 
    ButtonModule, 
    CardModule, 
    ChartModule, 
    TableModule, 
    ProgressSpinnerModule,
    ToastModule,
    DialogModule,
    MarketplaceCardComponent
  ],
  providers: [MessageService],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  private marketplaceService = inject(MarketplaceService);
  private messageService = inject(MessageService);
  
  protected readonly title = signal('Dashboard - Mini Connect Books');
  protected readonly isLoading = signal(false);
  protected readonly isExporting = signal(false);
  protected readonly showSuccessDialog = signal(false);
  protected readonly marketplaceStats = signal<MarketplaceStats[]>([]);
  protected readonly dashboardSummary = signal<DashboardSummary | null>(null);

  ngOnInit(): void {
    this.loadData();
  }

  private loadData(): void {
    this.isLoading.set(true);
    
    // Load marketplace statistics
    this.marketplaceService.getMarketplaceStats().subscribe({
      next: (stats) => {
        this.marketplaceStats.set(stats);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error loading marketplace stats:', error);
        this.isLoading.set(false);
      }
    });

    // Load dashboard summary
    this.marketplaceService.getDashboardSummary().subscribe({
      next: (summary) => {
        this.dashboardSummary.set(summary);
        this.updateChartData(summary);
      },
      error: (error) => {
        console.error('Error loading summary:', error);
      }
    });
  }

  private updateChartData(summary: DashboardSummary): void {
    const stats = this.marketplaceStats();
    if (stats.length > 0) {
      this.chartData.set({
        labels: stats.map(s => s.marketplaceName),
        datasets: [
          {
            label: 'Net Revenue',
            data: stats.map(s => s.netRevenue),
            backgroundColor: [
              'rgba(59, 130, 246, 0.2)',
              'rgba(16, 185, 129, 0.2)',
              'rgba(245, 158, 11, 0.2)',
              'rgba(239, 68, 68, 0.2)'
            ],
            borderColor: [
              'rgba(59, 130, 246, 1)',
              'rgba(16, 185, 129, 1)',
              'rgba(245, 158, 11, 1)',
              'rgba(239, 68, 68, 1)'
            ],
            borderWidth: 2
          }
        ]
      });
    }
  }

  refreshData(): void {
    this.loadData();
  }

  exportToQuickBooks(): void {
    this.isExporting.set(true);
    
    this.marketplaceService.exportToQuickBooks().subscribe({
      next: (response: any) => {
        this.isExporting.set(false);
        this.showSuccessDialog.set(true);
        console.log('Export successful:', response);
      },
      error: (error: any) => {
        this.isExporting.set(false);
        this.messageService.add({
          severity: 'error',
          summary: 'Export Failed',
          detail: 'Failed to export data to QuickBooks. Please try again.'
        });
        console.error('Export failed:', error);
      }
    });
  }

  closeSuccessDialog(): void {
    this.showSuccessDialog.set(false);
  }

  protected readonly chartData = signal<any>({
    labels: [],
    datasets: []
  });

  protected readonly chartOptions = signal({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Revenue by Marketplace'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0,0,0,0.1)'
        }
      },
      x: {
        grid: {
          color: 'rgba(0,0,0,0.1)'
        }
      }
    }
  });
}