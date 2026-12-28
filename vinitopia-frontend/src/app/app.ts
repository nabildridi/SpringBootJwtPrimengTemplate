import { AfterViewInit, Component, effect, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SignalsService } from './services/signals/signals.service';
import { LayoutService } from './services/layout/layout.service';
import { SpinnerService } from './services/loading-spinner/spinner-service';

@Component({
  imports: [RouterOutlet, CommonModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit, AfterViewInit {
  uiBlocked = signal<boolean>(false);

  constructor(
    private signalsService: SignalsService,
    public spinnerService: SpinnerService,
    private layoutService: LayoutService,
  ) {
    layoutService.init();
    effect(() => {
      this.update(this.signalsService.pendingRequests());
    });
  }
  ngAfterViewInit(): void {}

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
