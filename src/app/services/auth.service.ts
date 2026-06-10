import { Injectable, NgZone } from '@angular/core';
import { Auth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup } from '@angular/fire/auth';
import { arrayUnion, doc, Firestore, getDoc, setDoc, updateDoc } from '@angular/fire/firestore';
import { BehaviorSubject } from 'rxjs';
import { GoogleAuth } from '@codetrix-studio/capacitor-google-auth';
import {  signInWithCredential } from '@angular/fire/auth';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  user$ = new BehaviorSubject<any>(null);
  constructor(
    private auth: Auth,
    private firestore: Firestore,
    private ngZone: NgZone,
  ) {
    this.initAuthListener();
  }

  initAuthListener() {
    onAuthStateChanged(this.auth, async (user) => {
      if (user) {
        const fullUserData = await this.getUserData(user.uid);

        this.ngZone.run(() => {
          this.user$.next(fullUserData);
        });
      } else {
        this.ngZone.run(() => {
          this.user$.next(null);
        });
      }
    });
  }
  // async loginWithGoogle(referrerUid?: string) {
  //   try {
  //     const provider = new GoogleAuthProvider();
  //     const userCredential = await signInWithPopup(this.auth, provider);
  //     const user = userCredential.user;

  //     const userRef = doc(this.firestore, `users/${user.uid}`);

  //     if (user) {
  //       const existingUser = await getDoc(userRef);
  //       if (!existingUser.exists()) {
  //         await setDoc(userRef, {
  //           email: user.email || '',
  //           username: user.displayName || '',
  //           uid: user.uid,
  //           balance: {
  //             tfoll: 0,
  //             usd: 0,
  //           },
  //           mineDateTime: '',
  //           referrals: [],
  //           profilePic: user.photoURL || '',
  //         });

  //         if (referrerUid) {
  //           const referrerRef = doc(this.firestore, `users/${referrerUid}`);
  //           await updateDoc(referrerRef, {
  //             referrals: arrayUnion(user.uid),
  //           });
  //         }
  //       }

  //       const fullUserData = await this.getUserData(user.uid);
  //       this.user$.next(fullUserData);

  //       console.log('User login complete.');
  //       return fullUserData;
  //     }

  //     return null;
  //   } catch (error) {
  //     console.error('Login Error:', error);
  //     return null;
  //   }
  // }

  async loginWithGoogle(referrerUid?: string) {
  try {
    const googleUser = await GoogleAuth.signIn();

    const credential = GoogleAuthProvider.credential(
      googleUser.authentication.idToken
    );

    const userCredential = await signInWithCredential(this.auth, credential);
    const user = userCredential.user;

    const userRef = doc(this.firestore, `users/${user.uid}`);

    const existingUser = await getDoc(userRef);

    if (!existingUser.exists()) {
      await setDoc(userRef, {
        email: user.email || '',
        username: user.displayName || '',
        uid: user.uid,
        balance: { tfoll: 0, usd: 0 },
        mineDateTime: '',
        referrals: [],
        profilePic: user.photoURL || '',
      });

      if (referrerUid) {
        const referrerRef = doc(this.firestore, `users/${referrerUid}`);
        await updateDoc(referrerRef, {
          referrals: arrayUnion(user.uid),
        });
      }
    }

    const fullUserData = await this.getUserData(user.uid);
    this.user$.next(fullUserData);

    return fullUserData;

  } catch (error) {
    console.error('Mobile Login Error:', error);
    return null;
  }
}

  async updateUser(uid: string, data: any) {
    const userRef = doc(this.firestore, `users/${uid}`);
    return await updateDoc(userRef, data);
  }

  async getUserData(uid: string) {
    const userRef = doc(this.firestore, `users/${uid}`);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      return userSnap.data();
    } else {
      return null;
    }
  }

  async logout() {
    return await this.auth.signOut();
  }
}
