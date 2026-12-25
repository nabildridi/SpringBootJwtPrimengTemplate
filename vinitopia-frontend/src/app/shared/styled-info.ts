import { Component, input } from '@angular/core';

@Component({
  selector: 'daisy-styled-info',
  imports: [],
  template: `
    <div role="alert" class="alert alert-success">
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
