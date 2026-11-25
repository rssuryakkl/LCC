import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';

import { LccService } from '../../services/lcc.service';
import {
  DistributionService,
  DistributionRecord,
  DistributionStatus
} from '../../services/distribution.service';
import { ReportsService } from '../../services/reports.service';

interface DistributionProduct {
  id: any;
  productId: string;
  name: string;
  availableQty: number;
  location: string;
  date: string;
  switchedBy: string;
  createdAt: string;
}

@Component({
  selector: 'app-distribution',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './distribution.html',
  styleUrl: './distribution.css'
})
export class Distribution implements OnInit, OnDestroy {
  private distSub?: Subscription;
  private lccSub?: Subscription;

  showModal = false;
  submitting = false;
  formError = '';
  searchText = '';
  viewMode: 'box' | 'table' = 'table';

  // Form fields
  selectedProduct = '';
  transferredBy = '';
  volunteerName = '';
  volunteerContact = '';
  distributionLocation = '';
  distributionQuantity: number | null = null;
  distributionDate = this.getToday();
  remarks = '';

  products: DistributionProduct[] = [];
  loadingProducts = false;
  productError = '';
  distributions: DistributionRecord[] = [];

  readonly statusOptions: DistributionStatus[] = [
    'Assigned',
    'In Transit',
    'Delivered',
    'Cancelled'
  ];

  constructor(
    private lccService: LccService,
    private distributionService: DistributionService,
    private reportsService: ReportsService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadingProducts = true;
    this.lccSub = this.lccService.items$.subscribe(lccItems => {
      this.products = lccItems
        .filter(item => Number(item.quantity) > 0)
        .map(item => ({
          id: item.id,
          productId: item.productId,
          name: item.name,
          availableQty: Number(item.quantity) || 0,
          location: item.location || 'LCC',
          date: item.date || '',
          switchedBy: item.switchedBy || '',
          createdAt: item.createdAt || ''
        }));
      this.loadingProducts = false;
      this.cdr.detectChanges();
    });

    this.distSub = this.distributionService.records$.subscribe(records => {
      this.distributions = records;
      this.cdr.detectChanges();
    });

    this.lccService.fetchTransfers();
    this.distributionService.fetchDistributions();
  }

  ngOnDestroy(): void {
    this.distSub?.unsubscribe();
    this.lccSub?.unsubscribe();
  }

  openDistributionModal(): void {
    this.lccService.fetchTransfers();
    this.resetForm();
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.formError = '';
  }

  onProductSelect(): void {
    const prod = this.selectedProductDetails;
    if (prod && !this.distributionLocation) {
      this.distributionLocation = prod.location || 'LCC';
    }
  }

  resetForm(): void {
    const first = this.products.length > 0 ? this.products[0] : undefined;
    this.selectedProduct = first ? String(first.id) : '';
    this.transferredBy = '';
    this.volunteerName = '';
    this.volunteerContact = '';
    this.distributionLocation = first?.location || '';
    this.distributionQuantity = null;
    this.distributionDate = this.getToday();
    this.remarks = '';
    this.formError = '';
  }

  get selectedProductDetails(): DistributionProduct | undefined {
    return this.products.find(
      product => String(product.id) === String(this.selectedProduct)
    );
  }

  get availableQuantity(): number {
    return this.selectedProductDetails?.availableQty ?? 0;
  }

  get remainingAvailableQuantity(): number {
    const qty = Number(this.distributionQuantity) || 0;
    return Math.max(0, this.availableQuantity - qty);
  }

  get totalDistributions(): number {
    return this.distributions.length;
  }

  get lccToDistribution(): number {
    return this.distributions
      .filter(d => d.status !== 'Cancelled')
      .reduce((total, d) => total + (Number(d.quantity) || 0), 0);
  }

  get totalDelivered(): number {
    return this.distributions
      .filter(d => d.status === 'Delivered')
      .reduce((total, d) => total + (Number(d.quantity) || 0), 0);
  }

