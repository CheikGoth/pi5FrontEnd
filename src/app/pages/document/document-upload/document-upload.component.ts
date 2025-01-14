import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule , Validators} from '@angular/forms';
import { DocumentService } from 'src/app/services/document.service';
@Component({
  selector: 'app-document-upload',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './document-upload.component.html',
  styleUrls: ['./document-upload.component.scss']
})
export class DocumentUploadComponent {
  uploadForm = new FormGroup({
    file: new FormControl<File | null>(null, Validators.required), // Explicitly define type as File | null
    category: new FormControl<string | null>('', Validators.required) // Category as string
  });

  constructor(private documentService: DocumentService) {}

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
        next: (response) => console.log('File uploaded successfully:', response),
        error: (err) => console.error('Upload failed:', err)
      });
    } else {
      console.error('Both file and category are required');
    }
  }
}
