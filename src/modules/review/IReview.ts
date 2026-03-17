export interface IReviewGenerateRequest {
  qrSlug: string;
  rating: number;
}

export interface IReviewGenerateResponse {
  review: string;
  businessName: string;
  rating: number;
  googleReviewUrl: string;
}
