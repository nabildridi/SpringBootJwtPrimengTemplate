import {
  ChangeDetectionStrategy,
  Component,
  input,
  model,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import uniqueString from '../services/utils/unique-string';
import { FormsModule } from '@angular/forms';
import { Overlay, OverlayModule } from '@angular/cdk/overlay';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [FormsModule, OverlayModule],
  selector: 'n-password-generator',
  template: `
    <span>
      <div class="relative w-full">
        <span class="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3.5">
          <i class="bx bx-key"></i>
        </span>

        <input
          [type]="show() ? 'text' : 'password'"
          [value]="value()"
          (input)="value.set($event.target.value)"
          [ariaInvalid]="invalid()"
          [id]="inputId"
          placeholder=" "
          autocomplete="new-password"
          aria-autocomplete="none"
          class="peer block w-full appearance-none rounded-md border border-base-200 bg-white  dark:bg-base-300
             px-3 ps-11 pe-11 pb-2.5 pt-6 text-sm 
             focus:border-primary focus:outline-none focus:ring-0 hover:border-primary"
          (click)="isOpen.update((isOpen) => !isOpen)"
          cdkOverlayOrigin
          #origin="cdkOverlayOrigin"
        />

        <label
          [for]="inputId"
          class="pointer-events-none absolute start-11 top-4  origin-[0] -translate-y-3 
          scale-75 transform text-sm 
             duration-200
             peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100
             peer-focus:-translate-y-3 peer-focus:scale-75 text-dark dark:text-white"
          [class.requ]="required()"
          >{{ label() }}
        </label>

        <span class="cursor-pointer absolute inset-y-0 end-0 flex items-center pe-3.5 space-x-2">
          @if (value() != null) {
            <i class="bx bx-x cursor-pointer" (click)="clear()"></i>
          }

          <i
            [class]="show() ? 'bx bx-eye-slash' : 'bx bx-eye'"
            class="cursor-pointer"
            (click)="toggle()"
          ></i>
        </span>
      </div>

      <!-- dropdown -->
      <ng-template
        cdkConnectedOverlay
        [cdkConnectedOverlayOrigin]="origin"
        [cdkConnectedOverlayOpen]="isOpen()"
        (detach)="isOpen.set(false)"
        [cdkConnectedOverlayScrollStrategy]="scrollStrategy"
        (overlayOutsideClick)="isOpen.set(false)"
        [cdkConnectedOverlayPositions]="[
          {
            originX: 'center',
            originY: 'top',
            overlayX: 'center',
            overlayY: 'bottom',
          },
        ]"
      >
        <div class="card w-96 border-2 border-accent bg-base-100 shadow-sm">
          <div class="card-body">
            <h2 class="card-title">Générer</h2>
            <div class="indicator w-full">
              <span class="indicator-item badge badge-xs badge-primary">{{ passwordLength }}</span>
              <div class="w-full">
                <input
                  type="range"
                  min="8"
                  max="20"
                  [value]="passwordLength"
                  class="range"
                  step="1"
                  (input)="generate($event.target.value)"
                />
              </div>
            </div>
          </div>
        </div>
      </ng-template>
    </span>
  `,
})
export class DaisyPasswordGenerator implements FormValueControl<string | null> {
  label = input<string>('');
  value = model<string | null>(null);
  invalid = input<boolean>(false);
  required = input<boolean>(false);

  show = signal<boolean>(false);
  passwordLength: number = 8;

  inputId: string = uniqueString();

  isOpen = signal(false);
  scrollStrategy;

  constructor(private overlay: Overlay) {
    this.scrollStrategy = this.overlay.scrollStrategies.close();
  }

  toggle() {
    this.show.update((value) => !value);
  }

  clear() {
    this.value.set(null);
  }

  generate(meter: string) {
    this.passwordLength = Number(meter);

    var char = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    var password = '';
    for (var i = 0; i < this.passwordLength; i++) {
      var ind = Math.floor(Math.random() * char.length);
      password += char[ind];
    }
    this.value.set(password);
  }
}
