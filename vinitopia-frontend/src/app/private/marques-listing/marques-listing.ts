import { Component, computed, OnInit, signal, WritableSignal } from '@angular/core';
import { Router } from '@angular/router';
import { Marque } from '../../model/marque';
import { HttpTopics } from '../../enums/http-topics';
import { CountriesService } from '../../services/countries/countries-service';
import { StorageService } from '../../services/storage/storage-service';
import { FormsModule } from '@angular/forms';

import { AppHttpService } from '../../services/http/app-http.service';
import { ToastService } from '../../services/toast/toast.service';
import { TableRequest, TableService } from '../../services/table/table-service';
import { DaisyStyledInfo } from '../../shared/styled-info';
import { ForTable } from 'forty-cdk/table';

import {
  ForPagination,
  ForPaginationItem,
  ForPaginationNext,
  ForPaginationPrevious,
} from 'forty-cdk/pagination';
import { CommonModule } from '@angular/common';
import { ConfirmData, ConfirmService } from '../../services/confirm/confirm-service';
import { DaisyLighthouse } from '../../shared/lighthouse-component';

@Component({
  imports: [
    ForTable,
    ForPagination,
    ForPaginationItem,
    ForPaginationPrevious,
    ForPaginationNext,
    CommonModule,
    FormsModule,
    DaisyStyledInfo,
    DaisyLighthouse,
  ],
  selector: 'app-marques-listing',
  styleUrl: './marques-listing.css',
  templateUrl: './marques-listing.html',
  providers: [],
})
export class MarquesListing implements OnInit {
  profileId?: string = '';
  data = signal<any[]>([]);
  totalRows = signal<number>(0);
  pageSize = signal<number>(10);
  page = signal<number>(1);

  totalPages = computed(() => {
    return Math.ceil(this.totalRows() / this.pageSize());
  });

  request: TableRequest;

  constructor(
    private appHttpService: AppHttpService,
    private storageService: StorageService,
    private router: Router,
    private toastService: ToastService,
    public countriesService: CountriesService,
    private tableService: TableService,
    private confirmService: ConfirmService,
  ) {
    this.profileId = this.storageService.getProfileId();
    this.request = this.tableService.getInitialRequest(this.pageSize(), 'id');
  }

  ngOnInit() {
    this.sendRequest();
  }

  add() {
    let marque: Marque = {
      id: null,
      profileId: '',
      name: '',
      address: '',
      city: '',
      zipCode: '',
      country: '',
      site: '',
      presentation: '',
      originalLogo: undefined,
      resizedLogo: undefined,
      showLogoFiche: true,
      createdAt: new Date(),
    };
    marque.profileId = this.profileId!;
    this.router.navigate(['/private/marques-add-update'], {
      state: { marque: marque },
    });
  }

  update(marque: Marque) {
    this.router.navigate(['/private/marques-add-update'], {
      state: { marque: marque },
    });
  }

  confirmDelete(marque: Marque) {
    let confirmTexts: ConfirmData = {
      title: 'Opération dangeureuse',
      message:
        'Si vous effacer cette marque, tous les produits associés seront aussi effacés, êtes-vous sûr?',
      confirmText: 'Confirmer',
      cancelText: 'Annuler',
    };

    let dialogRef = this.confirmService.open(confirmTexts);

    dialogRef.closed.subscribe((result) => {
      if (result === true) {
        this.delete(marque);
      }
    });
  }

  delete(marque: Marque) {
    this.appHttpService
      .topic(HttpTopics.Marques)
      .add(marque.id)
      .delete()
      .subscribe({
        next: (result: boolean) => {
          this.toastService.showSuccess('Marque effacée');
          this.reload();
        },
        error: (error: any) => {
          this.toastService.showError('Erreur serveur');
        },
      });
  }

  reload() {
    this.request = this.tableService.getInitialRequest(this.pageSize(), 'id');
    this.sendRequest();
  }

  sendRequest() {
    this.appHttpService
      .topic(HttpTopics.Marques)
      .add('paginate')
      .post(this.request)
      .subscribe({
        next: (json: any) => {
          if (json) {
            this.data.set(json['content']);
            this.totalRows.set(json.totalElements);
          }
        },
        error: (e) => {},
      });
  }

  onPagination(currentPage: number) {
    this.request.first = (currentPage - 1) * this.pageSize();
    this.sendRequest();
  }

  searchGlobalFilter(filterValue: string) {
    this.page.set(0);

    this.request = this.tableService.getGlobalFilter(this.request, filterValue);
    this.sendRequest();
  }
}
