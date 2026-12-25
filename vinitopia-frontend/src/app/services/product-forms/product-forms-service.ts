import { inject, Service, signal, WritableSignal } from '@angular/core';
import { StorageService } from '../storage/storage-service';
import { Produit } from '../../model/produit';

interface LogoData {
  logo: File | null;
}

@Service()
export class ProductFormsService {
  private storageService = inject(StorageService);

  public inputsModel!: WritableSignal<Produit>;
  public profileId: string = '';
  public logoModel = signal<LogoData>({
    logo: null,
  });

  public init(pageModel: WritableSignal<Produit>) {
    this.inputsModel = pageModel;
    this.profileId = this.storageService.getProfileId();
    this.logoModel = signal<LogoData>({
      logo: null,
    });
  }
}
