import {
  ChangeDetectionStrategy,
  Component,
  input,
  model,
  OnInit,
  signal,
  ViewEncapsulation,
} from '@angular/core';

import { FormValueControl } from '@angular/forms/signals';
import { environment } from '../../environments/environment';
import uniqueString from '../services/utils/unique-string';
import { CountriesService } from '../services/countries/countries-service';
import { FocusRemover } from '../services/utils/focus-remover';
import * as lod from 'lodash';

@Component({
  selector: 'n-country-select-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [FocusRemover],
  template: `
    <div class="dropdown w-full">
      <div class="relative w-full ">
        <span class="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3.5">
          @if (value()) {
            <i [class]="'flag flag-xs flag-country-' + value()"></i>
          }
        </span>

        <span
          tabindex="0"
          role="button"
          [id]="inputId"
          class="peer block h-14 w-full appearance-none rounded-md border border-base-200 
                bg-base-100 dark:bg-base-300 px-3 ps-11 pe-11 pb-2.5 pt-6 text-sm 
                focus:border-primary focus:outline-none focus:ring-0 hover:border-primary
             "
          [ariaInvalid]="invalid()"
        >
          @if (selectedItem() != null) {
            {{ selectedItem().label }}
          }
        </span>

        <label
          [for]="inputId"
          class="pointer-events-none absolute inset-s-11 top-4 origin-left -translate-y-3 
                scale-75 transform text-sm duration-200
                peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100
                peer-focus:-translate-y-3 peer-focus:scale-75 text-dark dark:text-white"
          [class.requ]="required()"
          >{{ label() }}
        </label>

        <span
          class="cursor-pointer  absolute inset-y-0 inset-e-0 flex items-center pe-3.5 
                      space-x-2"
        >
          @if (value() != null) {
            <i class="bx bx-x cursor-pointer" (click)="clear()"></i>
          }
          <i class="bx bx-chevron-down"></i>
        </span>
      </div>

      <!-- dropdown -->
      <div
        tabindex="-1"
        class="dropdown-content flex-col w-full bg-base-100 rounded-box z-50 max-h-52 overflow-auto p-2 
        shadow-sm"
      >
        <div class="input w-full mb-2">
          <i class="bx bx-search text-base-content"></i>
          <input
            type="text"
            placeholder="Rechercher"
            [value]="filter"
            (input)="filter = $event.target.value"
            (keyup)="search()"
          />
          <i class="bx bx-x cursor-pointer" (click)="resetSearch()"></i>
        </div>

        @for (item of countries(); track $index) {
          <button
            type="button"
            class="btn w-full"
            [class]="item.value == value() ? 'btn-outline btn-primary' : 'btn-ghost'"
            (click)="onSelect($event, item)"
            FocusRemover
          >
            <div class="flex flex-row justify-between w-full">
              <div class="flex items-center space-x-2">
                <i [class]="'flag flag-xs flag-country-' + item.value"></i>
                <span>{{ item.label }}</span>
              </div>
              <div class="flex items-center">
                @if (item.value == value()) {
                  <i class="bx bx-check"></i>
                }
              </div>
            </div>
          </button>
        }
      </div>
    </div>
  `,
})
export class DaisyCountrySelectInput implements FormValueControl<string | null>, OnInit {
  value = model<string | null>(null);
  label = input<string>('');
  invalid = input<boolean>(false);
  required = input<boolean>(false);

  countries = signal<any[]>([]);

  selectedItem = signal<any>(null);
  inputId: string = uniqueString();

  filter: string | null = null;

  constructor(private countriesService: CountriesService) {
    this.countries.set(environment.countries);
  }

  ngOnInit(): void {
    if (this.value() != null) {
      this.selectedItem.set(this.countriesService.getCountryObject(this.value()!));
    }
  }

  clear() {
    this.value.set(null);
    this.selectedItem.set(null);
  }

  onSelect(event: Event, item: any) {
    this.value.set(item.value);
    this.selectedItem.set(item);
    (event.target as HTMLElement).scrollTo();
  }

  search() {
    if (this.filter != null && this.filter.length > 0) {
      this.filterList(this.filter);
    } else {
      this.countries.set(environment.countries);
    }
  }

  filterList(toSearch: string) {
    this.countries.set(environment.countries);
    this.countries.set(
      lod.filter(this.countries(), function (o) {
        return o.label.toLowerCase().includes(toSearch);
      }),
    );
  }

  resetSearch() {
    this.countries.set(environment.countries);
    this.filter = null;
  }
}
