import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CompanyApiService } from '../../services/company-api.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-company-api',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './company-api.component.html',
})
export class CompanyApiComponent implements OnInit {
  private companyService = inject(CompanyApiService);

  // En lugar de una variable normal, usamos una Signal
  companyData = signal<any>(null);

  ngOnInit() {
    this.companyService.getCompany().subscribe({
      next: (data) => {
        this.companyData.set(data); // Usamos .set() para actualizarla
        console.log('Datos cargados:', this.companyData);
      },
      error: (err) => console.error('Error en API:', err)
    });
  }
}