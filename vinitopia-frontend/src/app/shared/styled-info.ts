import { Component, input } from '@angular/core';

@Component({
  selector: 'daisy-styled-info',
  imports: [],
  template: `
    <div
      class="alert alert-success shadow-md ring-1 ring-gray-900/5 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
    >
      @if (icon()) {
        <i [class]="'flag flag-xs flag-country-' + icon()"></i>
      }
      <span>{{ label() }}</span>
    </div>
  `,
})
export class DaisyStyledInfo {
  label = input.required<string>();
  icon = input<string | null>(null);
}
