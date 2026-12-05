import { Component, input, model } from '@angular/core';
import { FormCheckboxControl } from '@angular/forms/signals';

@Component({
  selector: 'n-toggle-input',
  imports: [],
  template: `
    <label class="label">
      <input
        type="checkbox"
        [checked]="checked()"
        (click)="toggle()"
        [class]="'toggle ' + color() + ' ' + size()"
      />
      {{ label() }}
    </label>
  `,
})
export class DaisyToggleInput implements FormCheckboxControl {
  checked = model<boolean>(false);
  label = input<string>('');
  color = input<string>('');
  size = input<string>('');
  invalid = input<boolean>(false);
  required = input<boolean>(false);

  toggle() {
    this.checked.update((val) => !val);
  }
}
