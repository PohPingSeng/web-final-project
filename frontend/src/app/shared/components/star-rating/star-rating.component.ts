import { Component, Input, Output, EventEmitter, OnInit, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-star-rating',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './star-rating.component.html',
  styleUrls: ['./star-rating.component.css'],
})
export class StarRatingComponent implements OnInit, OnChanges {
  @Input() rating: number = 0;
  @Input() readonly: boolean = true;
  @Input() showCount: boolean = false;
  @Input() totalRatings?: number;
  @Output() ratingChange = new EventEmitter<number>();
  @Output() reviewClick = new EventEmitter<void>();

  stars: boolean[] = Array(5).fill(false);
  hoveredRating: number | null = null;

  ngOnInit() {
    this.updateStars();
  }

  ngOnChanges() {
    this.updateStars();
  }

  private updateStars() {
    const rating = this.hoveredRating ?? this.rating;
    this.stars = this.stars.map((_, index) => (index + 1) <= Math.floor(rating));
  }

  isHalfStar(index: number): boolean {
    const rating = this.hoveredRating ?? this.rating;
    const threshold = index + 1;
    return !this.stars[index] && rating > index && rating < threshold;
  }

  onStarClick(rating: number) {
    this.rating = rating;
    this.ratingChange.emit(rating);
  }

  onStarHover(rating: number) {
    this.hoveredRating = rating;
    this.updateStars();
  }

  onStarLeave() {
    this.hoveredRating = null;
    this.updateStars();
  }

  onReviewClick(event: Event) {
    event.stopPropagation(); // Prevent event bubbling
    this.reviewClick.emit();
  }
} 