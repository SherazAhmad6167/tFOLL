import { ChangeDetectorRef, Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-ranks',
  imports: [],
  templateUrl: './ranks.html',
  styleUrl: './ranks.css',
})
export class Ranks {
    user: any;
  
    constructor(private authService: AuthService, private cdr: ChangeDetectorRef) {}
  
    ngOnInit() {
       this.authService.user$.subscribe((res) => {
        this.user = res;
        this.cdr.detectChanges();
        console.log('Footer user:', this.user);
      });
    }
}
