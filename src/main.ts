import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { CompanyComponent } from './app/components/company/company.component';
import { CompanyApiComponent } from './app/components/company-api/company-api.component';

bootstrapApplication(CompanyComponent, appConfig)
  .catch((err) => console.error(err));
