import { Component, input } from '@angular/core';

@Component({
  selector: 'daisy-styled-info',
  imports: [],
  template: `
    <div role="alert" class="alert alert-info alert-soft hover:border-2 hover:border-primary">
      @if (icon()) {
        <i [class]="'bx bx-' + icon()"></i>
      }
      <span>{{ label() }}</span>
    </div>
  `,
})
export class DaisyStyledInfo {
  label = input.required<string>();
  icon = input<string | null>(null);
}
