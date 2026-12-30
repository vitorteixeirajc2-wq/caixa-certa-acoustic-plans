import { describe, expect, it } from 'vitest';
import { checkoutTotal, togglePack } from '@/lib/checkout';
describe('Caixa Certa checkout', () => {
  it('starts at R$19,90', () => expect(checkoutTotal([])).toBe(1990));
  it.each(['torres', 'grave', 'palco'] as const)('adds R$9,90 for %s', id => expect(checkoutTotal([id])).toBe(2980));
  it('charges R$19,90 for the combo', () => expect(checkoutTotal(['combo'])).toBe(3980));
  it('sums individual packs', () => expect(checkoutTotal(['torres', 'grave', 'palco'])).toBe(4960));
  it('replaces individuals with combo to avoid duplicate packs', () => expect(togglePack(['torres', 'grave'], 'combo')).toEqual(['combo']));
  it('replaces combo when choosing an individual', () => expect(togglePack(['combo'], 'palco')).toEqual(['palco']));
  it('removes an unchecked pack', () => expect(togglePack(['torres'], 'torres')).toEqual([]));
  it('does not double-charge even with conflicting selections', () => expect(checkoutTotal(['combo', 'torres'])).toBe(3980));
});
