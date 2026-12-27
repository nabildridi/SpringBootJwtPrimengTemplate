import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppLogoText } from '../../layout/app.logo.text';
import { LayoutService } from '../../services/layout/layout.service';
import { ConfirmData, ConfirmService } from '../../services/confirm/confirm-service';
import { DaisySwap } from '../../shared/swap';
import { DaisyRadial } from '../../shared/radial-progress';
import { JtToastService } from '../../shared/toast/jt-toast.service';

@Component({
  imports: [RouterLink, AppLogoText, DaisySwap],
  selector: 'app-landing',
  styleUrl: './landing.css',
  templateUrl: './landing.html',
})
export class Landing {
  constructor(
    public layoutService: LayoutService,
    private confirmService: ConfirmService,
    private jtToastService: JtToastService,
  ) {}

  toggleDarkMode() {
    this.layoutService.toggleDarkMode();
  }

  openDialog() {
    this.jtToastService.error('all ok' + Date.now(), 'nonon');
  }
}
