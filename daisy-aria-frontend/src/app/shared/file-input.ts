import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  input,
  model,
  signal,
  viewChild,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import uniqueString from '../services/utils/unique-string';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'n-file-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `
    <div class="flex flex-col items-center p-6  bg-base-100 space-y-4 rounded-lg">
      <div class="leading-none text-xl font-bold">{{ label() }}</div>

      <div class="flex items-center content-center">
        <!-- Start Drop Zone -->
        <div
          class="relative flex flex-col p-4 bg-base-100 space-y-4 
          outline-base-300 outline-2 -outline-offset-4 outline-dashed rounded-2xl 
          items-center justify-center"
        >
          <input
            #fileInput
            type="file"
            (change)="onFile($event)"
            [accept]="allowedFileTypes"
            class="absolute w-full h-full cursor-pointer opacity-0 top-0 left-0"
          />

          <span>
            <i class="bx bx-cloud text-5xl"></i>
          </span>

          <p class="text-center text-base">
            Drag and drop file here to upload. <br />
            (PNG, JPG, SVG)
          </p>

          <button type="button" (click)="fileInput.click()" class="daisy-btn btn-success">
            Browse File
          </button>
        </div>
        <!-- End Drop Zone -->
      </div>

      <!-- Start Preview Image -->
      <div class="flex w-full">
        @if (value() != null) {
          <div role="alert" class="alert border-2 border-success w-full">
            <div class="size-16 aspect-video overflow-hidden rounded-lg ">
              <img [src]="preview()" alt="Aperçu" class="h-full w-full object-cover" />
            </div>
            <div>
              <h3 class="font-bold">{{ value()!.name }}</h3>
              <div class="text-xs">{{ sizeLabel(value()!.size) }}</div>
            </div>
            <button type="button" class="btn btn-square">
              <i class="bx bx-x" (click)="clear()"></i>
            </button>
          </div>
        }
      </div>
      <!-- End Preview Image -->
    </div>
  `,
})
export class DaisyFileInput implements FormValueControl<File | null> {
  value = model<File | null>(null);
  label = input<string>('');
  invalid = input<boolean>(false);
  required = input<boolean>(false);
  icon = input<string | null>(null);

  inputId: string = uniqueString();
  preview = signal<string | ArrayBuffer | null>('');

  fileInput = viewChild<ElementRef<HTMLInputElement>>('fileInput');
  allowedFileTypes = ['image/jpeg', 'image/png', 'image/svg+xml'];

  protected onFile(event: any): void {
    const file = event.target.files[0] as File;

    if (this.allowedFileTypes.indexOf(file?.type) === -1) {
      this.clear();
      return;
    }

    this.value.set(file);
    this.imageToUrl(file);
  }

  protected sizeLabel(bytes: number): string {
    if (bytes < 1024) {
      return `${bytes} B`;
    }
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  protected clear() {
    this.value.set(null);
    this.preview.set(null);

    if (this.fileInput && this.fileInput()!.nativeElement) {
      this.fileInput()!.nativeElement!.value = '';
    }
  }

  protected imageToUrl(file: File) {
    const reader = new FileReader();

    reader.onload = (e) => {
      // convert image file to base64 string
      this.preview.set(reader.result);
    };

    reader.readAsDataURL(file);
  }
}
