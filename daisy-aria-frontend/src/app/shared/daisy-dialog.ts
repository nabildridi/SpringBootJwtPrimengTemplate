import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import uniqueString from '../services/utils/unique-string';

export interface ConfirmData {
  readonly title: string;
  readonly message: string;
  readonly confirmText: string;
  readonly cancelText: string;
}

export type ConfirmResult = 'confirm' | 'cancel';

@Component({
  selector: 'n-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [],
  template: `
    <dialog #modalDialog [id]="inputId" class="modal">
      <div class="modal-box">
        <div class="modal-action">
          <form method="dialog">
            <!-- if there is a button in form, it will close the modal -->
            <button class="btn">Close</button>
          </form>
        </div>
      </div>
    </dialog>
  `,
})
export class DaisyDialog implements AfterViewInit {
  modalDialog = viewChild<ElementRef<HTMLDialogElement>>('modalDialog');

  inputId: string = uniqueString();

  ngAfterViewInit(): void {
    const element = this.modalDialog();
    if (element) {
      element.nativeElement.showModal();
    }
  }
}
