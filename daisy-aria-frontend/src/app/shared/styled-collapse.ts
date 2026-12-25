import { Component, input, signal } from '@angular/core';
import { CdkAccordionModule } from '@angular/cdk/accordion';
import uniqueString from '../services/utils/unique-string';

@Component({
  selector: 'n-collapse',
  imports: [CdkAccordionModule],
  template: `
    <cdk-accordion>
      <cdk-accordion-item #accordionItem="cdkAccordionItem">
        <button
          type="button"
          class="w-full btn btn-success items-center justify-between"
          (click)="isOpen.update((isOpen) => !isOpen)"
          tabindex="0"
          [attr.id]="'accordion-header-' + index"
          [attr.aria-expanded]="isOpen()"
          [attr.aria-controls]="'accordion-body-' + index"
        >
          <span>
            {{ title() }}
          </span>
          <span>
            <i [class]="isOpen() ? 'bx bx-chevron-up' : 'bx bx-chevron-down'"></i>
          </span>
        </button>
        @if (isOpen()) {
          <div
            class="space-y-8 bg-base-300  p-4   shadow-lg"
            role="region"
            [style.display]="isOpen() ? '' : 'none'"
            [attr.id]="'accordion-body-' + index"
            [attr.aria-labelledby]="'accordion-header-' + index"
          >
            <ng-content />
          </div>
        }
      </cdk-accordion-item>
    </cdk-accordion>
  `,
})
export class DaisyCollapse {
  title = input.required<string>();
  isOpen = signal(true);
  index: string = uniqueString();
}
