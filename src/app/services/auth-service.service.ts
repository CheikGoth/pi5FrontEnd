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

    return this.http.post(url, signupData, { headers }).pipe(
      catchError((error: HttpErrorResponse) => {
        // Handle the error and return a user-friendly message
        const errorMessage = this.extractErrorMessage(error);
        return throwError(() => new Error(errorMessage));
      })
    );
  }

  // Extract a user-friendly error message from the backend response
  private extractErrorMessage(error: HttpErrorResponse): string {
    if (error.error && typeof error.error === 'string') {
      // Plain text error from backend
      return error.error;
    } else if (error.error?.message) {
      // JSON response with a message field
      return error.error.message;
    } else {
      // Fallback error message
      return 'Une erreur inattendue est survenue. Veuillez réessayer.';
    }
  }

}

// Define the SignupDTO interface


