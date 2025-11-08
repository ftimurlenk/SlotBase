export type SymbolKey = 'MOCHI'|'BRETT'|'TOSHI'|'DEGEN'
export const SYMBOLS: Record<SymbolKey,{label:string;icon:string;id:number}> = {
  MOCHI:{label:'MOCHI',icon:'/tokens/MOCHI.svg',id:2},
  BRETT:{label:'BRETT',icon:'/tokens/BRETT.svg',id:1},
  TOSHI:{label:'TOSHI',icon:'/tokens/TOSHI.svg',id:3},
  DEGEN:{label:'DEGEN',icon:'/tokens/DEGEN.svg',id:4},
}
export const SYMBOL_KEYS: SymbolKey[] = ['MOCHI','BRETT','TOSHI','DEGEN']
export function spinReels(){ const g:SymbolKey[][]=[]; for(let r=0;r<3;r++){ const row:SymbolKey[]=[]; for(let c=0;c<3;c++){ row.push(SYMBOL_KEYS[Math.floor(Math.random()*SYMBOL_KEYS.length)]) } g.push(row)} return g }
export function isCenterRowWin(grid: SymbolKey[][]){ const row=grid[1]; return row[0]===row[1]&&row[1]===row[2] }
export function payoutFor(sym: SymbolKey, mult:number){ const base={MOCHI:12,BRETT:5,TOSHI:8,DEGEN:10}[sym]; return base*mult }
