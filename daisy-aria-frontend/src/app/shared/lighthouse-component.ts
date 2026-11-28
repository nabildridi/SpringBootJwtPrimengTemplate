import {
  ChangeDetectionStrategy,
  Component,
  input,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { ForDialog, ForDialogBackdrop, ForDialogDescription } from 'forty-cdk/dialog';

@Component({
  selector: 'n-lighthouse',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styles: ``,
  imports: [ForDialog, ForDialogDescription, ForDialogBackdrop],
  template: `
    <div
      class="flex w-32 flex-col overflow-hidden rounded-lg bg-gray-100 cursor-pointer"
      (click)="toggle()"
      controls="anatomy-dialog"
    >
      <div class="size-32 p-2 aspect-video">
        <img [src]="thmbnail()" alt="Aperçu" />
      </div>
      <div class="text-center w-full p-2">
        <div class="badge badge-primary badge-sm">
          <i class="bx bx-eye"></i>
          Click to view
        </div>
      </div>
    </div>

    @if (open()) {
      <div
        forDialog
        id="anatomy-dialog"
        class="programmatic-dialog"
        (dismiss)="open.set(false)"
        animate.enter="programmatic-dialog--pop"
        animate.leave="programmatic-out"
      >
        <div
          forDialogBackdrop
          animate.enter="programmatic-backdrop-in"
          animate.leave="programmatic-backdrop-out"
        ></div>
        <div forDialogDescription>
          <img [src]="fullSize()" alt="full size" />
        </div>
      </div>
    }
  `,
})
export class DaisyLighthouse {
  thmbnail = input.required<string>();
  fullSize = input.required<string>();

  open = signal(false);

  toggle() {
    this.open.update((value) => !value);
  }
}
