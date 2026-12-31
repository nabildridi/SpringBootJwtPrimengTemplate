import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  input,
  model,
  signal,
  ViewChild,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import uniqueString from '../services/utils/unique-string';
import { Calendar, Options } from 'vanilla-calendar-pro';
import { Overlay, OverlayModule } from '@angular/cdk/overlay';
import { ResizedDirective } from '../directives/resized.directive';
import { ResizedEvent } from '../directives/resized.event';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'n-date',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [OverlayModule, ResizedDirective, CommonModule],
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
              @if (value() != null) {
                {{ value() | date: 'longDate' }}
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
          <div #calendarEl></div>
        </div>
      </ng-template>
    </div>
  `,
})
export class DaisyDateInput implements FormValueControl<Date | null>, AfterViewInit {
  value = model<Date | null>(null);
  label = input<string>('');
  invalid = input<boolean>(false);
  required = input<boolean>(false);

  icon = input<string | null>(null);

  inputId: string = uniqueString();

  isOpen = signal(false);
  overlayWidth = signal<number>(0);

  scrollStrategy;

  calendar!: Calendar;

  @ViewChild('calendarEl') set calendarEl(ref: ElementRef<HTMLElement> | undefined) {
    if (ref) {
      this.calendar = new Calendar(ref.nativeElement, {
        type: 'default',
        onClickDate: (self) => this.OnPick(self.context.selectedDates),
      });
      this.calendar.init();
    }
  }

  constructor(private overlay: Overlay) {
    this.scrollStrategy = this.overlay.scrollStrategies.close();
  }

  ngAfterViewInit(): void {}

  OnPick(dates: string[]) {
    this.value.set(new Date(dates[0]));
    this.isOpen.set(false);
  }

  clear() {
    this.value.set(null);
  }

  onResized(event: ResizedEvent): void {
    const { width, height } = event.newRect;
    this.overlayWidth.set(width);
  }
}
