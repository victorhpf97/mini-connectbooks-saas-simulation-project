import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { BadgeModule } from 'primeng/badge';
import { MarketplaceStats } from '../../../shared/models';

@Component({
  selector: 'app-marketplace-card',
  standalone: true,
  imports: [CommonModule, CardModule, BadgeModule],
  template: `
    <p-card class="marketplace-card h-full">
      <div class="flex flex-column h-full">
        <!-- Header -->
        <div class="flex align-items-center justify-content-between mb-3">
          <h3 class="text-xl font-bold text-900 m-0">{{ marketplace.marketplaceName }}</h3>
          <p-badge 
            [value]="getProfitStatus()" 
            [severity]="getProfitSeverity()"
            class="text-xs">
          </p-badge>
        </div>

        <!-- Revenue Section -->
        <div class="mb-4">
          <div class="text-3xl font-bold text-green-500 mb-1">
            {{ marketplace.netRevenue | currency:'USD':'symbol':'1.0-0' }}
          </div>
          <div class="text-sm text-500">Net Revenue</div>
        </div>

        <!-- Stats Grid -->
        <div class="grid grid-nogutter gap-2 mb-3">
          <div class="col-6">
            <div class="text-center p-2 border-round bg-blue-100 text-blue-900">
              <div class="text-lg font-semibold">
                {{ marketplace.totalSales | currency:'USD':'symbol':'1.0-0' }}
              </div>
              <div class="text-xs">Sales</div>
            </div>
          </div>
          <div class="col-6">
            <div class="text-center p-2 border-round bg-orange-100 text-orange-900">
              <div class="text-lg font-semibold">
                {{ marketplace.totalFees | currency:'USD':'symbol':'1.0-0' }}
              </div>
              <div class="text-xs">Fees</div>
            </div>
          </div>
        </div>

        <!-- Profit Margin -->
        <div class="mt-auto">
          <div class="flex justify-content-between align-items-center p-2 border-round bg-gray-100">
            <span class="text-sm font-medium">Profit Margin</span>
            <span class="font-bold" [ngClass]="getProfitMarginClass()">
              {{ marketplace.profitMargin | number:'1.1-1' }}%
            </span>
          </div>
        </div>

        <!-- Last Sync -->
        <div class="text-xs text-400 mt-2 text-center">
          Last sync: {{ marketplace.lastSync | date:'MM/dd/yyyy HH:mm' }}
        </div>
      </div>
    </p-card>
  `,
  
})
export class MarketplaceCardComponent {
  @Input() marketplace!: MarketplaceStats;

  getProfitStatus(): string {
    if (this.marketplace.profitMargin >= 80) return 'Excellent';
    if (this.marketplace.profitMargin >= 60) return 'Good';
    if (this.marketplace.profitMargin >= 40) return 'Fair';
    return 'Low';
  }

  getProfitSeverity(): "success" | "info" | "warn" | "danger" {
    if (this.marketplace.profitMargin >= 80) return 'success';
    if (this.marketplace.profitMargin >= 60) return 'info';
    if (this.marketplace.profitMargin >= 40) return 'warn';
    return 'danger';
  }

  getProfitMarginClass(): string {
    if (this.marketplace.profitMargin >= 80) return 'text-green-600';
    if (this.marketplace.profitMargin >= 60) return 'text-blue-600';
    if (this.marketplace.profitMargin >= 40) return 'text-orange-600';
    return 'text-red-600';
  }
}