import { Component, inject, Input, signal } from '@angular/core';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';

@Component({
  imports: [],
  selector: 'app-daisy-content-modal',
  styleUrl: './daisy-content-modal.css',
  templateUrl: './daisy-content-modal.html',
})
export class DaisyContentModal {
  dialogRef = inject(DialogRef, { optional: true });
  callerData = signal(inject(DIALOG_DATA));

  constructor() {}

  submitValue() {
    console.log(this.callerData());
    this.dialogRef?.close({ message: 'hello' });
  }
}
