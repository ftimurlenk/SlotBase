import React from 'react'
import TopBar from './components/TopBar'
import SlotMachine from './components/SlotMachine'
import OnboardingBanner from './components/OnboardingBanner'
import OnchainControls from './components/OnchainControls'
import { useFarcaster } from './hooks/useFarcaster'

export default function App(){
  const { status, profile, requestAuth } = useFarcaster()
  return (<div className="min-h-screen grid-bg">
    <TopBar streak={3} username={profile?.username ?? undefined} />
    <main className="max-w-5xl mx-auto flex flex-col items-center gap-4">      <OnboardingBanner />
      {status === 'ready' && !profile && (<button className="btn-primary px-4 py-2 mt-2" onClick={requestAuth}>Connect Farcaster</button>)}
      {status === 'unavailable' && (<div className="text-sm text-neutral-400 px-4 py-2 rounded bg-white/5 border border-white/10 mt-2">Farcaster Mini App SDK not detected. You can still test the UI in web. In Warpcast, the Connect button will appear.</div>)}
      <SlotMachine />
      <OnchainControls contractAddress={import.meta.env.VITE_SLOTBASE_ADDRESS || '0xYourContract'} />
      <footer className="mt-6 mb-10 text-center text-xs text-neutral-500">BASE NETWORK × FARCASTER</footer>
    </main>
  </div>)
}