import { Component, input, model, OnInit, signal } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import * as lod from 'remeda';
import {
  CdkDrag,
  CdkDragDrop,
  CdkDropList,
  moveItemInArray,
  transferArrayItem,
} from '@angular/cdk/drag-drop';

@Component({
  selector: 'n-pick-list',
  imports: [CdkDropList, CdkDrag],
  template: `
    <fieldset class="fieldset  border-base-300 rounded-box w-full border-2 p-4">
      <legend class="fieldset-legend" [class.requ]="required()">{{ label() }}</legend>

      <div class="flex w-full">
        <div class="card bg-base-300 rounded-box w-6/12 place-items-center">
          <div class="flex flex-row flex-wrap gap-2 m-1">
            @for (sourceItem of sourceList(); track $index) {
              <div class="badge badge-primary cursor-pointer" (click)="addToTarget($index)">
                <i class="bx bx-finger-touch"></i>
                {{ sourceItem.label }}
              </div>
            }
          </div>
        </div>
        <div class="divider divider-horizontal w-1/12"><i class="bx bx-arrow-left-right"></i></div>
        <div class="card bg-base-300 rounded-box w-5/12">
          <div cdkDropList (cdkDropListDropped)="onDrop($event)" class="drag-list flex-col">
            @for (targetItem of targetList(); track targetItem.value) {
              <div cdkDrag class="drag-box m-2 p-2 rounded-box border ">
                <div class="flex w-full justify-between item cursor-grabbing">
                  <div class="flex items-center space-x-3 ">
                    <span aria-hidden="true" class="text-base font-bold">⠿</span>

                    <span class="text-base font-bold">{{ $index + 1 }}</span>

                    <span class="text-base font-bold">{{ targetItem.label }}</span>
                  </div>
                  <div class="flex">
                    <button
                      type="button"
                      class="daisy-btn btn-circle"
                      (click)="returnItemToSource($index)"
                    >
                      <i class="bx bx-x"></i>
                    </button>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </fieldset>
  `,
  styles: `
    .cdk-drag-preview {
      border: 2px dashed green;
      box-sizing: border-box;
      border-radius: 4px;
      box-shadow:
        0 5px 5px -3px rgba(0, 0, 0, 0.2),
        0 8px 10px 1px rgba(0, 0, 0, 0.14),
        0 3px 14px 2px rgba(0, 0, 0, 0.12);
    }

    .cdk-drag-placeholder {
      opacity: 0;
    }

    .cdk-drag-animating {
      transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);
    }

    .drag-list.cdk-drop-list-dragging .drag-box:not(.cdk-drag-placeholder) {
      transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);
    }
  `,
})
export class DaisyPickList implements FormValueControl<string[] | null>, OnInit {
  value = model<string[] | null>(null);
  label = input<string>('');
  listItems = input<any[] | null>(null);
  invalid = input<boolean>(false);
  required = input<boolean>(false);

  sourceList = signal<any[]>([]);
  targetList = signal<any[]>([]);

  protected onDrop(event: CdkDragDrop<string[]>): void {
    this.targetList.update((targets) => {
      moveItemInArray(targets, event.previousIndex, event.currentIndex);
      return targets;
    });
  }

  ngOnInit(): void {
    this.sourceList.set(this.listItems()!);
    if (this.value() != null && this.value()!.length > 0) {
      for (let selected of this.value()!) {
        //find item in source
        let itemToMove = lod.find(this.sourceList(), function (o) {
          return o.value === selected;
        });
        if (itemToMove != null) {
          this.targetList.update((list) => [...list, itemToMove]);

          let itemsToStay = lod.filter(this.sourceList(), function (o) {
            return o.value !== selected;
          });

          if (itemsToStay != null && itemsToStay.length > 0) {
            this.sourceList.set(itemsToStay);
          }
        }
      }
    }
  }

  returnItemToSource(index: number) {
    let itemToMove = this.targetList()[index];
    this.targetList.update((list) => list.filter((c, i) => i !== index));
    this.sourceList.update((list) => [...list, itemToMove]);
    this.sourceList.update((list) => list.sort((a, b) => a.label.localeCompare(b.label)));
    this.updateModel();
  }

  addToTarget(index: number) {
    let itemToMove = this.sourceList()[index];
    this.sourceList.update((list) => list.filter((c, i) => i !== index));
    this.targetList.update((list) => [...list, itemToMove]);
    this.updateModel();
  }

  updateModel() {
    this.value.set([]);
    for (let item of this.targetList()!) {
      this.value.update((list) => [...list!, item.value]);
    }
  }
}
