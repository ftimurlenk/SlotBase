import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { SYMBOLS, spinReels, isCenterRowWin, payoutFor, SymbolKey } from '../lib/slotLogic'
import { useFarcaster } from '../hooks/useFarcaster'

type Mult = 1|2|3
export default function SlotMachine(){
  const { shareWin, requestAuth, status } = useFarcaster()
  const [grid, setGrid] = useState<SymbolKey[][]>([['MOCHI','BRETT','TOSHI'],['DEGEN','MOCHI','BRETT'],['TOSHI','DEGEN','MOCHI']])
  const [spinning, setSpinning] = useState(false)
  const [spins, setSpins] = useState(5)
  const [mult, setMult] = useState<Mult>(1)
  const [jackpot, setJackpot] = useState(45)
  const [lastWinLabel, setLastWinLabel] = useState<string | null>(null)

  const centerWin = useMemo(()=> isCenterRowWin(grid), [grid])

  async function handleSpin(){
    if (spinning || spins<=0) return
    setSpinning(true); setLastWinLabel(null); setSpins(s=>s-1)
    await new Promise(r=> setTimeout(r, 380))
    const next = spinReels(); setGrid(next)
    const win = isCenterRowWin(next)
    if (win){
      const sym = next[1][1]
      setLastWinLabel(SYMBOLS[sym].label)
      setJackpot(j=> Math.min(100, j+5))
    } else { setJackpot(j=> Math.max(0, j-3)) }
    await new Promise(r=> setTimeout(r, 220)); setSpinning(false)
  }

  return (<div className="w-full flex flex-col items-center px-3">
    <div className="card grid-bg px-4 sm:px-5 py-4 mb-4 w-full max-w-sm sm:max-w-md flex items-center justify-between">
      <div className="w-full pr-4">
        <div className="text-[11px] uppercase text-neutral-400 tracking-wider">Jackpot</div>
        <div className="h-2 bg-white/10 rounded mt-2 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-neon-pink to-neon-blue" style={{width: jackpot + '%'}}></div>
        </div>
      </div>
      <div className="text-center pl-2 shrink-0">
        <div className="text-[11px] uppercase text-neutral-400 tracking-wider">Spins</div>
        <div className="text-3xl sm:text-4xl font-extrabold drop-shadow-[var(--glow-blue)]">{String(spins).padStart(2,'0')}</div>
      </div>
    </div>

    <div className="card px-4 sm:px-6 py-5 sm:py-6 grid-bg w-full max-w-sm sm:max-w-md">
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2 sm:gap-3">
        <div className="grid place-items-center">
          <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-md bg-blue-500 shadow-[var(--glow-blue)] grid place-items-center text-xs">▶</div>
        </div>
        <div className="relative">
          <div className="grid grid-rows-3 grid-cols-3 gap-2.5 sm:gap-3">
            {grid.map((row, rIdx) => row.map((sym, cIdx) => {
              const isCenter = rIdx === 1
              return (
                <motion.div key={rIdx+'-'+cIdx+'-'+sym+(spinning?'s':'n')} className={`slot-cell ${isCenter?'center-highlight':''}`}
                  animate={spinning ? { rotateX: [0,360] } : { rotateX: 0 }} transition={{ duration: 0.42 }}>
                  <img src={SYMBOLS[sym].icon} alt={SYMBOLS[sym].label} />
                </motion.div>
              )
            }))}
          </div>
        </div>
        <div className="grid place-items-center">
          <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-md bg-blue-500 shadow-[var(--glow-blue)] grid place-items-center text-xs">◀</div>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-5 justify-center text-neutral-300">
        <span className="text-xs tracking-wider">⚡ MULTIPLIER</span>
        {[1,2,3].map(v => (
          <button key={v} onClick={()=> setMult(v as Mult)} className={`badge font-bold text-sm ${mult===v?'bg-blue-500/30 border-blue-400/40':''}`}>{v}x</button>
        ))}
      </div>

      <div className="mt-4 flex flex-col items-center">
        <button className="btn-primary w-full max-w-[260px] py-4 text-base sm:text-lg" onClick={handleSpin} disabled={spinning || spins<=0}>
          ✨ SPIN NOW
        </button>
        <div className="text-xs text-neutral-400 mt-2">▼ center row wins</div>
        {lastWinLabel && (<div className="mt-3 text-sm text-cyan-200 flex flex-col items-center gap-2">
  <div>You won {lastWinLabel} 🎉</div>
  <button
    className="badge hover:bg-white/10"
    onClick={async () => {
      if (status === 'ready') { await requestAuth() }
      const text = `I just hit 3× ${lastWinLabel} on SlotBase 🎰 #Base #Farcaster`
      await shareWin(text)
    }}
  >Share on Farcaster</button>
</div>)}
      </div>
    </div>
  </div>)
}