import { Component, OnInit, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Marque } from '../../model/marque';
import { FormsModule } from '@angular/forms';
import { HttpTopics } from '../../enums/http-topics';
import { email, form, required, FormField } from '@angular/forms/signals';
import { DaisyTextInput } from '../../shared/text-input';
import { AppHttpService } from '../../services/http/app-http.service';
import { ToastService } from '../../services/toast/toast.service';
import { DaisyCollapse } from '../../shared/styled-collapse';
import { DaisyFileInput } from '../../shared/file-input';
import { AngularEditorConfig, AngularEditorModule } from '@kolkov/angular-editor';
import { DaisyCountrySelectInput } from '../../shared/country-select-input';
import { DaisyToggleInput } from '../../shared/toggle-input';

interface LogoData {
  logo: File | null;
}

@Component({
  imports: [
    FormsModule,
    RouterModule,
    FormField,
    DaisyTextInput,
    DaisyCollapse,
    DaisyFileInput,
    AngularEditorModule,
    DaisyCountrySelectInput,
    DaisyToggleInput,
  ],
  selector: 'app-marques-add-update',
  styleUrl: './marques-add-update.css',
  templateUrl: './marques-add-update.html',
  providers: [],
})
export class MarquesAddUpdate implements OnInit {
  editorConfig: AngularEditorConfig = {
    editable: true,
    height: 'auto',
    minHeight: '20vw',
    maxHeight: 'auto',
    width: 'auto',
    minWidth: '0',
  };

  formObject: Marque = {
    id: null,
    profileId: '',
    name: '',
    address: '',
    city: '',
    zipCode: '',
    country: '',
    site: '',
    presentation: '',
    originalLogo: null,
    resizedLogo: null,
    showLogoFiche: false,
    createdAt: new Date(),
  };

  pageModel = signal<Marque>(this.formObject);
  pageForm: any;

  logoModel = signal<LogoData>({
    logo: null,
  });
  logoForm = form(this.logoModel);

  constructor(
    private appHttpService: AppHttpService,
    private router: Router,
    private toastService: ToastService,
  ) {
    //get data
    const currentState = this.router.currentNavigation();

    if (currentState) {
      this.formObject = currentState?.extras?.state?.['marque'];
      if (!this.formObject) this.router.navigate(['/private/marques']);

      this.pageModel = signal<Marque>(this.formObject);

      this.pageForm = form(this.pageModel, (path) => {
        required(path.name);
        required(path.address);
        required(path.city);
        required(path.zipCode);
        required(path.country);
        required(path.site);
      });
    } else {
      this.router.navigate(['/private/marques']);
    }
  }

  ngOnInit() {}

  submitData(event: Event) {
    const payload = this.pageModel();

    let formData = new FormData();

    if (this.logoModel().logo != null) {
      formData.append('logoImage', this.logoModel().logo!, this.logoModel().logo?.name);
    } else {
      formData.append('logoImage', new Blob(), undefined);
    }

    // add the data object
    formData.append('data', new Blob([JSON.stringify(payload)], { type: 'application/json' }));

    this.appHttpService
      .topic(HttpTopics.Marques)
      .put(formData)
      .subscribe({
        next: (result: boolean) => {
          this.toastService.showSuccess('Marque Ajoutée/Editée');
          this.router.navigate(['/private/marques']);
        },
        error: (error: any) => {
          this.toastService.showError('Erreur serveur');
        },
      });
  }

  deleteLogo() {
    this.formObject!.resizedLogo = null;
    this.formObject!.originalLogo = null;
  }
}
