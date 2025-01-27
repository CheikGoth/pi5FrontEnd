import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { SignupDTO } from '../interfaces/SignupDTO';
import { HttpErrorResponse } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class AuthService{
  private baseUrl = 'http://localhost:9000'; 
  constructor(private http: HttpClient) { }
  signup(signupData: SignupDTO): Observable<any> {
    const url = `${this.baseUrl}/register`;
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(url, signupData, { headers });
  }


}

// Define the SignupDTO interface


