import { ChangeDetectorRef, Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
     user: any;
     posts = [
  {
    username: 'Ali Khan',
    profilePic: '/assets/random-profile.svg'
  },
  {
    username: 'Naveed Ahmed',
    profilePic: '/assets/random-profile.svg'
  },
  {
    username: 'Usman Ali',
    profilePic: '/assets/random-profile.svg'
  }
];
  
    constructor(private authService: AuthService, private cdr: ChangeDetectorRef) {}
  
    ngOnInit() {
       this.authService.user$.subscribe((res) => {
        this.user = res;
        this.cdr.detectChanges();
        console.log('Footer user:', this.user);
      });
    }
}
