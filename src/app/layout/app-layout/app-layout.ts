import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';

@Component({
  selector: 'app-app-layout',
  imports: [RouterOutlet, CommonModule, Footer, Header],
  templateUrl: './app-layout.html',
  styleUrl: './app-layout.css',
})
export class AppLayout {}
