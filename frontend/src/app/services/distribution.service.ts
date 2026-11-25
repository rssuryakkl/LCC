import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

export type DistributionStatus = 'Assigned' | 'In Transit' | 'Delivered' | 'Cancelled';

export interface DistributionRecord {
  _id?: string;
  id: string;
  productId: string;
  product: string;
  productName?: string;
  quantity: number;
  transferredBy: string;
  volunteerName: string;
  volunteerContact: string;
  receiver: string;
  location: string;
  date: string;
  status: DistributionStatus;
  deliveredAt?: string | null;
  remarks?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateDistributionPayload {
  productId: string;
  productName?: string;
  quantity: number;
  transferredBy: string;
  volunteerName: string;
  volunteerContact: string;
  receiver?: string;
  location?: string;
  date: string;
  remarks?: string;
}

@Injectable({
  providedIn: 'root'
})
export class DistributionService {
  private recordsSubject = new BehaviorSubject<DistributionRecord[]>([]);
  records$: Observable<DistributionRecord[]> = this.recordsSubject.asObservable();

  private get baseUrl(): string {
    const host =
      typeof window !== 'undefined' && window.location.hostname
        ? window.location.hostname
        : 'localhost';
    return `http://${host}:5000/api/distributions`;
  }

  constructor(private http: HttpClient) {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem('lcc_distribution_records');
    }
    this.fetchDistributions();
  }

  private mapRecord(d: any): DistributionRecord {
    return {
      _id: d._id,
      id: d.distributionId || d._id || '',
      productId: d.productId || '',
      product: d.productName || d.product || '',
      productName: d.productName || d.product || '',
      quantity: Number(d.quantity) || 0,
      transferredBy: d.transferredBy || '',
      volunteerName: d.volunteerName || d.volunteer || '',
      volunteerContact: d.volunteerContact || '',
      receiver: d.receiver || '',
      location: d.location || 'LCC',
      date: d.date || '',
      status: (d.status as DistributionStatus) || 'Assigned',
      deliveredAt: d.deliveredAt || null,
      remarks: d.remarks || '',
      createdAt: d.createdAt || new Date().toISOString(),
      updatedAt: d.updatedAt || d.createdAt || new Date().toISOString()
    };
  }

  fetchDistributions(search?: string): void {
    const url = search
      ? `${this.baseUrl}?search=${encodeURIComponent(search)}`
      : this.baseUrl;

    this.http
      .get<{ success: boolean; count: number; distributions: any[] }>(url)
      .subscribe({
        next: res => {
          if (res?.success && Array.isArray(res.distributions)) {
            this.recordsSubject.next(res.distributions.map(d => this.mapRecord(d)));
          }
        },
        error: err => {
          console.error('Failed to fetch distributions from backend:', err);
        }
      });
  }

  getRecords(): DistributionRecord[] {
    return this.recordsSubject.value;
  }

  createDistribution(
    payload: CreateDistributionPayload
  ): Observable<{ success: boolean; message: string; distribution: any; remainingLccStock: number }> {
    return this.http
      .post<{ success: boolean; message: string; distribution: any; remainingLccStock: number }>(
        this.baseUrl,
        payload
      )
      .pipe(
        tap(res => {
          if (res?.success && res.distribution) {
            const mapped = this.mapRecord(res.distribution);
            this.recordsSubject.next([mapped, ...this.recordsSubject.value]);
          }
        })
      );
  }

  updateStatus(
    id: string,
    status: DistributionStatus
  ): Observable<{ success: boolean; message: string; distribution: any }> {
    return this.http
      .patch<{ success: boolean; message: string; distribution: any }>(
        `${this.baseUrl}/${encodeURIComponent(id)}`,
        { status }
      )
      .pipe(
        tap(res => {
          if (res?.success && res.distribution) {
            const mapped = this.mapRecord(res.distribution);
            const updated = this.recordsSubject.value.map(r =>
              r.id === mapped.id || r._id === mapped._id ? mapped : r
            );
            this.recordsSubject.next(updated);
          }
        })
      );
  }

  clearAll(): void {
    this.recordsSubject.next([]);
  }
}
