import { Component, input, OnInit, output, signal } from '@angular/core';

@Component({
  selector: 'n-swap',
  imports: [],
  template: `
    <label
      class="daisy-btn btn-circle swap swap-rotate"
      [class]="variant() != null ? 'btn-' + variant() : ''"
    >
      <!-- this hidden checkbox controls the state -->
      <input type="checkbox" [checked]="initalValue()" (change)="toggle()" />

      <!-- hamburger icon -->
      <i [class]="'swap-off fill-current bx bx-' + iconOff()"></i>

      <!-- close icon -->
      <i [class]="'swap-on fill-current bx bx-' + iconOn()"></i>
    </label>
  `,
})
export class DaisySwap implements OnInit {
  iconOff = input.required<string>();
  iconOn = input.required<string>();
  initalValue = input<boolean>(false);
  variant = input<string | null>(null);
  onSwap = output<boolean>();

  swapValue = signal<boolean>(false);

  ngOnInit(): void {
    this.swapValue.set(this.initalValue());
  }

  toggle() {
    this.swapValue.update((value) => !value);
    this.onSwap.emit(this.swapValue());
  }
}
