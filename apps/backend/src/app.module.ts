import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module';
import { RestaurantsModule } from './modules/restaurants/restaurants.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { ProductsModule } from './modules/products/products.module';
import { ReviewsModule } from './modules/reviews/reviews.module';
import { LoyaltyModule } from './modules/loyalty/loyalty.module';
import { SpinModule } from './modules/spin/spin.module';
import { CdnModule } from './modules/cdn/cdn.module';
import { OnboardingModule } from './modules/onboarding/onboarding.module';

@Module({
  imports: [
    AuthModule,
    RestaurantsModule,
    CategoriesModule,
    ProductsModule,
    ReviewsModule,
    LoyaltyModule,
    SpinModule,
    CdnModule,
    OnboardingModule
  ]
})
export class AppModule {}
