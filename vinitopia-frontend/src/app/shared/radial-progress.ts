import { Component, input } from '@angular/core';

@Component({
  selector: 'daisy-radial',
  imports: [],
  template: `
    <div
      class="radial-progress bg-primary text-primary-content border-primary border-4"
      [style]="'--value:' + value()"
      [aria-valuenow]="value()"
      role="progressbar"
    >
      {{ value() + suffix() }}
    </div>
  `,
})
export class DaisyRadial {
  value = input.required<number>();
  suffix = input.required<string>();
}
