
// documents.routes.ts
import {  DocumentListComponent } from './document-list/document-list.component';
import { Routes } from '@angular/router';
import { DocumentUploadComponent } from './document-upload/document-upload.component';

export const DocumentRoutes: Routes = [
{
    path: '',
    children: [

        {
            path:"list",
           component: DocumentListComponent,

        },
        {
            path:"upload",
           component: DocumentUploadComponent,

        }

    ]
}


]
