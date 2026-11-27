import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-access-denied',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './access-denied.html',
  styleUrl: './access-denied.css'
})
export class AccessDeniedComponent implements OnInit {
  restrictedModule = '';
  roleLabel = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.restrictedModule = this.route.snapshot.queryParamMap.get('module') || 'this module';
    const user = this.authService.getCurrentUser();
    this.roleLabel = this.authService.getRoleDisplayName(user?.role);
  }

  goToAllowedPage(): void {
    const target = this.authService.getDefaultAuthorizedRoute();
    if (target === '/access-denied') {
      this.authService.logout();
      this.router.navigate(['/login']);
      return;
    }
    this.router.navigate([target]);
  }
}
