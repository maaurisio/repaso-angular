import { Routes } from '@angular/router';
import { CompanyComponent } from './components/company/company.component';
import { CompanyApiComponent } from './components/company-api/company-api.component';

export const routes: Routes = [
    { path: 'company', component: CompanyComponent },
    { path: 'company-api', component: CompanyApiComponent },
    { path: '', redirectTo: '/home', pathMatch: 'full' } // Ruta por defecto
];
