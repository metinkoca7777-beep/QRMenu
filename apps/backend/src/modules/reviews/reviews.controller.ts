import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ReviewsService } from './reviews.service';

@Controller('reviews')
export class ReviewsController {
  constructor(private readonly service: ReviewsService) {}

  @Get()
  list(@Query('productId') productId?: string) {
    return this.service.list(productId);
  }

  @Post()
  create(@Body() body: any) {
    return this.service.create(body);
  }
}
