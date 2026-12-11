import { TestBed } from '@angular/core/testing';
import { Calculator } from './calculator';

describe('Calculator', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Calculator],
    }).compileComponents();
  });

  it('uses the calculator service when an operation button is clicked', async () => {
    const fixture = TestBed.createComponent(Calculator);
    await fixture.whenStable();

    const cases = [
      { button: 'Add', result: '7' },
      { button: 'Multiply', result: '12' },
      { button: 'Divide', result: '0.75' },
      { button: 'Subtract', result: '-1' },
    ];

    for (const testCase of cases) {
      const compiled = fixture.nativeElement as HTMLElement;
      const button = Array.from(compiled.querySelectorAll('button'))
        .find((element) => element.textContent?.trim() === testCase.button);

      expect(button).toBeTruthy();
      button?.click();
      fixture.detectChanges();

      expect(compiled.querySelector('[aria-live="polite"]')?.textContent)
        .toContain(testCase.result);
    }
  });
});
