import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SharedServiceService {

  constructor() { }

  private emailSubject = new BehaviorSubject<string>('');
  email$ = this.emailSubject.asObservable();
  setEmail(email: string) {
    this.emailSubject.next(email); // Set the email value
  }

  getEmail() {
    return this.emailSubject.value; // Get the current email value
  }
}
