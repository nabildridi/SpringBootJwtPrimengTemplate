import { Component, signal } from '@angular/core';
import { ToastService } from '../../services/toast/toast.service';
import { form, required, FormField, minLength } from '@angular/forms/signals';
import { FormsModule } from '@angular/forms';
import { DaisyTextInput } from '../../shared/text-input';
import { DaisyPasswordInput } from '../../shared/password-input';
import { DaisyCountrySelectInput } from '../../shared/country-select-input';
import { DaisyFileInput } from '../../shared/file-input';
import { ConfirmData, ConfirmService } from '../../services/confirm/confirm-service';
import { DaisyPasswordGenerator } from '../../shared/password-generator';
import { DaisyMultiButtonSelector } from '../../shared/multi-button-selector';
import { environment } from '../../../environments/environment';
import { DaisyPickList } from '../../shared/pick-list';
import { DaisyImageCheckbox, ImageCheckboxData } from '../../shared/image-checkbox';
import { DaisyStyledLink } from '../../shared/styled-link';
import { DaisyStyledInfo } from '../../shared/styled-info';
import { DaisyTristate } from '../../shared/tristate-control';
import { DaisyDateInput } from '../../shared/date-input';
import { DaisyLighthouse } from '../../shared/lighthouse-component';
import { DaisyNumberInput } from '../../shared/number-input';
import { DaisyCollapse } from '../../shared/styled-collapse';
import { HttpTopics } from '../../enums/http-topics';
import { AppHttpService } from '../../services/http/app-http.service';
import { CalendarDate } from '@internationalized/date';
import { today, getLocalTimeZone } from '@internationalized/date';
import { DaisyToggleInput } from '../../shared/toggle-input';
import { DaisySelectInput } from '../../shared/select-input';
import { DialogService } from '../../services/dialog/dialog.service';
import { DaisyContentModal } from '../daisy-content-modal/daisy-content-modal';
import { AngularEditorConfig, AngularEditorModule } from '@kolkov/angular-editor';

interface pageData {
  username: string;
  password: string;
  country: string;
  color: string;
  pickListColors: string[];
  generated: string;
  logo: File | null;
  imagesPicks: string[] | null;
  tristate: boolean | null;
  colorsButtons: string[];
  makeDate: CalendarDate | null;
  glucose: number | null;
  toggleMark: boolean;
  selectValue: string | null;
  description: string | null;
}

@Component({
  imports: [
    FormsModule,
    DaisyTextInput,
    FormField,
    DaisyPasswordInput,
    DaisyCountrySelectInput,
    DaisyFileInput,
    DaisyPasswordGenerator,
    DaisyPickList,
    DaisyImageCheckbox,
    DaisyStyledLink,
    DaisyStyledInfo,
    DaisyTristate,
    DaisyMultiButtonSelector,
    DaisyDateInput,
    DaisyLighthouse,
    DaisyNumberInput,
    DaisyCollapse,
    DaisyToggleInput,
    DaisySelectInput,
    AngularEditorModule,
  ],
  selector: 'app-bobo',
  styleUrl: './bobo.css',
  templateUrl: './bobo.html',
})
export class Bobo {
  editorConfig: AngularEditorConfig = {
    editable: true,
    spellcheck: true,
    height: 'auto',
    minHeight: '100px',
    maxHeight: 'auto',
    width: 'auto',
    minWidth: '0',
    translate: 'yes',
    enableToolbar: true,
    showToolbar: true,
    placeholder: 'Enter text here...',
    defaultParagraphSeparator: '',
    defaultFontName: '',
    defaultFontSize: '',
    fonts: [
      { class: 'arial', name: 'Arial' },
      { class: 'times-new-roman', name: 'Times New Roman' },
      { class: 'calibri', name: 'Calibri' },
      { class: 'comic-sans-ms', name: 'Comic Sans MS' },
    ],
    customClasses: [
      {
        name: 'quote',
        class: 'quote',
      },
      {
        name: 'redText',
        class: 'redText',
      },
      {
        name: 'titleText',
        class: 'titleText',
        tag: 'h1',
      },
    ],
    sanitize: true,
    toolbarPosition: 'top',
    toolbarHiddenButtons: [['bold', 'italic'], ['fontSize']],
  };

  pageModel = signal<pageData>({
    username: '',
    password: '',
    country: 'br',
    color: 'val5',
    pickListColors: ['val1'],
    generated: '',
    logo: null,
    imagesPicks: ['val1', 'val2'],
    tristate: null,
    colorsButtons: [],
    makeDate: today(getLocalTimeZone()),
    glucose: null,
    toggleMark: false,
    selectValue: 'val8',
    description: null,
  });

  pageForm = form(this.pageModel, (fieldPath) => {
    required(fieldPath.username);
    required(fieldPath.password);
    required(fieldPath.country);
    //required(fieldPath.colors);
    //required(fieldPath.triholder);
    required(fieldPath.color);
    required(fieldPath.generated);
    required(fieldPath.imagesPicks);
    required(fieldPath.colorsButtons);
    required(fieldPath.makeDate);
    required(fieldPath.glucose);
    required(fieldPath.selectValue);
    required(fieldPath.description);
  });

  countries: any[] = [];

  colorsList = environment.colors;

  sourceList: ImageCheckboxData[] = [
    { value: 'val1', label: 'Discord', imageSrc: 'images/images.png' },
    { value: 'val2', label: 'Facebook', imageSrc: 'images/images.png' },
  ];

  constructor(
    private toastService: ToastService,
    private confirmService: ConfirmService,
    private appHttpService: AppHttpService,
    private dialogService: DialogService,
  ) {
    this.countries = environment.countries;
  }

  showToastError() {
    this.toastService.showError('all ok');
  }

  showToastSuccess() {
    this.toastService.showSuccess('all ok');
  }

  submitLogin(event: Event) {
    event.preventDefault();
    const payload = this.pageModel();
    console.log(payload);

    this.appHttpService
      .topic(HttpTopics.Users)
      .add('testDate')
      .post(payload)
      .subscribe({
        next: (json: any) => {},
        error: (e) => {},
      });
  }

  openConfirm() {
    let confirmTexts: ConfirmData = {
      title: 'Effacer compte?',
      message: 'cet action is permanent and cannot be undone.',
      confirmText: 'Confirmer',
      cancelText: 'Annuler',
    };

    let dialogRef = this.confirmService.open(confirmTexts);

    dialogRef.closed.subscribe((result) => {
      console.log(result);
    });
  }

  async openModal() {
    console.log('Opening dialog with custom content');
    let dialogRef = this.dialogService.open(DaisyContentModal, {
      userName: 'nabil',
      userId: 99,
    });

    dialogRef.closed.subscribe((result) => {
      console.log(result);
    });
  }
}
