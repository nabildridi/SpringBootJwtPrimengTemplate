import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppLogoText } from '../../layout/app.logo.text';
import { LayoutService } from '../../services/layout/layout.service';
import { ConfirmData, ConfirmService } from '../../services/confirm/confirm-service';
import { DaisySwap } from '../../shared/swap';
import { DaisyRadial } from '../../shared/radial-progress';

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
  ) {}

  toggleDarkMode() {
    this.layoutService.toggleDarkMode();
  }

  openDialog() {
    let confirmTexts: ConfirmData = {
      title: 'Effacer compte?',
      message: 'cet action is permanent and cannot be undone.',
      confirmText: 'Confirmer',
      cancelText: 'Annuler',
    };

    let dialogRef = this.confirmService.open(confirmTexts);

    dialogRef.closed.subscribe((result) => {
      console.log(result);
    });
  }
}
