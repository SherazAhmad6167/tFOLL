import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { Firestore, doc, getDoc, increment, updateDoc } from '@angular/fire/firestore';

@Component({
  selector: 'app-wallet',
  imports: [CommonModule, FormsModule],
  templateUrl: './wallet.html',
  styleUrl: './wallet.css',
})
export class Wallet {
  user: any = null;
  coins: any[] = [];
  userUid: string = '';
  receiverUid: string = '';
  sendAmount: number = 0;
  sendError: string = '';

  isSendModalOpen = false;
  isAddressModalOpen = false;

  constructor(
    private authService: AuthService,
    private cdr: ChangeDetectorRef,
    private firestore: Firestore,
  ) {}

  ngOnInit() {
    this.authService.user$.subscribe((res) => {
      this.user = res;
      this.userUid = this.user.uid;

      if (this.user) {
        this.coins = [
          {
            symbol: 'tFOLL',
            balance: this.user?.balance?.tfoll || 0,
            image: '/assets/login-logo.svg',
          },
          {
            symbol: 'tUSD',
            balance: this.user?.balance?.usd || 0,
            image: '/assets/bitcoin.svg',
          },
        ];
      }

      this.cdr.detectChanges();
    });
  }

  get totalUsd(): number {
    const tfoll = this.user?.balance?.tfoll || 0;

    return tfoll * 0.5;
  }
  openSendModal() {
    this.isSendModalOpen = true;
  }

  closeSendModal() {
    this.isSendModalOpen = false;
  }

  openAddressModal() {
    this.isAddressModalOpen = true;
    this.isSendModalOpen = false;
  }

  closeAddressModal() {
    this.isAddressModalOpen = false;
  }

  copyAddress() {
    if (!this.userUid) return;

    navigator.clipboard.writeText(this.userUid).then(() => {
      alert('Copied!'); // 🔥 simple feedback
    });
  }

  async sendTfoll() {
    this.sendError = '';

    const amount = Number(this.sendAmount);

    if (!this.receiverUid) {
      this.sendError = 'Receiver UID required';
      return;
    }

    if (!amount || amount <= 0) {
      this.sendError = 'Invalid amount';
      return;
    }

    if (this.user.balance.tfoll < amount) {
      this.sendError = 'Insufficient balance';
      return;
    }

    try {
      const receiverRef = doc(this.firestore, `users/${this.receiverUid}`);
      const receiverSnap = await getDoc(receiverRef);

      if (!receiverSnap.exists()) {
        this.sendError = 'Receiver UID not found';
        return;
      }

      const senderRef = doc(this.firestore, `users/${this.user.uid}`);

      await updateDoc(senderRef, {
        'balance.tfoll': increment(-amount),
      });

      await updateDoc(receiverRef, {
        'balance.tfoll': increment(amount),
      });

      this.user.balance.tfoll -= amount;
      this.isSendModalOpen = false;
      this.isAddressModalOpen = true;
      this.cdr.detectChanges();
      alert('Transfer successful!');
    } catch (err) {
      console.error(err);
      this.sendError = 'Transaction failed';
    }
  }
}
