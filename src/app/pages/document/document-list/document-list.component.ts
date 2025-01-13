import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { DocumentService } from 'src/app/services/document.service';
import { map } from 'rxjs/operators';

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
  ],
})
export class DocumentListComponent implements OnInit {
  displayedColumns: string[] = ['id', 'name', 'category', 'type', 'actions'];
  dataSource = new MatTableDataSource<Document>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private documentService: DocumentService) {}

  ngOnInit(): void {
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
        (data: Document[]) => {
          this.dataSource.data = data;
        },
        (error) => {
          console.error('Error fetching documents:', error);
        }
      );
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter(filterValue: string): void {
    this.dataSource.filterPredicate = (data: Document, filter: string) => {
      const dataToFilter = `${data.id} ${data.name} ${data.category} ${data.type}`.toLowerCase();
      return dataToFilter.includes(filter.trim().toLowerCase());
    };
    this.dataSource.filter = filterValue;
  }

  downloadDocument(id: number): void {
    console.log('View document:', id);
  }

  editDocument(id: number): void {
    console.log('Edit document:', id);
  }

  deleteDocument(id: number): void {
    console.log('Delete document:', id);
  }
}
