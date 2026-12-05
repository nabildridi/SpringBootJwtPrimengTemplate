import { inject, Service, Type } from '@angular/core';

import { Dialog, DialogRef } from '@angular/cdk/dialog';

@Service()
export class DialogService {
  private cdkDialog = inject(Dialog);

  open<T>(component: Type<T>, data: any): DialogRef<unknown, T> {
    let dialogRef = this.cdkDialog.open(component, { data: data, disableClose: true });

    return dialogRef;
  }
}
