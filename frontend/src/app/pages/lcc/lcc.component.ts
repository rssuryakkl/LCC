import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription, finalize } from 'rxjs';
import { LccService, LccTransferItem } from '../../services/lcc.service';
import { ReportsService } from '../../services/reports.service';
import { DistributionService } from '../../services/distribution.service';

export interface AppModalDialog {
  show: boolean;
  type: 'success' | 'warning' | 'error' | 'confirm';
  title: string;
  message: string;
  details?: { label: string; value: string | number }[];
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
}

@Component({
  selector: 'app-lcc',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lcc.component.html',
  styleUrls: ['./lcc.component.css']
})
export class LccComponent implements OnInit, OnDestroy {
  items: LccTransferItem[] = [];
  searchText = '';
  viewMode: 'box' | 'table' = 'box';
  private subscription?: Subscription;

  modalDialog: AppModalDialog = {
    show: false,
    type: 'success',
    title: '',
    message: ''
  };

  constructor(
    private lccService: LccService,
    private reportsService: ReportsService,
    private distributionService: DistributionService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.lccService.fetchTransfers();
    this.subscription = this.lccService.items$.subscribe(items => {
      this.items = items;
      this.cdr.markForCheck();
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  get totalItems(): number {
    return this.items.length;
  }

  get totalPieces(): number {
    return this.items.reduce(
      (total, item) => total + (Number(item.quantity) || 0),
      0
    );
  }

  get filteredItems(): LccTransferItem[] {
    const search = this.searchText.trim().toLowerCase();
    if (!search) {
      return this.items;
    }

    return this.items.filter(item =>
      (item.productId && item.productId.toLowerCase().includes(search)) ||
      (item.name && item.name.toLowerCase().includes(search)) ||
      (item.switchedBy && item.switchedBy.toLowerCase().includes(search)) ||
      (item.location && item.location.toLowerCase().includes(search)) ||
      (item.date && item.date.toLowerCase().includes(search))
    );
  }

  showWarning(title: string, message: string): void {
    this.modalDialog = {
      show: true,
      type: 'warning',
      title,
      message,
      confirmText: 'OK',
      onConfirm: () => {
        this.modalDialog.show = false;
      }
    };
  }

  showSuccess(
    title: string,
    message: string,
    details?: { label: string; value: string | number }[]
  ): void {
    this.modalDialog = {
      show: true,
      type: 'success',
      title,
      message,
      details,
      confirmText: 'OK',
      onConfirm: () => {
        this.modalDialog.show = false;
      }
    };
  }

  // ==================== EDIT LCC ITEM ====================
  showEditModal = false;
  selectedEditItem: LccTransferItem | null = null;
  editForm = {
    quantity: 1,
    switchedBy: '',
    date: '',
    location: ''
  };

  openEditModal(item: LccTransferItem): void {
    this.selectedEditItem = item;
    this.editForm = {
      quantity: item.quantity,
      switchedBy: item.switchedBy || '',
      date: item.date || '',
      location: item.location || ''
    };
    this.showEditModal = true;
  }

  closeEditModal(): void {
    this.showEditModal = false;
    this.selectedEditItem = null;
  }

  confirmSaveEdit(): void {
    if (!this.selectedEditItem) {
      return;
    }

    const qty = Number(this.editForm.quantity);
    const switchedBy = this.editForm.switchedBy.trim();

    if (!Number.isSafeInteger(qty) || qty < 1) {
      this.showWarning('Invalid Quantity', 'Please enter a valid positive quantity.');
      return;
    }

    if (!switchedBy) {
      this.showWarning('Switched By Required', 'Please enter who updated/switched this stock.');
      return;
    }

    const prevQty = this.selectedEditItem.quantity;
    const updatedItem: LccTransferItem = {
      ...this.selectedEditItem,
      quantity: qty,
      switchedBy: switchedBy,
      date: this.editForm.date || this.selectedEditItem.date,
      location: this.editForm.location || this.selectedEditItem.location,
      createdAt: new Date().toISOString()
    };

    this.lccService.updateItem(updatedItem);

    // Record in Reports
    this.reportsService.recordEntry({
      productId: updatedItem.productId || '',
      productName: updatedItem.name,
      eventType: 'STOCK_TRANSFERRED',
      eventTitle: 'LCC Stock Updated',
      quantityChange: qty - prevQty,
      previousStock: prevQty,
      newStock: qty,
      location: updatedItem.location,
      updatedBy: switchedBy,
      remarks: `LCC record updated by ${switchedBy}`,
      date: updatedItem.date
    });

    const label = `${updatedItem.productId} (${updatedItem.name})`;
    this.closeEditModal();
    this.showSuccess('LCC Record Updated', `${label} details have been updated successfully.`, [
      { label: 'Product', value: label },
      { label: 'LCC Stock', value: `${qty} PCS` },
      { label: 'Switched By', value: switchedBy }
    ]);
  }

  showConfirm(
    title: string,
    message: string,
    onConfirm: () => void,
    confirmText = 'Confirm',
    type: 'warning' | 'error' = 'warning'
  ): void {
    this.modalDialog = {
      show: true,
      type,
      title,
      message,
      confirmText,
      cancelText: 'Cancel',
      onConfirm: () => {
        this.modalDialog.show = false;
        onConfirm();
      },
      onCancel: () => {
        this.modalDialog.show = false;
      }
    };
  }

  deleteTransfer(id: any): void {
    const target = String(id).trim().toLowerCase();
    const item = this.items.find(i => String(i.id).trim().toLowerCase() === target || (i.productId && String(i.productId).trim().toLowerCase() === target));
    const label = item ? `${item.productId ? item.productId + ' (' + item.name + ')' : item.name}` : 'this transfer record';

    this.showConfirm(
      'Remove LCC Record?',
      `Are you sure you want to remove ${label} from LCC?`,
      () => {
        if (item) {
          this.reportsService.recordEntry({
            productId: item.productId || '',
            productName: item.name,
            eventType: 'LCC_TRANSFER_DELETED',
            eventTitle: 'LCC Transfer Removed',
            quantityChange: item.quantity,
            previousStock: 0,
            newStock: item.quantity,
            location: item.location || 'LCC',
            updatedBy: item.switchedBy || 'Admin',
            remarks: 'Record deleted from LCC'
          });
        }
        this.lccService.deleteTransfer(id);
        this.showSuccess('Record Removed', `${label} was removed from LCC inventory.`);
      },
      'Remove Record',
      'error'
    );
  }
  // ==================== TRANSFER TO DISTRIBUTION ====================
  showDistributionTransferModal = false;
  distSubmitting = false;
  distFormError = '';
  distTransferForm = {
    selectedItemId: '' as string | number,
    date: this.getTodayDate(),
    transferredBy: '',
    volunteerName: '',
    volunteerContact: '',
    location: '',
    quantity: null as number | null,
    remarks: ''
  };

  get availableLccItems(): LccTransferItem[] {
    return this.items.filter(item => (Number(item.quantity) || 0) > 0);
  }

  get selectedDistTransferProduct(): LccTransferItem | undefined {
    if (!this.distTransferForm.selectedItemId) {
      return undefined;
    }
    return this.items.find(item => String(item.id) === String(this.distTransferForm.selectedItemId));
  }

  get remainingDistTransferStock(): number {
    const product = this.selectedDistTransferProduct;
    if (!product) return 0;
    const qty = Number(this.distTransferForm.quantity) || 0;
    const remaining = product.quantity - qty;
    return remaining >= 0 ? remaining : 0;
  }

  getTodayDate(): string {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }

  onDistProductSelect(): void {
    const prod = this.selectedDistTransferProduct;
    if (prod) {
      this.distTransferForm.location = prod.location || 'LCC';
    }
  }

  openDistributionTransferModal(): void {
    const available = this.availableLccItems;
    const first = available.length > 0 ? available[0] : undefined;
    this.distFormError = '';
    this.distTransferForm = {
      selectedItemId: first ? first.id : '',
      date: this.getTodayDate(),
      transferredBy: '',
      volunteerName: '',
      volunteerContact: '',
      location: first?.location || '',
      quantity: null,
      remarks: ''
    };
    this.showDistributionTransferModal = true;
  }

  closeDistributionTransferModal(): void {
    this.showDistributionTransferModal = false;
    this.distFormError = '';
  }

  confirmDistributionTransfer(): void {
    this.distFormError = '';
    const product = this.selectedDistTransferProduct;
    const quantity = Number(this.distTransferForm.quantity);
    const transferredBy = this.distTransferForm.transferredBy.trim();
    const volunteerName = this.distTransferForm.volunteerName.trim();
    const volunteerContact = this.distTransferForm.volunteerContact.trim();
    const contactDigits = volunteerContact.replace(/[\s\-+()]/g, '');
    const location = this.distTransferForm.location.trim() || product?.location || 'LCC';
    const transferDate = this.distTransferForm.date;
    const remarks = this.distTransferForm.remarks.trim();

    if (!product) {
      this.distFormError = 'Please select a product from LCC inventory to transfer.';
      return;
    }

    if (!transferDate) {
      this.distFormError = 'Please select the distribution date.';
      return;
    }

    if (!Number.isSafeInteger(quantity) || quantity < 1) {
      this.distFormError = 'Please enter a valid positive whole quantity.';
      return;
    }

    if (quantity > product.quantity) {
      this.distFormError = `Only ${product.quantity} PCS available in LCC.`;
      return;
    }

    if (!transferredBy) {
      this.distFormError = 'Please enter who transferred the stock (Transferred By).';
      return;
    }

    if (!volunteerName) {
      this.distFormError = 'Please enter the volunteer name.';
      return;
    }

    if (!volunteerContact || !/^\d{10,15}$/.test(contactDigits)) {
      this.distFormError = 'Please enter a valid 10 to 15 digit volunteer contact number.';
      return;
    }

    this.distSubmitting = true;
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
        date: transferDate,
        remarks
      })
      .pipe(
        finalize(() => {
          this.distSubmitting = false;
          this.cdr.markForCheck();
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: res => {
          this.lccService.fetchTransfers();
          this.reportsService.fetchReportsFromBackend();
          this.closeDistributionTransferModal();

          const remainingQty = res.remainingLccStock ?? Math.max(0, product.quantity - quantity);
          this.showSuccess(
            'Transferred to Distribution Successfully!',
            'Product stock has been transferred from LCC to Distribution in database.',
            [
              { label: 'Product', value: `${product.productId ? product.productId + ' (' + product.name + ')' : product.name}` },
              { label: 'Quantity Transferred', value: `${quantity} PCS` },
              { label: 'Remaining LCC Stock', value: `${remainingQty} PCS` },
              { label: 'Transferred By', value: transferredBy },
              { label: 'Volunteer', value: `${volunteerName} (${volunteerContact})` }
            ]
          );
        },
        error: err => {
          this.distFormError = err.error?.message || 'Failed to transfer stock to Distribution.';
        }
      });
  }

  goBackToProducts(): void {
    this.router.navigate(['/products']);
  }

  trackByTransferId(index: number, item: LccTransferItem): any {
    return item.id || item.productId || index;
  }
}