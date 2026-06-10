import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-messages',
  imports: [CommonModule],
  templateUrl: './messages.html',
  styleUrl: './messages.css',
})
export class Messages {
  coins = [
    {
      symbol: 'sent 11min ago',
      name: 'User123',
      image: '/assets/random-profile.svg',
      camera: '/assets/camera.svg',
    },
    {
      symbol: 'sent 11min ago',
      name: 'User123',
      image: '/assets/random-profile.svg',
      camera: '/assets/camera.svg',
    },
     {
      symbol: 'sent 11min ago',
      name: 'User123',
      image: '/assets/random-profile.svg',
      camera: '/assets/camera.svg',
    },
    {
      symbol: 'sent 11min ago',
      name: 'User123',
      image: '/assets/random-profile.svg',
      camera: '/assets/camera.svg',
    },
     {
      symbol: 'sent 11min ago',
      name: 'User123',
      image: '/assets/random-profile.svg',
      camera: '/assets/camera.svg',
    },
    {
      symbol: 'sent 11min ago',
      name: 'User123',
      image: '/assets/random-profile.svg',
      camera: '/assets/camera.svg',
    },
  ];
}
