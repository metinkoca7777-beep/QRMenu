import { Injectable } from '@nestjs/common';
import { computeTier } from '@qmenu/utils/loyalty';

@Injectable()
export class LoyaltyService {
  private user = { id: 'u1', email: 'guest@example.com', xp: 135, tier: 'Gold', rewards: [] };

  user() {
    return { ...this.user, tier: computeTier(this.user.xp) };
  }

  update(body: any) {
    this.user = { ...this.user, ...body, tier: computeTier(body.xp ?? this.user.xp) };
    return this.user;
  }
}
