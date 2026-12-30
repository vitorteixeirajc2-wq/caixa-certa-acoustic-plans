export const BASE_PRICE = 1990;
export const PACKS = [
  { id: 'torres', title: 'Pack Torres e Bookshelf', description: '50 projetos', cents: 990 },
  { id: 'grave', title: 'Pack Grave Pancadão', description: '80 projetos Bob, Trio e Corneta', cents: 990 },
  { id: 'palco', title: 'Pack Igreja e Palco', description: '60 projetos Line Array, Sub, Monitor e Case', cents: 990 },
  { id: 'combo', title: 'Combo dos 3 packs', description: 'Todos os packs acima', cents: 1990 },
] as const;
export type PackId = (typeof PACKS)[number]['id'];
export function togglePack(selected: readonly PackId[], id: PackId): PackId[] {
  if (selected.includes(id)) return selected.filter(item => item !== id);
  // The combo contains the individual packs: never charge them twice.
  if (id === 'combo') return ['combo'];
  return [...selected.filter(item => item !== 'combo'), id];
}
export function checkoutTotal(selected: readonly PackId[]): number {
  if (selected.includes('combo')) return BASE_PRICE + 1990;
  return BASE_PRICE + PACKS.reduce((sum, pack) => sum + (selected.includes(pack.id) ? pack.cents : 0), 0);
}
export function money(cents: number): string {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cents / 100);
}
