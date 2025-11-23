import { SpinReward } from '@qmenu/types';

const tiers = [
  { name: 'Silver', min: 0, max: 100 },
  { name: 'Gold', min: 100, max: 300 },
  { name: 'Diamond', min: 300, max: Number.MAX_SAFE_INTEGER }
];

export function computeTier(xp: number) {
  return tiers.find((tier) => xp >= tier.min && xp < tier.max)?.name ?? 'Silver';
}

export function applyXpRule(action: 'scan' | 'review' | 'order' | 'spin' | 'daily', currentXp: number) {
  const rules: Record<typeof action, number> = {
    scan: 1,
    review: 3,
    order: 10,
    spin: 2,
    daily: 1
  } as const;
  const xp = currentXp + rules[action];
  return { xp, tier: computeTier(xp) };
}

const rewardTypes: SpinReward['type'][] = ['discount10', 'freeDrink', 'freeDessert', 'chefSpecial50', 'xpBonus', 'mysteryBox'];

export function spinReward(userId?: string): SpinReward {
  const type = rewardTypes[Math.floor(Math.random() * rewardTypes.length)];
  return {
    id: crypto.randomUUID(),
    userId,
    type,
    value: type === 'xpBonus' ? '25xp' : undefined,
    code: type === 'discount10' ? 'SAVE10' : undefined,
    createdAt: new Date().toISOString()
  };
}
