import { Component, input, model, OnInit, signal } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { FormsModule } from '@angular/forms';
import uniqueString from '../services/utils/unique-string';
import { ListsService } from '../services/configuration/lists-service';

@Component({
  selector: 'n-multi-button-selector',
  imports: [FormsModule],
  template: `
    <fieldset class="fieldset  border-base-300 rounded-box w-full border-2 p-4">
      <legend class="fieldset-legend" [class.requ]="required()">{{ label() }}</legend>

      <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-2 p-2">
        @for (option of sourceList(); track $index) {
          <label
            class="flex cursor-pointer items-center gap-x-2 rounded-lg border-2 border-stone-200 px-4 py-3  has-checked:border-accent
             dark:has-checked:bg-accent has-checked:bg-accent has-disabled:cursor-not-allowed has-disabled:bg-stone-50
              has-disabled:text-stone-500 hover:border-accent hover:bg-accent bg-base-300"
          >
            <input
              type="checkbox"
              [name]="inputName"
              (change)="toggle($event, option)"
              [checked]="value()!.includes(option.value)"
              class="peer h-6 w-6 shrink-0 appearance-none rounded-md border-2 border-gray-400 
           transition
           checked:border-primary checked:bg-primary
             checked:ring-2 checked:ring-inset checked:ring-white
           checked:shadow-[0_0_0_2px_var(--color-blue-600)]
           focus-visible:outline-none focus-visible:ring-offset-2"
            />
            <span class="text-base select-none">{{ option.label }}</span>
          </label>
        }
      </div>
    </fieldset>
  `,
})
export class DaisyMultiButtonSelector implements FormValueControl<string[] | null>, OnInit {
  value = model<string[] | null>(null);
  label = input<string>('');
  items = input<any[] | null>(null);
  listId = input<string | null>(null);
  invalid = input<boolean>(false);
  required = input<boolean>(false);

  sourceList = signal<any[]>([]);
  inputName: string = uniqueString();

  constructor(private listsService: ListsService) {}

  ngOnInit(): void {
    if (this.listId() != null) {
      this.sourceList.set(this.listsService.getList(this.listId()!));
    }
    if (this.items() != null) {
      this.sourceList.set(this.items()!);
    }
  }

  toggle(event: Event, option: any) {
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
