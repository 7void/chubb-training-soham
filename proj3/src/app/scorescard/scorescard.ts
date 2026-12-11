import { Component, computed, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { MarksEditor, SubjectMark } from './marks-editor';

@Component({
  selector: 'app-scorescard',
  imports: [DecimalPipe, MarksEditor],
  templateUrl: './scorescard.html',
  styleUrl: './scorescard.css',
})
export class Scorescard {
  readonly studentName = 'Arjun Kumar';

  readonly initialMarks: readonly SubjectMark[] = [
    { subject: 'Mathematics', score: 75 },
    { subject: 'Science', score: 80 },
    { subject: 'English', score: 85 },
  ];

  readonly marks = signal(this.initialMarks);

  readonly totalMarks = computed(() =>
    this.marks().reduce((total, mark) => total + mark.score, 0)
  );

  readonly maximumMarks = computed(() => this.marks().length * 100);

  readonly percentage = computed(() =>
    (this.totalMarks() / this.maximumMarks()) * 100
  );

  readonly passed = computed(() =>
    this.marks().every(mark => mark.score >= 40)
  );
}