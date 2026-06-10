import { Component } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  headerTitle: string = '';

constructor(private router: Router) {}

ngOnInit() {
  this.setHeader(this.router.url);

  this.router.events.subscribe(event => {
    if (event instanceof NavigationEnd) {
      this.setHeader(event.urlAfterRedirects);
    }
  });
}

setHeader(url: string) {
  if (url.includes('home')) {
    this.headerTitle = 'Followchain';
  } else if (url.includes('mine')) {
    this.headerTitle = 'Earn tFOLL';
  } 
  else if (url.includes('mine')) {
    this.headerTitle = 'Earn tFOLL';
  }else if (url.includes('profile')) {
    this.headerTitle = 'Profile';
  }else if (url.includes('wallet')) {
    this.headerTitle = 'Wallet';
  }else if (url.includes('swap')) {
    this.headerTitle = 'Swap';
  }else if (url.includes('notifications')) {
    this.headerTitle = 'Notifications';
  }else if (url.includes('messages')) {
    this.headerTitle = 'Messages';
  }else if (url.includes('ranks')) {
    this.headerTitle = 'Ranks';
  }else {
    this.headerTitle = 'Default';
  }
}
}
