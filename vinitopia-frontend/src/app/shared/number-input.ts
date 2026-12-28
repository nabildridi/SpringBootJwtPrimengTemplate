import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  input,
  model,
  OnInit,
  viewChild,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import uniqueString from '../services/utils/unique-string';

@Component({
  selector: 'n-number-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  template: `
    <div class="relative w-full">
      <span class="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3.5">
        <i [class]="'bx bx-' + icon()"></i>
      </span>

      <input
        #numberInput
        type="text"
        [value]="value()"
        (input)="changeValue($event.target.value)"
        [ariaInvalid]="invalid()"
        [id]="inputId"
        placeholder=" "
        pattern="^[0-9]*$"
        class="peer block w-full appearance-none rounded-md border border-base-200
             bg-white dark:bg-base-300 px-3 ps-11 pe-11 pb-2.5 pt-6 text-sm 
             focus:border-primary focus:outline-none focus:ring-0 hover:border-primary"
      />

      <label
        [for]="inputId"
        class="pointer-events-none absolute start-11 top-4 origin-[0] -translate-y-3 scale-75 transform text-sm 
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
        <button
          type="button"
          class="btn btn-primary"
          (click)="decrease()"
          [disabled]="value() != null ? value()! <= mini() : true"
        >
          -
        </button>
        <button
          type="button"
          class="btn btn-primary"
          (click)="increase()"
          [disabled]="value()! >= maxi()!"
        >
          +
        </button>
      </span>
    </div>
  `,
})
export class DaisyNumberInput implements FormValueControl<number | null> {
  value = model<number | null>(null);
  label = input<string>('');
  maxi = input<number>(Number.MAX_VALUE);
  mini = input.required<number>();
  invalid = input<boolean>(false);
  required = input<boolean>(false);
  icon = input<string | null>(null);

  numberInput = viewChild<ElementRef<HTMLInputElement>>('numberInput');
  inputId: string = uniqueString();

  clear() {
    this.value.set(null);
  }

  changeValue(inputValue: string) {
    if (!inputValue || inputValue.length == 0) {
      this.value.set(null);
    } else {
      let val = Number(inputValue);
      if (!Number.isNaN(val)) {
        this.value.set(val);
      } else {
        this.value.set(null);
      }
    }

    const element = this.numberInput();
    if (element) {
      if (this.value() != null) {
        element.nativeElement.value = this.value()!.toString();
      } else {
        element.nativeElement.value = '';
      }
    }
  }

  decrease() {
    this.value.update((val) => val! - 1);
  }

  increase() {
    this.value.update((val) => val! + 1);
  }
}
