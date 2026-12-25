import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AcccessDenied } from './acccess-denied';

describe('AcccessDenied', () => {
  let component: AcccessDenied;
  let fixture: ComponentFixture<AcccessDenied>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcccessDenied],
    }).compileComponents();

    fixture = TestBed.createComponent(AcccessDenied);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
