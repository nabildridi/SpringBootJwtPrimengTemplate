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
import uniqueString from '../services/utils/unique-string';
import * as lod from 'remeda';
import { Overlay, OverlayModule } from '@angular/cdk/overlay';
import { ListsService } from '../services/utils/lists-service';
import { ResizedDirective } from '../directives/resized.directive';
import { ResizedEvent } from '../directives/resized.event';

@Component({
  selector: 'n-grouped-select',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [OverlayModule, ResizedDirective],
  template: `
    <div class="w-full" (resized)="onResized($event)">
      <button
        type="button"
        class="w-full h-14 group relative rounded-md border border-base-200
             bg-white dark:bg-base-300
             pr-2 pl-2 
             focus:border-primary hover:border-primary"
        (click)="isOpen.update((isOpen) => !isOpen)"
        cdkOverlayOrigin
        #origin="cdkOverlayOrigin"
        [ariaInvalid]="invalid()"
      >
        <div class="relative z-10 flex items-center gap-2">
          <div class="p-1">
            <i [class]="'bx bx-' + icon()"></i>
          </div>
          <div class="flex-1 text-left">
            <p class="text-xs text-dark dark:text-white" [class.requ]="required()">{{ label() }}</p>
            <p class="text-lg">
              @if (selectedItem() != null) {
                {{ selectedItem().label }}
              }
            </p>
          </div>
          <div class="space-x-2">
            @if (value() != null) {
              <i class="bx bx-x cursor-pointer" (click)="clear()"></i>
            }
            <i [class]="isOpen() ? 'bx bx-chevron-up' : 'bx bx-chevron-down'"></i>
          </div>
        </div>
      </button>

      <!-- dropdown -->
      <ng-template
        cdkConnectedOverlay
        [cdkConnectedOverlayOrigin]="origin"
        [cdkConnectedOverlayOpen]="isOpen()"
        (detach)="isOpen.set(false)"
        [cdkConnectedOverlayScrollStrategy]="scrollStrategy"
        (overlayOutsideClick)="isOpen.set(false)"
      >
        <div
          class="flex flex-col bg-base-100 rounded-box max-h-52 overflow-auto p-2 
        shadow-sm"
          [style.width]="overlayWidth() + 'px'"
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

          @for (group of displayList(); track $index) {
            <div class="pb-1 pt-2  w-full text-primary font-semibold">
              {{ group.label }}
            </div>

            @for (item of group.items; track $index) {
              <button
                type="button"
                class="btn w-full"
                [class]="item.value == value() ? 'btn-outline btn-primary' : 'btn-ghost'"
                (click)="onSelect($event, item)"
              >
                <div class="flex flex-row justify-between w-full">
                  <div class="flex items-center">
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
          }
        </div>
      </ng-template>
    </div>
  `,
})
export class DaisyGroupedSelect implements FormValueControl<string | null>, OnInit {
  value = model<string | null>(null);
  items = input<any[]>([]);
  listId = input<string | null>(null);
  label = input<string>('');
  icon = input<string | null>(null);
  invalid = input<boolean>(false);
  required = input<boolean>(false);

  selectedItem = signal<any>(null);

  inputId: string = uniqueString();

  sourceList = signal<any[]>([]);
  displayList = signal<any[]>([]);
  filter: string | null = null;

  isOpen = signal(false);
  overlayWidth = signal<number>(0);

  scrollStrategy;

  constructor(
    private listsService: ListsService,
    private overlay: Overlay,
  ) {
    this.scrollStrategy = this.overlay.scrollStrategies.close();
  }

  ngOnInit(): void {
    if (this.listId() != null) {
      this.sourceList.set(this.listsService.getList(this.listId()!));
    }
    if (this.items() != null) {
      this.sourceList.set(this.items());
    }

    if (this.value() != null) {
      for (let group of this.sourceList()) {
        let itemsToFind = lod.find(group.items, (n) => n.value === this.value());
        if (itemsToFind != null) {
          this.selectedItem.set(itemsToFind);
          break;
        }
      }
    }

    this.displayList.set(this.sourceList());
  }

  clear() {
    this.value.set(null);
    this.selectedItem.set(null);
  }

  onSelect(event: Event, item: any) {
    this.value.set(item.value);
    this.selectedItem.set(item);
    (event.target as HTMLElement).scrollTo();
    this.isOpen.set(false);
  }

  search() {
    if (this.filter != null && this.filter.length > 0) {
      this.filterList(this.filter);
    } else {
      this.displayList.set(this.sourceList());
    }
  }

  filterList(toSearch: string) {
    let source = lod.clone(this.sourceList());
    let resultArray: any[] = [];
    for (let group of source) {
      let result = lod.filter(group.items, function (o) {
        return o.label.toLowerCase().includes(toSearch);
      });

      if (result != null && result.length > 0) {
        group.items = result;
        resultArray.push(group);
      }
    }

    this.displayList.set(lod.clone(resultArray));
  }

  resetSearch() {
    this.displayList.set(lod.clone(this.sourceList()));
    this.filter = null;
  }

  onResized(event: ResizedEvent): void {
    const { width, height } = event.newRect;
    this.overlayWidth.set(width);
  }
}
