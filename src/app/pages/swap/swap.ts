import { ChangeDetectorRef, Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-swap',
  imports: [FormsModule, CommonModule],
  templateUrl: './swap.html',
  styleUrl: './swap.css',
})
export class Swap {
  user: any;

  fromCoin: 'tfoll' | 'usd' = 'tfoll';
  toCoin: 'usd' | 'tfoll' = 'usd';

  amount: number = 0;
  receiveAmount: number = 0;

  rate = 0.5; // 1 TFOLL = 0.5 USD

  constructor(
    private auth: AuthService,
    private cdr: ChangeDetectorRef,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.auth.user$.subscribe((u) => {
      this.user = u 
      this.cdr.detectChanges();
    });
  }

  toggleSwap() {
    [this.fromCoin, this.toCoin] = [this.toCoin, this.fromCoin];
    this.calculate();
  }

  getBalance(type: 'tfoll' | 'usd') {
    return this.user?.balance?.[type] || 0;
  }

  calculate() {
    if (!this.amount) {
      this.receiveAmount = 0;
      return;
    }

    if (this.fromCoin === 'tfoll') {
      this.receiveAmount = this.amount * this.rate;
    } else {
      this.receiveAmount = this.amount / this.rate;
    }
  }

  async doSwap() {
    const tfoll = this.user.balance.tfoll || 0;
    const usd = this.user.balance.usd || 0;

    let newTfoll = tfoll;
    let newUsd = usd;

    if (this.fromCoin === 'tfoll') {
      if (tfoll < this.amount) {
        alert('Insufficient TFOLL');
        return;
      }
      newTfoll = tfoll - this.amount;
      newUsd = usd + this.receiveAmount;

      await this.auth.updateUser(this.user.uid, {
        'balance.tfoll': tfoll - this.amount,
        'balance.usd': usd + this.receiveAmount,
      });
    } else {
      if (usd < this.amount) {
        alert('Insufficient USD');
        return;
      }

      newUsd = usd - this.amount;
      newTfoll = tfoll + this.receiveAmount;

      await this.auth.updateUser(this.user.uid, {
        'balance.usd': usd - this.amount,
        'balance.tfoll': tfoll + this.receiveAmount,
      });
    }

    this.user = {
      ...this.user,
      balance: {
        tfoll: newTfoll,
        usd: newUsd,
      },
    };
    this.authService.initAuthListener();
    alert('Swap successful!');
    this.amount = 0;
    this.receiveAmount = 0;
    this.cdr.detectChanges();
  }
}
