
// documents.routes.ts
import {  DocumentListComponent } from './document-list/document-list.component';
import { Routes } from '@angular/router';

export const DocumentRoutes: Routes = [
{
    path: '',
    children: [

        {
            path:"list",
           component: DocumentListComponent,

        }
    ]
}


]
