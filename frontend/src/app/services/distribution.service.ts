import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

export type DistributionStatus = 'Assigned' | 'In Transit' | 'Delivered' | 'Cancelled';
export type ProofVerificationStatus = 'Pending' | 'Verified' | 'Rejected';

export interface DistributionProofVerification {
  status: ProofVerificationStatus;
  verifiedBy: string;
  remarks?: string;
  verifiedAt?: string | null;
}

export interface DistributionProofImage {
  _id?: string;
  dataUrl: string;
  caption?: string;
  uploadedBy?: string;
  uploadedAt?: string;
}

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
  proofImages: DistributionProofImage[];
  proofVerification: DistributionProofVerification;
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
      proofImages: Array.isArray(d.proofImages) ? d.proofImages : [],
      proofVerification: {
        status: (d.proofVerification?.status as ProofVerificationStatus) || 'Pending',
        verifiedBy: d.proofVerification?.verifiedBy || '',
        remarks: d.proofVerification?.remarks || '',
        verifiedAt: d.proofVerification?.verifiedAt || null
      },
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

  uploadProof(
    id: string,
    images: { dataUrl: string; caption?: string }[],
    uploadedBy?: string
  ): Observable<{ success: boolean; message: string; distribution: any }> {
    return this.http
      .post<{ success: boolean; message: string; distribution: any }>(
        `${this.baseUrl}/${encodeURIComponent(id)}/proof`,
        { images, uploadedBy }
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

  removeProof(
    id: string,
    proofId: string
  ): Observable<{ success: boolean; message: string; distribution: any }> {
    return this.http
      .delete<{ success: boolean; message: string; distribution: any }>(
        `${this.baseUrl}/${encodeURIComponent(id)}/proof/${encodeURIComponent(proofId)}`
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

  verifyProof(
    id: string,
    status: ProofVerificationStatus,
    verifiedBy: string,
    remarks = ''
  ): Observable<{ success: boolean; message: string; distribution: any }> {
    return this.http
      .patch<{ success: boolean; message: string; distribution: any }>(
        `${this.baseUrl}/${encodeURIComponent(id)}/verify-proof`,
        { status, verifiedBy, remarks }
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

  deleteDistribution(id: string, reason: string): Observable<{ success: boolean; message: string }> {
    return this.http
      .delete<{ success: boolean; message: string }>(
        `${this.baseUrl}/${encodeURIComponent(id)}`,
        { body: { reason } }
      )
      .pipe(
        tap(res => {
          if (res?.success) {
            const target = String(id).trim().toLowerCase();
            const updated = this.recordsSubject.value.filter(
              r =>
                String(r.id).trim().toLowerCase() !== target &&
                String(r._id || '').trim().toLowerCase() !== target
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
