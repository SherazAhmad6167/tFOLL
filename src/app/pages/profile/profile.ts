import { ChangeDetectorRef, Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  user: any;
  coins : any = [
  ];
  constructor(
    private authService: AuthService,
    private cdr: ChangeDetectorRef,
  ) {}

  activeTab: string = 'post';
  followingCount = 0;

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

  ngOnInit() {
    this.authService.user$.subscribe((res) => {
      this.user = res;
      this.followingCount = this.user.following || 0;
          if (this.user) {
        this.coins = [
         {
      name: 'FOLL Testnet Coin',
      symbol: 'tFOLL',
      balance: this.user?.balance?.tfoll || 0,
      image: '/assets/login-logo.svg',
    },
    {
      name: 'FOLL Mainnet Coin',
      symbol: 'tFOLL',
      balance: 2.45,
      image: '/assets/foll.svg',
    },
        ];
      }
      this.cdr.detectChanges();
      console.log('Footer user:', this.user);
    });
  }
}
