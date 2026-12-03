import { Component, input, model, OnInit } from '@angular/core';
import { FormCheckboxControl, FormValueControl } from '@angular/forms/signals';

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
export class DaisyToggleInput implements FormCheckboxControl, OnInit {
  checked = model<boolean>(false);
  label = input<string>('');
  color = input<string>('');
  size = input<string>('');
  invalid = input<boolean>(false);
  required = input<boolean>(false);

  ngOnInit(): void {}

  toggle() {
    this.checked.update((val) => !val);
  }
}
