import { ChangeDetectionStrategy, Component, input, model, OnInit } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import uniqueString from '../services/utils/unique-string';
import {
  ForNumberInput,
  ForNumberInputDecrement,
  ForNumberInputGroup,
  ForNumberInputIncrement,
} from 'forty-cdk/number-input';

@Component({
  selector: 'n-number-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ForNumberInputGroup, ForNumberInput, ForNumberInputIncrement, ForNumberInputDecrement],
  template: `
    <div forNumberInputGroup class="relative w-full">
      <span class="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3.5">
        <i [class]="'bx bx-' + icon()" [ariaInvalid]="invalid()"></i>
      </span>

      <input
        type="number"
        forNumberInput
        [value]="value()!"
        (valueChange)="changeValue($event)"
        [ariaInvalid]="invalid()"
        [id]="inputId"
        [min]="mini()"
        [max]="maxi()"
        [step]="1"
        placeholder=" "
        class="peer block w-full appearance-none rounded-md border border-base-200
             bg-white dark:bg-base-300 px-3 ps-11 pe-11 pb-2.5 pt-6 text-sm 
             focus:border-primary focus:outline-none focus:ring-0 hover:border-primary"
      />

      <label
        [for]="inputId"
        class="pointer-events-none absolute start-11 top-4 z-10 origin-[0] -translate-y-3 scale-75 transform text-sm 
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
        <button forNumberInputDecrement type="button" class="btn btn-primary">-</button>
        <button forNumberInputIncrement type="button" class="btn btn-primary">+</button>
      </span>
    </div>
  `,
})
export class DaisyNumberInput implements FormValueControl<number | null>, OnInit {
  value = model<number | null>(null);
  label = input<string>('');
  maxi = input.required<number>();
  mini = input.required<number>();
  invalid = input<boolean>(false);
  required = input<boolean>(false);
  icon = input<string | null>(null);

  inputId: string = uniqueString();

  constructor() {}

  ngOnInit(): void {}

  clear() {
    this.value.set(null);
  }

  changeValue(inputValue: number | null) {
    this.value.set(inputValue);
  }
}
