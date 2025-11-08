// src/lib/slotLogic.ts

// 🔹 Sadece SYMBOLS'u güncelleyin; geri kalan her şey otomatik uyum sağlar.
export const SYMBOLS = {
  BRETT:   { label: "BRETT",   icon: "/tokens/BRETT.png",   id: 1 },
  MOCHI:   { label: "MOCHI",   icon: "/tokens/MOCHI.png",   id: 2 },
  TOSHI:   { label: "TOSHI",   icon: "/tokens/TOSHI.png",   id: 3 },
  DEGEN:   { label: "DEGEN",   icon: "/tokens/DEGEN.png",   id: 4 },
  SHIBA:   { label: "SHIBA",   icon: "/tokens/SHIBA.png",   id: 5 },
  BASEGOD: { label: "BASEGOD", icon: "/tokens/BASEGOD.png", id: 6 },
} as const;

export type SymbolKey = keyof typeof SYMBOLS;

// Aktif sembol listesi otomatik türetilir (elle güncelleme yok)
export const SYMBOL_KEYS = Object.keys(SYMBOLS) as SymbolKey[];

// 3×3 grid üret (rastgele)
export function spinReels(): SymbolKey[][] {
  const grid: SymbolKey[][] = [];
  for (let r = 0; r < 3; r++) {
    const row: SymbolKey[] = [];
    for (let c = 0; c < 3; c++) {
      const keys = SYMBOL_KEYS;
      row.push(keys[Math.floor(Math.random() * keys.length)]);
    }
    grid.push(row);
  }
  return grid;
}

// Orta sıra eşleşmesi (kazanma kuralı)
export function isCenterRowWin(grid: SymbolKey[][]): boolean {
  const row = grid[1];
  return row[0] === row[1] && row[1] === row[2];
}

// (UI amaçlı) sembol bazlı ödül katsayısı örneği
export function payoutFor(sym: SymbolKey, mult: number): number {
  const base: Record<SymbolKey, number> = {
    BRETT: 5,
    MOCHI: 12,
    TOSHI: 8,
    DEGEN: 10,
    SHIBA: 6,
    BASEGOD: 9,
  };
  return base[sym] * mult;
}

// Yardımcılar
export function idFor(sym: SymbolKey): number {
  return SYMBOLS[sym].id;
}
export function symbolById(id: number): SymbolKey | null {
  const entry = (Object.entries(SYMBOLS) as [SymbolKey, { id: number }][])
    .find(([, v]) => v.id === id);
  return entry ? entry[0] : null;
}
