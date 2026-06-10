import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-notifications',
  imports: [CommonModule],
  templateUrl: './notifications.html',
  styleUrl: './notifications.css',
})
export class Notifications {
   activeTab: string = 'all';
     coins = [
  {
    name: 'FOLL Testnet Coin',
    symbol: 'tFOLL',
    balance: 13434,
    image: '/assets/login-logo.svg'
  },
  {
    name: 'FOLL Mainnet Coin',
    symbol: 'tFOLL',
    balance: 2.45,
    image: '/assets/foll.svg'
  },
];

setActiveTab(tab: string) {
  this.activeTab = tab;
}
}
