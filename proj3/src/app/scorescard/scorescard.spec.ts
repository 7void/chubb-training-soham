import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Scorescard } from './scorescard';

describe('Scorescard', () => {
  let component: Scorescard;
  let fixture: ComponentFixture<Scorescard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Scorescard],
    }).compileComponents();

    fixture = TestBed.createComponent(Scorescard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
