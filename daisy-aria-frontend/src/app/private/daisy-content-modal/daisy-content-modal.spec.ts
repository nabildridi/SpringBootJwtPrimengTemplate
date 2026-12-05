import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DaisyContentModal } from './daisy-content-modal';

describe('DaisyContentModal', () => {
  let component: DaisyContentModal;
  let fixture: ComponentFixture<DaisyContentModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DaisyContentModal],
    }).compileComponents();

    fixture = TestBed.createComponent(DaisyContentModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
