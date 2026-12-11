import { Component, input, output } from '@angular/core';

export interface SubjectMark {
  subject: string;
  score: number;
}

@Component({
  selector: 'app-marks-editor',
  template: `
    @for (mark of marks(); track mark.subject) {
      <div class="mark-row">
        <strong>{{ mark.subject }}</strong>

        <div class="controls">
          <button
            type="button"
            [disabled]="mark.score <= 0"
            [attr.aria-label]="'Decrease ' + mark.subject + ' marks'"
            (click)="updateMark(mark.subject, -1)"
          >−</button>

          <span class="score">{{ mark.score }}</span>

          <button
            type="button"
            [disabled]="mark.score >= 100"
            [attr.aria-label]="'Increase ' + mark.subject + ' marks'"
            (click)="updateMark(mark.subject, 1)"
          >+</button>
        </div>
      </div>
    }

    <button type="button" class="reset" (click)="resetMarks.emit()">
      Reset Marks
    </button>
  `,
  styles: `
    :host {
      display: block;
      font-size: 13px;
    }

    .mark-row,
    .controls {
      display: flex;
      align-items: center;
    }

    .mark-row {
      justify-content: space-between;
      margin-bottom: 6px;
    }

    .controls {
      gap: 6px;
    }

    .score {
      min-width: 24px;
      text-align: center;
      font-variant-numeric: tabular-nums;
    }

    button {
      background: #fff;
      border: 1px solid #e6e9eb;
      border-radius: 999px;
      color: inherit;
      cursor: pointer;
      font: inherit;
    }

    .controls button {
      width: 24px;
      height: 24px;
      padding: 0;
    }

    button:hover:not(:disabled) {
      background: #f1f4f6;
    }

    button:disabled {
      opacity: 0.4;
      cursor: default;
    }

    .reset {
      width: 100%;
      margin-top: 4px;
      padding: 5px 12px;
    }
  `,
})
export class MarksEditor {
  readonly marks = input.required<readonly SubjectMark[]>();
  readonly marksChange = output<readonly SubjectMark[]>();
  readonly resetMarks = output<void>();

  updateMark(subject: string, change: number) {
    const updatedMarks = this.marks().map(mark =>
      mark.subject === subject
        ? { ...mark, score: Math.max(0, Math.min(100, mark.score + change)) }
        : mark
    );

    this.marksChange.emit(updatedMarks);
  }
}