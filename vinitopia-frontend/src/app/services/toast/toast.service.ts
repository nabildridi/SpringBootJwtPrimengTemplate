import { DestroyRef, inject, Injectable, Service, TemplateRef } from '@angular/core';
import { ForToastManager, ForToastTemplateContext, type ForToastRef } from 'forty-cdk/toast';

@Service()
export class ToastService {
  private forToastManager = inject(ForToastManager);

  toastTpl!: TemplateRef<ForToastTemplateContext<any>>;

  private duration: number = 10000;

  readonly #opened = new Set<ForToastRef>();

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      for (const ref of this.#opened) {
        ref.dismiss();
      }
    });
  }

  public setToastTeample(tpl: TemplateRef<ForToastTemplateContext<any>>) {
    this.toastTpl = tpl;
  }

  public showSuccess(message: any) {
    this.showMesssageFromTemplate('success', 'Succès', message);
  }

  public showError(message: any) {
    this.showMesssageFromTemplate('error', 'Erreur', message);
  }

  protected showMesssageFromTemplate(variant: string, title: string, message: string) {
    //'info' | 'success' | 'warning' | 'error'
    let dataToSend: any = { title: title, message: message, variant: variant };
    this.forToastManager.show({
      template: this.toastTpl,
      data: dataToSend,
      duration: this.duration,
    });
  }
}
