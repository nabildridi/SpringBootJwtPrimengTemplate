import { Component, input, model } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import uniqueString from '../services/utils/unique-string';
import { FormsModule } from '@angular/forms';

export type TriState = boolean | null;

@Component({
  imports: [FormsModule],
  selector: 'n-tristate',
  template: `
    <div class="join join-horizontal">
      <button
        type="button"
        class="btn join-item aria-pressed:bg-base-300 border border-info"
        [aria-pressed]="booleanCompare(value(), true) == 0 ? 'true' : 'false'"
        (click)="setValue(true)"
      >
        <label class="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            [name]="inputName"
            [checked]="booleanCompare(value(), true) == 0"
            class="appearance-none w-6 h-6 border-2 border-gray-400 rounded-full
             grid place-content-center
             before:content-[''] before:w-3 before:h-3 before:rounded-full
             before:scale-0 before:transition-transform before:duration-150
             before:bg-success
             checked:before:scale-100 checked:border-success
             focus:outline-2 focus:outline-success focus:outline-offset-2"
          />
          {{ trueLabel() }}
        </label>
      </button>
      <button
        type="button"
        class="btn join-item aria-pressed:bg-base-300 border border-info"
        [aria-pressed]="booleanCompare(value(), false) == 0 ? 'true' : 'false'"
        (click)="setValue(false)"
      >
        <label class="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            [checked]="booleanCompare(value(), false) == 0"
            [name]="inputName"
            class="appearance-none w-6 h-6 border-2 border-gray-400 rounded-full
             grid place-content-center
             before:content-[''] before:w-3 before:h-3 before:rounded-full
             before:scale-0 before:transition-transform before:duration-150
             before:bg-success
             checked:before:scale-100 checked:border-success
             focus:outline-2 focus:outline-success focus:outline-offset-2"
          />
          {{ falseLabel() }}
        </label>
      </button>

      <button
        type="button"
        class="btn join-item aria-pressed:bg-base-300 border border-info"
        [aria-pressed]="value() == null ? 'true' : 'false'"
        (click)="setValue(null)"
      >
        <label class="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            [checked]="value() == null"
            [name]="inputName"
            class="appearance-none w-6 h-6 border-2 border-gray-400 rounded-full
             grid place-content-center
             before:content-[''] before:w-3 before:h-3 before:rounded-full
             before:scale-0 before:transition-transform before:duration-150
             before:bg-success
             checked:before:scale-100 checked:border-success
             focus:outline-2 focus:outline-success focus:outline-offset-2"
          />
          {{ nullLabel() }}
        </label>
      </button>
    </div>
  `,
})
export class DaisyTristate implements FormValueControl<TriState> {
  value = model<TriState>(null);
  trueLabel = input.required<string>();
  falseLabel = input.required<string>();
  nullLabel = input.required<string>();

  inputName: string = uniqueString();

  setValue(value: TriState) {
    this.value.update((item: TriState) => (item = value));
  }

  private booleanCompare(val1: TriState, val2: boolean | null): number {
    let a = 'null';
    if (val1 != null) {
      a = val1.toString();
    }

    let b = 'null';
    if (val2 != null) {
      b = val2.toString();
    }

    if (a === b) {
      return 0;
    } else if (a === 'false' && b === 'true') {
      return -1;
    } else if (a === 'true' && b === 'false') {
      return 2;
    } else {
      return 1;
    }
  }

  /*
  chkStates: (boolean | undefined)[] = [undefined, false, true];

  writeValue(value?: boolean): void {
    if (value === null) {
      value = this.chkStates[0];
    } else {
      if (!this.chkStates.includes(value)) {
        throw new Error(`Value '${value?.toString() || 'undefined'}' in  MatTristateCheckboxComponent is invalid (should boolean or undefined).`);
      }
    }
    this.value = value;
  }
    */
}
