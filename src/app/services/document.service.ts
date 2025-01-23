import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { HttpErrorResponse } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class DocumentService {

  private baseUrl = 'http://localhost:9000/documents'; // Backend base URL

  constructor(private http: HttpClient) {}

  // Upload a file with category
  uploadFile(file: File, category: string): Observable<string> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('category', category);

    return this.http.post(`${this.baseUrl}/upload`, formData, {
      responseType: 'text',
    });
  }

  // Fetch all documents as key-value pairs
  getAllDocuments(): Observable<Map<string, any>[]> {
    return this.http.get<Map<string, any>[]>(`${this.baseUrl}/All`);
  }

  // Fetch document fields by ID
  getDocumentById(id: number): Observable<Map<string, any>[]> {
    return this.http.get<Map<string, any>[]>(`${this.baseUrl}/${id}`);
  }

  // Download a file by ID
  
downloadFile(id: number): string {
  return `${this.baseUrl}/download/${id}`;
}

  
  
deleteDocument(id: number): Observable<string> {
  return this.http.delete(`${this.baseUrl}/${id}`, { responseType: 'text' }).pipe(
    catchError((error: HttpErrorResponse) => {
      console.error("Backend returned an error:", error);
      return throwError(() => new Error("Erreur lors de la suppression"));
    })
  );
}


}