import { ChangeDetectorRef, Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { increment } from '@angular/fire/firestore';

@Component({
  selector: 'app-mine',
  imports: [CommonModule],
  templateUrl: './mine.html',
  styleUrl: './mine.css',
})
export class Mine {
  user: any;
  isFollowModalOpen = false;
  users = [
    { name: 'User123', image: '/random-profile.svg', followed: false },
    { name: 'User456', image: '/random-profile.svg', followed: false },
    { name: 'User789', image: '/random-profile.svg', followed: false },
    { name: 'User101', image: '/random-profile.svg', followed: false },
    { name: 'User202', image: '/random-profile.svg', followed: false },
  ];
  isMining = false;
  remainingTime = 0;
  cooldown = 24 * 60 * 60;
  timer: any;

  followingCount = 0;
  followedToday = 0;
  dailyLimit = 5;
  referrals : number = 0;

  constructor(
    private authService: AuthService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.authService.user$.subscribe((res) => {
      this.user = res;

      if (this.user) {
        this.followingCount = this.user.following || 0;
        this.referrals = this.user.referrals.length || 0;

        this.checkMiningState();
      }

      this.cdr.detectChanges();
    });
  }

  checkMiningState() {
    if (!this.user.mineDateTime) return;

    const diff = Math.floor((Date.now() - this.user.mineDateTime) / 1000);

    if (diff < this.cooldown) {
      this.isMining = true;
      this.remainingTime = this.cooldown - diff;
      this.startTimer();
    }
  }

  async startMining() {
    if (this.isMining) return;

    this.isMining = true;
    this.remainingTime = this.cooldown;
    this.openFollowModal();

    await this.authService.updateUser(this.user.uid, {
      mineDateTime: Date.now(),
      isMining: true,
    });

    this.startTimer();
  }

  startTimer() {
    if (this.timer) clearInterval(this.timer);

    this.timer = setInterval(() => {
      this.remainingTime--;

      this.cdr.detectChanges();

      if (this.remainingTime <= 0) {
        this.completeMining();
      }
    }, 1000);
  }

  formatTime(seconds: number): string {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;

    return `${h.toString().padStart(2, '0')}:${m
      .toString()
      .padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }
  async completeMining() {
    clearInterval(this.timer);

    const referrals = this.user?.referrals?.length || 0;
    const reward = 5 + referrals;

    await this.authService.updateUser(this.user.uid, {
      'balance.tfoll': increment(reward),
      isMining: false,
      mineDateTime: '',
    });

    this.isMining = false;
    this.remainingTime = 0;

    this.user.balance.tfoll = (this.user.balance.tfoll || 0) + reward;

    this.cdr.detectChanges();
  }

  openFollowModal() {
    this.isFollowModalOpen = true;
  }

  closeFollowModal() {
    this.isFollowModalOpen = false;
  }

  confirmFollow() {
    console.log('User followed');

    this.isFollowModalOpen = false;
  }

  async followUser(u: any) {
    if (this.followedToday >= this.dailyLimit) return;

    if (u.followed) return;

    u.followed = true;
    this.followedToday++;
    this.followingCount++;

    await this.authService.updateUser(this.user.uid, {
      following: increment(1),
    });
  }

  get referralLink(): string {
    return `${window.location.origin}/login?ref=${this.user?.uid}`;
  }

  copyReferralLink() {
    navigator.clipboard.writeText(this.referralLink);
    alert('Referral link copied!');
  }
}
