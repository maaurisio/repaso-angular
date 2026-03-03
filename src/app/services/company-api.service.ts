import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CompanyApiService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/demo/company';

  getCompany(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }
}