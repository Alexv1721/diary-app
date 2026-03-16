import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewDiary } from './view-diary';

describe('ViewDiary', () => {
  let component: ViewDiary;
  let fixture: ComponentFixture<ViewDiary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewDiary],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewDiary);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
