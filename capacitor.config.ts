import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.sheraz.tfoll',
  appName: 'tFOLL-Ionic',
  webDir: 'www',
  plugins: {
    EdgeToEdge: {
      enabled: true, 
    },
    GoogleAuth: {
      scopes: ['profile', 'email'],
      serverClientId: '734164093838-56t66rck24ivuv0e5ef9d1tpib901veu.apps.googleusercontent.com',
      forceCodeForRefreshToken: true,
    },
  },
};



export default config;
