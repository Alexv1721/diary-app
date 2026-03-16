import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddDiary } from './add-diary';

describe('AddDiary', () => {
  let component: AddDiary;
  let fixture: ComponentFixture<AddDiary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddDiary],
    }).compileComponents();

    fixture = TestBed.createComponent(AddDiary);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
