import { Body, Controller, Get, Post } from '@nestjs/common';
import { LoyaltyService } from './loyalty.service';

@Controller('loyalty')
export class LoyaltyController {
  constructor(private readonly service: LoyaltyService) {}

  @Get('user')
  getUser() {
    return this.service.user();
  }

  @Post('update')
  update(@Body() body: any) {
    return this.service.update(body);
  }
}
