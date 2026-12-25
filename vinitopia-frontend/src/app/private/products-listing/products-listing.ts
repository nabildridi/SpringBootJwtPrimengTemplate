import { Component, computed, OnInit, signal, WritableSignal } from '@angular/core';
import { Router } from '@angular/router';
import { HttpTopics } from '../../enums/http-topics';
import { CountriesService } from '../../services/countries/countries-service';
import { FormsModule } from '@angular/forms';
import { Produit, ProduitObject } from '../../model/produit';
import { AppHttpService } from '../../services/http/app-http.service';
import { StorageService } from '../../services/storage/storage-service';
import { ToastService } from '../../services/toast/toast.service';
import { TableRequest, TableService } from '../../services/table/table-service';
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
import { DaisyStyledInfo } from '../../shared/styled-info';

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
  selector: 'app-products-listing',
  styleUrl: './products-listing.css',
  templateUrl: './products-listing.html',
})
export class ProductsListing implements OnInit {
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
    let produit: Produit = new ProduitObject();

    produit.profileId = this.profileId!;
    this.router.navigate(['/private/produits-add-update'], {
      state: { produit: produit },
    });
  }

  update(produit: Produit) {
    this.router.navigate(['/private/produits-add-update'], {
      state: { produit: produit },
    });
  }

  confirmDelete(produit: Produit) {
    let confirmTexts: ConfirmData = {
      title: 'Action irréversible',
      message: 'Etes-vous sûr de vouloir effacer ce produit?',
      confirmText: 'Confirmer',
      cancelText: 'Annuler',
    };

    let dialogRef = this.confirmService.open(confirmTexts);

    dialogRef.closed.subscribe((result) => {
      if (result === true) {
        this.delete(produit);
      }
    });
  }

  delete(produit: Produit) {
    this.appHttpService
      .topic(HttpTopics.Produits)
      .add(produit.id)
      .delete()
      .subscribe({
        next: (result: boolean) => {
          this.toastService.showSuccess('Produit effacé');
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
      .topic(HttpTopics.Produits)
      .add('paginate')
      .post(this.request)
      .subscribe({
        next: (json: any) => {
          if (json) {
            this.data.set(json['content']);
            this.totalRows.set(json.totalElements);
          }
        },
        error: (e: any) => {},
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
