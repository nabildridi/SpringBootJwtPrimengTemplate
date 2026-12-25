import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  input,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import uniqueString from '../services/utils/unique-string';

@Component({
  selector: 'n-lighthouse',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styles: ``,
  imports: [],
  template: `
    <div class="flex w-32 flex-col overflow-hidden rounded-lg bg-transparent border border-primary">
      <div class="flex justify-center p-2 ">
        <img [src]="thmbnail()" alt="Aperçu" />
      </div>
      <div class="text-center w-full p-2">
        <button class="daisy-btn btn-xs btn-primary" (click)="open()">
          <i class="bx bx-eye"></i>
          Click to view
        </button>
      </div>
    </div>

    <dialog #pictureModal [id]="inputId" class="modal">
      <div class="modal-box">
        <img [src]="fullSize()" alt="full size" />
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
export class DaisyLighthouse {
  pictureModal = viewChild<ElementRef<HTMLDialogElement>>('pictureModal');

  thmbnail = input.required<string>();
  fullSize = input.required<string>();

  inputId: string = uniqueString();

  open() {
    const element = this.pictureModal();
    if (element) {
      element.nativeElement.showModal();
    }
  }
}
