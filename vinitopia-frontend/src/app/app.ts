import {
  AfterViewInit,
  Component,
  effect,
  OnInit,
  signal,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SignalsService } from './services/signals/signals.service';
import { LayoutService } from './services/layout/layout.service';
import {
  ForToastClose,
  ForToastDescription,
  ForToastTemplateContext,
  ForToastTitle,
  ForToastViewport,
} from 'forty-cdk/toast';
import { ToastService } from './services/toast/toast.service';
import { SpinnerService } from './services/loading-spinner/spinner-service';

@Component({
  imports: [
    RouterOutlet,
    CommonModule,
    ForToastViewport,
    ForToastTitle,
    ForToastDescription,
    ForToastClose,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit, AfterViewInit {
  @ViewChild('toastTpl') toastTpl!: TemplateRef<ForToastTemplateContext<any>>;

  uiBlocked = signal<boolean>(false);

  constructor(
    private signalsService: SignalsService,
    public spinnerService: SpinnerService,
    private layoutService: LayoutService,
    private toastService: ToastService,
  ) {
    layoutService.init();
    effect(() => {
      this.update(this.signalsService.pendingRequests());
    });
  }
  ngAfterViewInit(): void {
    this.toastService.setToastTeample(this.toastTpl);
  }

  ngOnInit() {}

  update(httpCount: number) {
    if (httpCount > 0 && this.uiBlocked() == false) {
      this.uiBlocked.set(true);
    }

    if (httpCount == 0 && this.uiBlocked() == true) {
      this.uiBlocked.set(false);
    }

    if (this.uiBlocked() == true) {
      this.spinnerService.show();
    } else {
      this.spinnerService.hide();
    }
  }
}
