import { ChangeDetectorRef, Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-menu',
  imports: [RouterLink],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
    user: any;

  constructor(private authService: AuthService, private cdr: ChangeDetectorRef, private router: Router) {}

  ngOnInit() {
     this.authService.user$.subscribe((res) => {
      this.user = res;
      this.cdr.detectChanges();
      console.log('Footer user:', this.user);
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
