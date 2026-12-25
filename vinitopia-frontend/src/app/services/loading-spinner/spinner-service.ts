import { Service, signal } from '@angular/core';

@Service()
export class SpinnerService {
  public loading = signal<boolean>(false);

  public show() {
    this.loading.set(true);
  }

  public hide() {
    this.loading.set(false);
  }
}
