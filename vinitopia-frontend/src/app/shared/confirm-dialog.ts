import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { ConfirmData } from '../services/confirm/confirm-service';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';

export type ConfirmResult = 'confirm' | 'cancel';

@Component({
  selector: 'n-confirm',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [],
  template: `
    <div class="card bg-base-100 shadow-sm">
      <div class="card-body">
        <h2 class="card-title">{{ data().title }}</h2>
        <p>
          {{ data().message }}
        </p>
        <div class="card-actions justify-end">
          <button class="daisy-btn" (click)="onCancel()">
            {{ data().cancelText }}
          </button>
          <button class="daisy-btn btn-error" (click)="onConfirm()">
            {{ data().confirmText }}
          </button>
        </div>
      </div>
    </div>
  `,
})
export class DaisyConfirm {
  dialogRef = inject(DialogRef<boolean>);
  data = signal(inject(DIALOG_DATA) as ConfirmData);

  constructor() {}

  onCancel(): void {
    this.dialogRef.close(false);
  }

  onConfirm(): void {
    this.dialogRef.close(true);
  }
}
