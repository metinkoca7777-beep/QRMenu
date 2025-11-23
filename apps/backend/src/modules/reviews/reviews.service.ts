import { Injectable } from '@nestjs/common';

@Injectable()
export class ReviewsService {
  private reviews = [
    { id: 'r1', productId: 'p1', rating: 5, comment: 'Excellent', createdAt: new Date().toISOString() }
  ];

  list(productId?: string) {
    return productId ? this.reviews.filter((r) => r.productId === productId) : this.reviews;
  }

  create(body: any) {
    const review = { id: Date.now().toString(), createdAt: new Date().toISOString(), ...body };
    this.reviews.push(review);
    return review;
  }
}
