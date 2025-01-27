import Swal from 'sweetalert2';
import { Component, OnInit, AfterViewInit, ViewChild, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { DocumentService } from 'src/app/services/document.service';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

export interface Document {
  id: number;
  name: string;
  category: string;
  type: string;
  uploadDate: string;
}

@Component({
  selector: 'app-document-list',
  standalone: true,
  templateUrl: './document-list.component.html',
  styleUrls: ['./document-list.component.scss'],
  imports: [
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    CommonModule,
    RouterModule,
  ],
})
export class DocumentListComponent implements OnInit, AfterViewInit {
  displayedColumns: string[] = [ 'name', 'category', 'type', 'uploadDate', 'actions'];
  dataSource = new MatTableDataSource<Document>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  // Inject PLATFORM_ID to check the rendering platform
  constructor(
    private documentService: DocumentService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    // Only execute this logic if running in a browser
    if (isPlatformBrowser(this.platformId)) {
      this.loadDocuments();
    }
  }

  ngAfterViewInit(): void {
    // Only apply paginator and sort if running in a browser
    if (isPlatformBrowser(this.platformId)) {
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    }
  }

  // Method to fetch and load documents
  loadDocuments(): void {
    this.documentService
      .getAllDocuments()
      .pipe(
        map((data: any[]) =>
          data.map((doc) => ({
            id: doc.id,
            name: doc.name,
            category: doc.category,
            type: doc.type,
            uploadDate: doc.uploadDate,
          }))
        )
      )
      .subscribe(
        (data: any[]) => {
          this.dataSource.data = data;
        },
        (error) => {
          console.error('Error fetching documents:', error);
        }
      );
  }

  applyFilter(filterValue: string): void {
    this.dataSource.filterPredicate = (data: Document, filter: string) => {
      const dataToFilter = ` ${data.name} ${data.category} ${data.type}`.toLowerCase();
      return dataToFilter.includes(filter.trim().toLowerCase());
    };
    this.dataSource.filter = filterValue;
  }

  downloadDocument(id: number): void {
    const downloadUrl = this.documentService.downloadFile(id);
    window.open(downloadUrl, '_blank');
  }

  deleteDocument(id: number): void {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'No, cancel!',
    }).then((result) => {
      if (result.isConfirmed) {
        this.documentService.deleteDocument(id).subscribe({
          next: (response) => {
            Swal.fire({
              title: 'Deleted!',
              text: 'Document successfully deleted.',
              icon: 'success',
              confirmButtonText: 'OK',
            }).then(() => {
              this.loadDocuments();
              this.router.navigate(['/document/list']);
            });
          },
          error: (error: Error) => {
            Swal.fire({
              title: 'Error!',
              text: `Error deleting document: ${error.message}`,
              icon: 'error',
              confirmButtonText: 'OK',
            });
          },
        });
      }
    });
  }
}
