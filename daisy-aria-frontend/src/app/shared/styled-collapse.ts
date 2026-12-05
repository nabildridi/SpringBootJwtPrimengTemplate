import { Component, input } from '@angular/core';

@Component({
  selector: 'n-collapse',
  imports: [],
  template: `
    <div class="collapse collapse-arrow bg-base-100">
      <input type="checkbox" checked="checked" />
      <div
        class="collapse-title bg-info font-semibold after:inset-s-5 after:inset-e-auto pe-4 ps-12"
      >
        {{ title() }}
      </div>
      <div class="collapse-content">
        <div class=" space-y-8  mt-2   shadow-lg">
          <ng-content />
        </div>
      </div>
    </div>
  `,
})
export class DaisyCollapse {
  title = input.required<string>();
}
