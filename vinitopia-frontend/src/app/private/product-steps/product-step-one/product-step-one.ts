import { Component, computed, input, OnInit, signal, WritableSignal } from '@angular/core';
import { FieldTree, form, FormField } from '@angular/forms/signals';
import { Produit } from '../../../model/produit';
import { ListsService } from '../../../services/configuration/lists-service';
import { FormsModule } from '@angular/forms';
import { IntervenantClass } from '../../../model/intervenant';
import { DaisyCollapse } from '../../../shared/styled-collapse';
import { DaisyTextInput } from '../../../shared/text-input';
import { DaisySelectInput } from '../../../shared/select-input';
import { DaisyCountrySelectInput } from '../../../shared/country-select-input';
import { DaisyMultiButtonSelector } from '../../../shared/multi-button-selector';
import { DaisyGroupedSelect } from '../../../shared/grouped-select-input';
import { DaisyFileInput } from '../../../shared/file-input';
import { DaisyToggleInput } from '../../../shared/toggle-input';
import { Observable } from 'rxjs';
import { ProductFormsService } from '../../../services/product-forms/product-forms-service';

@Component({
  imports: [
    FormField,
    FormsModule,
    DaisyGroupedSelect,
    DaisyCollapse,
    DaisyTextInput,
    DaisySelectInput,
    DaisyCountrySelectInput,
    DaisyMultiButtonSelector,
    DaisyFileInput,
    DaisyToggleInput,
  ],
  selector: 'app-product-step-one',
  styleUrl: './product-step-one.css',
  templateUrl: './product-step-one.html',
})
export class ProductStepOne implements OnInit {
  stepOneForm = input.required<FieldTree<Produit>>();

  inputsModel: WritableSignal<Produit>;

  profileId: string;

  marques: Observable<any>;
  natures: any[] = [];
  millesimes: any[] = [];

  logoForm;

  constructor(
    private listsService: ListsService,
    private productFormsService: ProductFormsService,
  ) {
    //get data
    this.inputsModel = this.productFormsService.inputsModel;
    this.profileId = this.productFormsService.profileId;
    this.natures = this.listsService.getGroupedNatures();
    this.millesimes = this.listsService.getMillesimes();
    this.marques = this.listsService.listMarques();
    this.logoForm = form(this.productFormsService.logoModel);
  }

  deleteImage() {
    this.inputsModel()!.resizedImage = null;
    this.inputsModel()!.originalImage = null;
  }

  ngOnInit(): void {}

  addIntervenant() {
    this.inputsModel.update((produit: Produit) => ({
      ...produit,
      intervenants: [...produit.intervenants, new IntervenantClass()],
    }));
  }

  deleteIntervenant(index: number) {
    this.inputsModel.update((produit: Produit) => ({
      ...produit,
      intervenants: [
        ...produit.intervenants.slice(0, index),
        ...produit.intervenants.slice(index + 1),
      ],
    }));
  }
}
