import { Injectable } from '@angular/core';
import { Company } from '../models/company.model';
import { storeData } from '../data/store.data';

@Injectable({
  providedIn: 'root',
})

export class CompanyService {
  //services trae la data
  private store: Company = storeData;
  getPost: any;

  constructor() { }

  //metodo para obtener la data
  getCompany(): Company {
    return this.store;
  }
}
