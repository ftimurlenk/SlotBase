import React from 'react'
import { Sparkles } from 'lucide-react'
type Props = { username?: string; streak: number }
export default function TopBar({ username, streak }: Props){
  return (<header className="w-full">
    <div className="max-w-5xl mx-auto relative px-4 sm:px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2 md:hidden">
        <Sparkles className="text-neon-blue" />
        <div className="text-2xl font-extrabold tracking-wide"><span className="text-pink-400 drop-shadow-[var(--glow-pink)]">SLOT</span><span className="text-cyan-300">BASE</span></div>
      </div>
      <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 select-none">
        <div className="flex items-center gap-2"><Sparkles className="text-neon-blue" />
          <div className="text-2xl font-extrabold tracking-wide"><span className="text-pink-400 drop-shadow-[var(--glow-pink)]">SLOT</span><span className="text-cyan-300">BASE</span></div>
        </div>
      </div>
      <div className="flex items-center gap-2 sm:gap-3 ml-auto">
        <div className="badge text-xs sm:text-sm">Streak <b className="ml-1">{streak}</b></div>
        <div className="badge text-xs sm:text-sm">{username ? '@'+username : 'Guest'}</div>
      </div>
    </div>
  </header>)
}