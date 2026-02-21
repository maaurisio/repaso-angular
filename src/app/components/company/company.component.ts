import { Component, OnInit } from '@angular/core';
import { CompanyService } from '../../services/company.service';
import { Company } from '../../models/company.model';

@Component({
  selector: 'app-company',
  imports: [],
  templateUrl: './company.component.html',
})
export class CompanyComponent implements OnInit {

  company!: Company;

  constructor(private service: CompanyService) { }

  ngOnInit(): void {
    this.company = this.service.getCompany();
  }

}
