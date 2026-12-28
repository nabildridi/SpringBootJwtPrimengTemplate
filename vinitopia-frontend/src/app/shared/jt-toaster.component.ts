import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { JtToastKind, ToastService } from '../services/toast/toast.service';

const ICONS = { success: 'check-circle', info: 'info-circle', error: 'cross-circle' } as const;

/** Where the toasts show — added by JtToastService itself. Errors are announced assertively, the rest politely. */
@Component({
  selector: 'jt-toaster',
  imports: [NgTemplateOutlet],
  template: `
    <div class="app-toaster-region" role="status" aria-live="polite">
      @for (toast of polite(); track toast.id) {
        <ng-container [ngTemplateOutlet]="item" [ngTemplateOutletContext]="{ $implicit: toast }" />
      }
    </div>
    <ng-template #item let-toast>
      <div class="app-toast">
        <div role="alert" [class]="'toast-' + toast.kind">
          <i [class]="'bx bx-' + iconOf(toast.kind)"></i>
          <div>
            <h3 class="font-bold">{{ toast.title }}</h3>
            <div class="text-sm">{{ toast.message }}</div>
          </div>
          <button type="button" class="btn btn-sm" (click)="service.dismiss(toast.id)">
            <i class="bx bx-x"></i>
          </button>
        </div>
      </div>
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'app-toast-viewport' },
})
export class JtToasterComponent {
  protected readonly service = inject(ToastService);
  protected iconOf(kind: JtToastKind): string {
    return ICONS[kind];
  }
  protected readonly polite = computed(() => this.service.toasts());
}
