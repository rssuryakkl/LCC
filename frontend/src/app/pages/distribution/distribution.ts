import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Subscription, finalize } from 'rxjs';

import { LccService } from '../../services/lcc.service';
import {
  DistributionService,
  DistributionRecord,
  DistributionStatus,
  DistributionProofImage,
  ProofVerificationStatus
} from '../../services/distribution.service';
import { ReportsService } from '../../services/reports.service';
import { AuthService } from '../../services/auth.service';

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
  statusError = '';
  searchText = '';
  viewMode: 'box' | 'table' = 'table';

  // Proof upload / gallery modal
  showProofModal = false;
  selectedProofDistribution: DistributionRecord | null = null;
  pendingProofImages: { dataUrl: string; name: string }[] = [];
  proofCaption = '';
  proofUploading = false;
  proofError = '';
  previewImageUrl: string | null = null;
  verifierName = '';
  verificationRemarks = '';
  verifyingProof = false;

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
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) { }

  get canCreateDistribution(): boolean {
    return this.authService.hasModuleAccess('distribution', 'create');
  }

  get canEditDistribution(): boolean {
    return this.authService.hasModuleAccess('distribution', 'edit');
  }

  get canChangeStatus(): boolean {
    return this.authService.hasModuleAccess('distribution', 'edit');
  }

  get canVerifyProof(): boolean {
    return this.authService.hasModuleAccess('distribution', 'edit');
  }

  get canRemoveSavedProof(): boolean {
    return this.authService.hasModuleAccess('distribution', 'edit');
  }

  get canUploadProof(): boolean {
    return (
      this.authService.hasModuleAccess('distribution', 'view') ||
      this.authService.hasModuleAccess('distribution', 'edit')
    );
  }

  get canDeleteDistribution(): boolean {
    return (
      this.authService.isAdmin() &&
      this.authService.hasModuleAccess('distribution', 'delete')
    );
  }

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
      this.cdr.markForCheck();
    });

    this.distSub = this.distributionService.records$.subscribe(records => {
      this.distributions = records;
      if (this.selectedProofDistribution) {
        const fresh = records.find(r => r.id === this.selectedProofDistribution!.id);
        if (fresh) {
          this.selectedProofDistribution = fresh;
        }
      }
      this.cdr.markForCheck();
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
    if (prod) {
      this.distributionLocation = prod.location || 'LCC';
    }
  }

  resetForm(): void {
    const first = this.products.length > 0 ? this.products[0] : undefined;
    this.selectedProduct = first ? String(first.id) : '';
    this.transferredBy = this.authService.getProfileDisplayName();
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

  private isCompletedDistribution(d: DistributionRecord): boolean {
    if (d.status === 'Cancelled') return false;
    return d.status === 'Delivered' || d.proofVerification?.status === 'Verified';
  }

  get totalDelivered(): number {
    return this.distributions
      .filter(d => this.isCompletedDistribution(d))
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
      if (!this.isCompletedDistribution(d)) continue;
      const rawName = (d.volunteerName || '').trim();
      if (!rawName) continue;

      const startMs = d.createdAt ? new Date(d.createdAt).getTime() : 0;
      const endRef = d.deliveredAt || d.proofVerification?.verifiedAt || d.updatedAt || d.createdAt;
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

  get topSuppliedVolunteers() {
    return this.suppliedVolunteers.slice(0, 2);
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
    this.cdr.markForCheck();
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
      .pipe(
        finalize(() => {
          this.submitting = false;
          this.cdr.markForCheck();
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: () => {
          this.lccService.fetchTransfers();
          this.distributionService.fetchDistributions();
          this.reportsService.fetchReportsFromBackend();
          this.closeModal();
          this.resetForm();
        },
        error: err => {
          this.formError =
            err.error?.message || 'Failed to save distribution in database.';
        }
      });
  }

  onStatusChange(record: DistributionRecord, status: DistributionStatus): void {
    this.statusError = '';
    if (!this.canChangeStatus) {
      this.statusError = 'You do not have Edit permission to change distribution status.';
      this.distributionService.fetchDistributions();
      return;
    }
    if (status === 'Delivered' && record.proofVerification?.status !== 'Verified') {
      const prevStatus = record.status;
      record.status = 'Delivered';
      setTimeout(() => {
        record.status = prevStatus;
        this.cdr.markForCheck();
        this.cdr.detectChanges();
      });
      this.openProofModal(record);
      this.proofError =
        (record.proofImages?.length || 0) === 0
          ? 'Please upload proof photo(s) and verify before marking Delivered.'
          : 'Please verify the uploaded proof photo(s) to mark Delivered.';
      this.cdr.markForCheck();
      this.cdr.detectChanges();
      return;
    }

    const prevStatus = record.status;
    this.distributionService.updateStatus(record.id, status).subscribe({
      next: () => {
        if (status === 'Cancelled' || prevStatus === 'Cancelled') {
          this.lccService.fetchTransfers();
        }
        this.reportsService.fetchReportsFromBackend();
        this.cdr.markForCheck();
        this.cdr.detectChanges();
      },
      error: err => {
        console.error('Failed to update distribution status:', err);
        this.statusError =
          err.error?.message || 'Failed to update distribution status.';
        this.distributionService.fetchDistributions();
        this.cdr.markForCheck();
        this.cdr.detectChanges();
      }
    });
  }

  // ==================== PROOF IMAGES MODAL ====================

  get proofMaxCount(): number {
    return Math.max(1, Number(this.selectedProofDistribution?.quantity) || 1);
  }

  get proofSavedCount(): number {
    return this.selectedProofDistribution?.proofImages?.length || 0;
  }

  get proofRemainingSlots(): number {
    return Math.max(0, this.proofMaxCount - this.proofSavedCount - this.pendingProofImages.length);
  }

  openProofModal(record: DistributionRecord): void {
    const profileName = this.authService.getProfileDisplayName();
    this.selectedProofDistribution = record;
    this.pendingProofImages = [];
    this.proofCaption = '';
    this.proofError = '';
    this.previewImageUrl = null;
    this.verifierName =
      record.proofVerification?.verifiedBy || profileName || record.transferredBy || '';
    this.verificationRemarks = record.proofVerification?.remarks || '';
    this.showProofModal = true;
  }

  closeProofModal(): void {
    this.showProofModal = false;
    this.selectedProofDistribution = null;
    this.pendingProofImages = [];
    this.proofCaption = '';
    this.proofError = '';
    this.previewImageUrl = null;
    this.verifierName = '';
    this.verificationRemarks = '';
  }

  onProofFilesSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    this.proofError = '';
    const allowedLeft = this.proofRemainingSlots;
    if (allowedLeft <= 0) {
      this.proofError = `Maximum ${this.proofMaxCount} proof photo(s) allowed for ${this.proofMaxCount} PCS.`;
      input.value = '';
      return;
    }

    const allFiles = Array.from(input.files);
    if (allFiles.length > allowedLeft) {
      this.proofError = `Only ${allowedLeft} more proof photo(s) allowed (maximum ${this.proofMaxCount} for ${this.proofMaxCount} PCS). Extra file(s) were skipped.`;
    }
    const files = allFiles.slice(0, allowedLeft);

    for (const file of files) {
      if (!file.type.startsWith('image/')) {
        this.proofError = 'Only image files (JPG, PNG, WEBP) are allowed.';
        continue;
      }
      this.compressImageFile(file).then(dataUrl => {
        if (this.proofRemainingSlots > 0) {
          this.pendingProofImages.push({ dataUrl, name: file.name });
          this.cdr.markForCheck();
          this.cdr.detectChanges();
        }
      });
    }

    input.value = '';
  }

  private compressImageFile(file: File): Promise<string> {
    return new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = String(reader.result || '');
        const img = new Image();
        img.onload = () => {
          const maxDim = 1280;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width >= height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(result);
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.8));
        };
        img.onerror = () => resolve(result);
        img.src = result;
      };
      reader.readAsDataURL(file);
    });
  }

  removePendingProof(index: number): void {
    this.pendingProofImages.splice(index, 1);
  }

  submitProofImages(): void {
    if (!this.selectedProofDistribution) return;
    if (this.pendingProofImages.length === 0) {
      this.proofError = 'Please select at least one proof photo first.';
      return;
    }
    if (this.proofSavedCount + this.pendingProofImages.length > this.proofMaxCount) {
      this.proofError = `Maximum ${this.proofMaxCount} proof photo(s) allowed for ${this.proofMaxCount} PCS.`;
      return;
    }

    const caption = this.proofCaption.trim();
    const payload = this.pendingProofImages.map(img => ({
      dataUrl: img.dataUrl,
      caption
    }));

    this.proofUploading = true;
    this.proofError = '';
    this.cdr.markForCheck();
    this.distributionService
      .uploadProof(
        this.selectedProofDistribution.id,
        payload,
        this.authService.getProfileDisplayName() || this.selectedProofDistribution.volunteerName
      )
      .pipe(
        finalize(() => {
          this.proofUploading = false;
          this.cdr.markForCheck();
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: res => {
          if (res?.distribution && this.selectedProofDistribution) {
            const updated = this.distributions.find(
              d => d.id === this.selectedProofDistribution?.id
            );
            if (updated) {
              this.selectedProofDistribution = updated;
            }
          }
          this.pendingProofImages = [];
          this.proofCaption = '';
          this.reportsService.fetchReportsFromBackend();
        },
        error: err => {
          this.proofError = err.error?.message || 'Failed to upload proof image(s).';
        }
      });
  }

  deleteSavedProof(proof: DistributionProofImage): void {
    if (!this.selectedProofDistribution || !proof._id) return;
    this.proofError = '';
    this.distributionService
      .removeProof(this.selectedProofDistribution.id, proof._id)
      .pipe(
        finalize(() => {
          this.cdr.markForCheck();
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: () => {
          const updated = this.distributions.find(
            d => d.id === this.selectedProofDistribution?.id
          );
          if (updated) {
            this.selectedProofDistribution = updated;
          }
          this.reportsService.fetchReportsFromBackend();
        },
        error: err => {
          this.proofError = err.error?.message || 'Failed to remove proof image.';
        }
      });
  }

  confirmDeleteTarget: DistributionRecord | null = null;
  deleteReason = '';
  deletingDistribution = false;
  deleteDistributionError = '';

  requestDeleteDistribution(record: DistributionRecord): void {
    this.confirmDeleteTarget = record;
    this.deleteReason = '';
    this.deleteDistributionError = '';
  }

  cancelDeleteDistribution(): void {
    if (this.deletingDistribution) return;
    this.confirmDeleteTarget = null;
    this.deleteReason = '';
    this.deleteDistributionError = '';
  }

  confirmDeleteDistribution(): void {
    if (!this.confirmDeleteTarget || this.deletingDistribution) return;
    const reason = this.deleteReason.trim();
    if (!reason) {
      this.deleteDistributionError = 'Please enter a reason before deleting.';
      return;
    }

    const target = this.confirmDeleteTarget;
    this.deletingDistribution = true;
    this.deleteDistributionError = '';
    this.cdr.markForCheck();

    this.distributionService
      .deleteDistribution(target.id || target._id || '', reason)
      .pipe(
        finalize(() => {
          this.deletingDistribution = false;
          this.cdr.markForCheck();
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: () => {
          this.confirmDeleteTarget = null;
          this.deleteReason = '';
          this.reportsService.fetchReportsFromBackend();
        },
        error: err => {
          this.deleteDistributionError =
            err.error?.message || 'Failed to delete distribution record.';
        }
      });
  }

  openImagePreview(url: string): void {
    this.previewImageUrl = url;
  }

  closeImagePreview(): void {
    this.previewImageUrl = null;
  }

  verifySelectedProof(status: ProofVerificationStatus): void {
    if (!this.selectedProofDistribution) return;
    const verifier = (this.verifierName || this.selectedProofDistribution.transferredBy || '').trim();
    if ((status === 'Verified' || status === 'Rejected') && !verifier) {
      this.proofError = 'Please enter the verifier name (Transferred By).';
      return;
    }

    this.verifyingProof = true;
    this.proofError = '';
    this.cdr.markForCheck();
    this.distributionService
      .verifyProof(
        this.selectedProofDistribution.id,
        status,
        verifier,
        this.verificationRemarks.trim()
      )
      .pipe(
        finalize(() => {
          this.verifyingProof = false;
          this.cdr.markForCheck();
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: () => {
          const updated = this.distributions.find(
            d => d.id === this.selectedProofDistribution?.id
          );
          if (updated) {
            this.selectedProofDistribution = updated;
          }
          this.reportsService.fetchReportsFromBackend();
        },
        error: err => {
          this.proofError = err.error?.message || 'Failed to update proof verification.';
        }
      });
  }

  getVerificationBadgeClass(status?: string): string {
    switch (status) {
      case 'Verified':
        return 'verified';
      case 'Rejected':
        return 'rejected';
      default:
        return 'pending';
    }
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
