import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Product } from '../../../core/models/product.model';
import { ReviewService } from '../../../core/services/review.service';

@Component({
  selector: 'app-review-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './review-dialog.component.html',
  styleUrls: ['./review-dialog.component.css'],
})
export class ReviewDialogComponent implements OnInit {
  rating: number = 0;
  hoverRating: number = 0;
  comment: string = '';

  constructor(
    public dialogRef: MatDialogRef<ReviewDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: {
      product: Product;
      existingReview?: { rating: number; comment?: string; }
    },
    private reviewService: ReviewService
  ) {}

  ngOnInit() {
    // Clear any stored state
    this.rating = 0;
    this.hoverRating = 0;
    this.comment = '';
  }

  setRating(value: number) {
    this.rating = value;
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSubmit(): void {
    if (this.rating) {
      this.dialogRef.close({
        rating: this.rating,
        comment: this.comment
      });
    }
  }
} 