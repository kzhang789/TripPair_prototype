import { Poi, Review } from '../types/models';

export const average = (values: number[]): number => {
  if (values.length === 0) {
    return 0;
  }

  const total = values.reduce((sum, value) => sum + value, 0);
  return total / values.length;
};

export const getDestinationReviews = (reviews: Review[], poiId: string): Review[] =>
  reviews.filter((review) => review.type === 'destination' && review.targetPoiId === poiId);

export const getCompanionReviews = (reviews: Review[], userId: string): Review[] =>
  reviews.filter((review) => review.type === 'companion' && review.targetUserId === userId);

export const getPoiRating = (poi: Poi, reviews: Review[]): number => {
  const destinationReviews = getDestinationReviews(reviews, poi.id);
  if (destinationReviews.length === 0) {
    return poi.baseRating;
  }

  return average(destinationReviews.map((review) => review.rating));
};

export const formatRating = (value: number): string => value.toFixed(1);