  get suppliedVolunteers(): {
    name: string;
    quantity: number;
    deliveries: number;
    fastestMs: number;
    fastestLabel: string;
  }[] {
    const map = new Map<
      string,
      { name: string; quantity: number; deliveries: number; fastestMs: number }
    >();

    for (const d of this.distributions) {
      if (d.status !== 'Delivered') continue;
      const rawName = (d.volunteerName || '').trim();
      if (!rawName) continue;

      const startMs = d.createdAt ? new Date(d.createdAt).getTime() : 0;
      const endRef = d.deliveredAt || d.updatedAt || d.createdAt;
      const endMs = endRef ? new Date(endRef).getTime() : startMs;
      const durationMs = startMs > 0 && endMs >= startMs ? endMs - startMs : 0;

      const key = rawName.toLowerCase();
      const existing = map.get(key) || {
        name: rawName,
        quantity: 0,
        deliveries: 0,
        fastestMs: durationMs
      };
      existing.quantity += Number(d.quantity) || 0;
      existing.deliveries += 1;
      if (durationMs < existing.fastestMs) {
        existing.fastestMs = durationMs;
      }
      map.set(key, existing);
    }

    return Array.from(map.values())
      .sort((a, b) => a.fastestMs - b.fastestMs || b.quantity - a.quantity)
      .map(v => ({
        ...v,
        fastestLabel: this.formatDuration(v.fastestMs)
      }));
  }

  private formatDuration(ms: number): string {
    const totalMinutes = Math.floor(ms / 60000);
    if (totalMinutes < 1) return '< 1m';
    if (totalMinutes < 60) return `${totalMinutes}m`;
    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    if (hours < 24) return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
    const days = Math.floor(hours / 24);
    const remHours = hours % 24;
    return remHours > 0 ? `${days}d ${remHours}h` : `${days}d`;
  }

  get filteredDistributions(): DistributionRecord[] {
    const search = this.searchText.toLowerCase().trim();
    if (!search) {
      return this.distributions;
    }

    return this.distributions.filter(d =>
      (d.id || '').toLowerCase().includes(search) ||
      (d.productId || '').toLowerCase().includes(search) ||
      (d.product || '').toLowerCase().includes(search) ||
      (d.transferredBy || '').toLowerCase().includes(search) ||
      (d.volunteerName || '').toLowerCase().includes(search) ||
      (d.volunteerContact || '').toLowerCase().includes(search) ||
      (d.receiver || '').toLowerCase().includes(search) ||
      (d.location || '').toLowerCase().includes(search) ||
      (d.date || '').toLowerCase().includes(search) ||
      (d.status || '').toLowerCase().includes(search) ||
      (d.remarks || '').toLowerCase().includes(search)
    );
  }

  createDistribution(): void {
    this.formError = '';
    const product = this.selectedProductDetails;

    if (!product) {
      this.formError = 'Please select a product from LCC inventory.';
      return;
    }

    const quantity = Number(this.distributionQuantity);
    if (!Number.isSafeInteger(quantity) || quantity < 1) {
      this.formError = 'Please enter a valid positive whole quantity.';
      return;
    }

    if (quantity > product.availableQty) {
      this.formError = `Only ${product.availableQty} PCS available in LCC.`;
      return;
    }

    const transferredBy = this.transferredBy.trim();
    const volunteerName = this.volunteerName.trim();
    const volunteerContact = this.volunteerContact.trim();
    const contactDigits = volunteerContact.replace(/[\s\-+()]/g, '');
    const location = this.distributionLocation.trim() || product.location || 'LCC';
    const remarks = this.remarks.trim();

    if (!this.distributionDate) {
      this.formError = 'Please select the distribution date.';
      return;
    }
    if (!transferredBy) {
      this.formError = 'Please enter who transferred the stock (Transferred By).';
      return;
    }
    if (!volunteerName) {
      this.formError = 'Please enter the volunteer name.';
      return;
    }
    if (!volunteerContact || !/^\d{10,15}$/.test(contactDigits)) {
      this.formError = 'Please enter a valid 10 to 15 digit volunteer contact number.';
      return;
    }

    this.submitting = true;
    this.distributionService
      .createDistribution({
        productId: product.productId,
        productName: product.name,
        quantity,
        transferredBy,
        volunteerName,
        volunteerContact,
        location,
        date: this.distributionDate,
        remarks
      })
      .subscribe({
        next: () => {
          this.submitting = false;
          this.lccService.fetchTransfers();
          this.distributionService.fetchDistributions();
          this.reportsService.fetchReportsFromBackend();
          this.closeModal();
          this.resetForm();
          this.cdr.detectChanges();
        },
        error: err => {
          this.submitting = false;
          this.formError =
            err.error?.message || 'Failed to save distribution in database.';
          this.cdr.detectChanges();
        }
      });
  }

  onStatusChange(record: DistributionRecord, status: DistributionStatus): void {
    this.distributionService.updateStatus(record.id, status).subscribe({
      error: err => {
        console.error('Failed to update distribution status:', err);
        this.distributionService.fetchDistributions();
      }
    });
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'In Transit':
        return 'in-transit';
      case 'Delivered':
        return 'delivered';
      case 'Cancelled':
        return 'cancelled';
      default:
        return 'assigned';
    }
  }

  getToday(): string {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
