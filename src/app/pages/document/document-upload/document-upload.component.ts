import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule , Validators} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { DocumentService } from 'src/app/services/document.service';
import { MatSnackBar } from '@angular/material/snack-bar';
@Component({
  selector: 'app-document-upload',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,RouterModule
  ],
  templateUrl: './document-upload.component.html',
  styleUrls: ['./document-upload.component.scss']
})
export class DocumentUploadComponent {

  uploadForm = new FormGroup({
    file: new FormControl<File | null>(null, Validators.required), // Explicitly define type as File | null
    category: new FormControl<string | null>('', Validators.required) // Category as string
  });

  constructor(private documentService: DocumentService,  private router: Router  , snackBar: MatSnackBar) {}

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input?.files?.length) {
      this.uploadForm.patchValue({
        file: input.files[0] // Set the file as the value for the FormControl
      });
    }
  }

  onSubmit(): void {
    const file = this.uploadForm.value.file;
    const category = this.uploadForm.value.category;
  
    if (file && category) {
      this.documentService.uploadFile(file, category).subscribe({
        next: (response) => {
          Swal.fire({
            title: 'Success!',
            text: 'File uploaded successfully: ' + response,
            icon: 'success',
            confirmButtonText: 'OK'
          });
        },
        error: (err) => {
          Swal.fire({
            title: 'Upload Failed!',
            text: 'Error: ' + err,
            icon: 'error',
            confirmButtonText: 'OK'
          });
        }
      });
    } else {
      Swal.fire({
        title: 'Error!',
        text: 'Both file and category are required',
        icon: 'warning',
        confirmButtonText: 'OK'
      });
    }
  }
  
}
