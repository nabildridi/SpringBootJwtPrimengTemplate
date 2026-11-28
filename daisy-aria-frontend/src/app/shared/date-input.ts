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
import { v4 as uuidv4 } from 'uuid';
import {
  type CalendarDate,
  getLocalTimeZone,
  fromDate,
  toCalendarDate,
} from '@internationalized/date';
import {
  ForCalendar,
  ForCalendarCell,
  ForCalendarGrid,
  ForCalendarGridHeader,
  ForCalendarHeading,
  ForCalendarNextButton,
  ForCalendarPrevButton,
} from 'forty-cdk/calendar';
import {
  ForDatePicker,
  ForDatePickerContent,
  ForDatePickerTrigger,
  ForDatePickerValue,
} from 'forty-cdk/date-picker';
import { provideInternationalizedDateAdapter } from 'forty-cdk/internationalized-date';

@Component({
  selector: 'n-date',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [
    ForDatePicker,
    ForDatePickerTrigger,
    ForDatePickerValue,
    ForDatePickerContent,
    ForCalendar,
    ForCalendarHeading,
    ForCalendarPrevButton,
    ForCalendarNextButton,
    ForCalendarGrid,
    ForCalendarGridHeader,
    ForCalendarCell,
  ],
  providers: [...provideInternationalizedDateAdapter()],
  template: `
    <div forDatePicker #picker="forDatePicker" (valueChange)="OnPick($event)" [(value)]="date">
      <div forDatePickerTrigger class="relative w-full">
        <span class="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3.5">
          <i [class]="'bx bx-' + icon()"></i>
        </span>

        <span
          forDatePickerValue
          [id]="inputId"
          [ariaInvalid]="invalid()"
          class="peer block h-14 w-full appearance-none rounded-md border border-base-200 bg-base-100
             px-3 ps-11 pe-11 pb-2.5 pt-6 text-sm 
             focus:border-primary focus:outline-none focus:ring-0 hover:border-primary
             "
        >
        </span>

        <label
          [for]="inputId"
          class="pointer-events-none absolute start-11 top-4 z-10 origin-[0] -translate-y-3 scale-75 transform text-sm 
             duration-200
             peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100
             peer-focus:-translate-y-3 peer-focus:scale-75 text-dark dark:text-white"
          [class.requ]="required()"
          >{{ label() }}
        </label>

        <span class="cursor-pointer  absolute inset-y-0 end-0 flex items-center pe-3.5 space-x-2">
          @if (value() != null) {
            <i class="bx bx-x cursor-pointer" (click)="clear()"></i>
          }
          <i class="date-picker-chevron bx bx-chevron-down"></i>
        </span>
      </div>

      @if (picker.open()) {
        <div forDatePickerContent class="date-picker-popover" animate.enter="date-picker-pop-in">
          <div forCalendar class="date-picker-cal" [(value)]="date">
            <header class="date-picker-head">
              <button forCalendarPrevButton class="date-picker-nav" [ariaLabel]="'Previous month'">
                <i class="bx bx-chevron-left"></i>
              </button>
              <h2 forCalendarHeading #heading="forCalendarHeading" class="date-picker-title">
                {{ heading.label() }}
              </h2>
              <button forCalendarNextButton class="date-picker-nav" [ariaLabel]="'Next month'">
                <i class="bx bx-chevron-right"></i>
              </button>
            </header>

            <table forCalendarGrid #grid="forCalendarGrid" class="date-picker-grid">
              <thead forCalendarGridHeader>
                <tr>
                  @for (day of grid.weekDays(); track day.key) {
                    <th scope="col" class="date-picker-weekday" [attr.aria-label]="day.long">
                      {{ day.narrow }}
                    </th>
                  }
                </tr>
              </thead>
              <tbody>
                @for (week of grid.weeks(); track week.key) {
                  <tr>
                    @for (cell of week.days; track cell.key) {
                      <td forCalendarCell class="date-picker-cell" [date]="cell.date">
                        {{ cell.label }}
                      </td>
                    }
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      }
    </div>
  `,
})
export class DaisyDateInput implements FormValueControl<Date | null>, OnInit {
  value = model<Date | null>(null);
  label = input<string>('');
  invalid = input<boolean>(false);
  required = input<boolean>(false);

  icon = input<string | null>(null);

  inputId: string = uuidv4();

  date = signal<CalendarDate | null>(null);

  ngOnInit(): void {
    if (this.value() != null) {
      let zoned = fromDate(this.value()!, getLocalTimeZone());
      this.date.set(toCalendarDate(zoned));
    } else {
      this.date.set(null);
    }
  }

  clear() {
    this.value.set(null);
    this.date.set(null);
  }

  OnPick(event: any) {
    this.value.set(event.toDate(getLocalTimeZone()));
  }
}
