import { Component, input, model, OnInit, signal } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { v4 as uuidv4 } from 'uuid';

export interface ImageCheckboxData {
  label: string;
  value: string;
  imageSrc: string;
}

@Component({
  selector: 'n-image-checkox',
  imports: [],
  template: `
    <fieldset
      class="fieldset  border-base-300 rounded-box w-full border-2 p-4"
      [ariaInvalid]="invalid()"
    >
      <legend class="fieldset-legend" [class.requ]="required()">{{ label() }}</legend>
      <div class="flex flex-row flex-wrap space-x-4">
        @for (item of sourceList(); track $index) {
          <label class="group relative block w-32 cursor-pointer ">
            <div class="flex flex-col bg-base-100 rounded-lg">
              <img [src]="item.imageSrc" alt="" class="w-full rounded-lg" />

              <input
                type="checkbox"
                (change)="toggle($event, item)"
                [checked]="value()!.includes(item.value)"
                class="checkbox checkbox-primary checkbox-md peer absolute top-2 left-2  opacity-0 transition-opacity group-hover:opacity-100 checked:opacity-100 accent-primary 
              rounded-full"
              />

              <!-- optional: ring around the image when checked -->
              <span
                class="pointer-events-none absolute inset-0 rounded-lg ring-primary peer-checked:ring-4"
              ></span>
              <span class="w-full text-center text-base font-semibold mt-1 mb-1">{{
                item.label
              }}</span>
            </div>
          </label>
        }
      </div>
    </fieldset>
  `,
})
export class DaisyImageCheckbox implements FormValueControl<string[] | null>, OnInit {
  value = model<string[] | null>(null);
  label = input<string>('');
  sourceList = input<ImageCheckboxData[]>();
  invalid = input<boolean>(false);
  required = input<boolean>(false);

  inputId: string = uuidv4();

  ngOnInit(): void {}

  toggle(event: Event, option: ImageCheckboxData) {
    if (this.value() == null) {
      this.value.set([]);
    }

    if (this.value()?.includes(option.value)) {
      this.value.update((prev) => prev!.filter((c) => c !== option.value));
    } else {
      this.value.update((prev) => [...prev!, option.value]);
    }
  }
}
