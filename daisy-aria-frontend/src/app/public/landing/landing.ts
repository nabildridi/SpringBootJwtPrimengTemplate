import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppLogoText } from '../../layout/app.logo.text';
import { LayoutService } from '../../services/layout/layout.service';
import { DialogService } from '../../services/dialog/dialog.service';
import { DaisyContentModal } from '../../private/daisy-content-modal/daisy-content-modal';

@Component({
  imports: [RouterLink, AppLogoText],
  selector: 'app-landing',
  styleUrl: './landing.css',
  templateUrl: './landing.html',
})
export class Landing {
  constructor(
    public layoutService: LayoutService,
    private dialogService: DialogService,
  ) {}

  toggleDarkMode() {
    this.layoutService.toggleDarkMode();
  }

  openDialog() {
    console.log('Opening dialog with custom content');
    let dialogRef = this.dialogService.open(DaisyContentModal, {
      userName: 'nabil',
      userId: 99,
    });

    dialogRef.closed.subscribe((result) => {
      console.log(result);
    });
  }
}
