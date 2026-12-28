import {
  ApplicationRef,
  createComponent,
  EnvironmentInjector,
  inject,
  PLATFORM_ID,
  Service,
  signal,
} from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { JtToasterComponent } from '../../shared/jt-toaster.component';

export type JtToastKind = 'success' | 'info' | 'error';

export interface JtToast {
  id: number;
  kind: JtToastKind;
  message: string;
  title: string;
}

@Service()
export class ToastService {
  private readonly appRef = inject(ApplicationRef);
  private readonly injector = inject(EnvironmentInjector);
  private readonly document = inject(DOCUMENT);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private nextId = 1;
  private mounted = false;

  /** Toasts on screen, oldest first (the toaster reads it). */
  readonly toasts = signal<JtToast[]>([]);
  /** At most this many at once; the oldest goes first. */
  max = 3;

  showSuccess(message: string) {
    return this.show('success', 'Succès', message, 10000);
  }

  showInfo(message: string) {
    return this.show('info', 'Info', message, 10000);
  }

  showError(message: string) {
    return this.show('error', 'Erreur', message, 10000);
  }

  show(kind: JtToastKind, title: string, message: string, duration: number) {
    const id = this.nextId++;
    this.toasts.update((list) => [...list, { id, kind, message, title }].slice(-this.max));
    this.mount();
    if (duration > 0 && this.browser) {
      setTimeout(() => this.dismiss(id), duration);
    }
  }

  dismiss(id: number): void {
    this.toasts.update((list) => list.filter((toast) => toast.id !== id));
  }

  private mount(): void {
    if (this.mounted || !this.browser) {
      return;
    }
    this.mounted = true;
    const ref = createComponent(JtToasterComponent, { environmentInjector: this.injector });
    this.appRef.attachView(ref.hostView);
    this.document.body.appendChild(ref.location.nativeElement);
  }
}
