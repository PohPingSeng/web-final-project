import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { StarRatingComponent } from '../star-rating/star-rating.component';
import { Product } from '../../../core/models/product.model';
import { Review } from '../../../core/services/review.service';

interface RatingStats {
  rating: number;
  count: number;
  percentage: number;
}

@Component({
  selector: 'app-review-list-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    StarRatingComponent
  ],
  templateUrl: './review-list-dialog.component.html',
  styleUrls: [`./review-list-dialog.component.css`],
})
export class ReviewListDialogComponent implements OnInit {
  averageRating: number = 0;
  ratingStats: RatingStats[] = [];

  constructor(
    public dialogRef: MatDialogRef<ReviewListDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: {
      product: Product,
      reviews: Review[]
    }
  ) {}

  ngOnInit() {
    this.calculateRatingStats();
  }

  calculateRatingStats() {
    // Initialize counts for each rating
    const ratingCounts = new Map<number, number>();
    for (let i = 1; i <= 5; i++) {
      ratingCounts.set(i, 0);
    }

    // Count reviews for each rating
    let totalRating = 0;
    this.data.reviews.forEach(review => {
      const count = ratingCounts.get(review.rating) || 0;
      ratingCounts.set(review.rating, count + 1);
      totalRating += review.rating;
    });

    // Calculate average rating
    this.averageRating = this.data.reviews.length > 0 
      ? totalRating / this.data.reviews.length 
      : 0;

    // Calculate percentages and create stats array
    const maxCount = Math.max(...Array.from(ratingCounts.values()));
    this.ratingStats = Array.from(ratingCounts.entries())
      .map(([rating, count]) => ({
        rating,
        count,
        percentage: maxCount > 0 ? (count / maxCount) * 100 : 0
      }))
      .sort((a, b) => b.rating - a.rating); // Sort by rating descending
  }

  onClose(): void {
    this.dialogRef.close();
  }

  onAddReview(): void {
    this.dialogRef.close('add_review');
  }
} 