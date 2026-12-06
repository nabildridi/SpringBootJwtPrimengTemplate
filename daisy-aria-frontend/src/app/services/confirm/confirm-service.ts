import { inject, Service } from '@angular/core';
import { DaisyConfirm } from '../../shared/confirm-dialog';

import { Dialog, DialogRef } from '@angular/cdk/dialog';

export interface ConfirmData {
  readonly title: string;
  readonly message: string;
  readonly confirmText: string;
  readonly cancelText: string;
}

@Service()
export class ConfirmService {
  private cdkDialog = inject(Dialog);

  open(confirmData: ConfirmData): DialogRef<unknown, DaisyConfirm> {
    let dialogRef = this.cdkDialog.open(DaisyConfirm, { data: confirmData, disableClose: true });

    return dialogRef;
  }
}
