import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

   async login() {
    const referrerUid = this.route.snapshot.queryParamMap.get('ref');
    const user = await this.authService.loginWithGoogle(
      referrerUid || undefined,
    );
    if (user) {
      this.router.navigate(['/home']);
    }
  }
}
