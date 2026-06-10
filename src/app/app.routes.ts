import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Home } from './pages/home/home';
import { AppLayout } from './layout/app-layout/app-layout';
import { authGuard } from './services/auth.guard';
import { Mine } from './pages/mine/mine';
import { Wallet } from './pages/wallet/wallet';
import { Swap } from './pages/swap/swap';
import { Profile } from './pages/profile/profile';
import { Menu } from './pages/menu/menu';
import { Ranks } from './pages/ranks/ranks';
import { Messages } from './pages/messages/messages';
import { Notifications } from './pages/notifications/notifications';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'menu',
    component: Menu,
  },
  {
    path: '',
    component: AppLayout,
    canActivate: [authGuard],
    children: [
      {
        path: 'home',
        component: Home,
      },
      {
        path: 'mine',
        component: Mine,
      },
      {
        path: 'wallet',
        component: Wallet,
      },
      {
        path: 'swap',
        component: Swap,
      },
      {
        path: 'profile',
        component: Profile,
      },
      {
        path: 'ranks',
        component: Ranks,
      },
      {
        path: 'messages',
        component: Messages,
      },
      {path: 'notifications', 
        component: Notifications
      }
    ],
  },
];
