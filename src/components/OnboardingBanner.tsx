import React, { useEffect, useState } from 'react'
import { useFarcaster } from '../hooks/useFarcaster'

const STORAGE_KEY = 'sb_onboard_dismissed_v1'

export default function OnboardingBanner(){
  const { status } = useFarcaster()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const dismissed = localStorage.getItem(STORAGE_KEY) === '1'
    // Show only in Warpcast Mini App (status === 'ready') and if not dismissed
    if (status === 'ready' && !dismissed) setVisible(true)
  }, [status])

  if (!visible) return null

  return (
    <div className="w-full max-w-sm sm:max-w-md mt-2 px-4 py-3 rounded-xl border border-white/10 bg-white/5 shadow-[var(--glow-blue)]">
      <div className="text-sm leading-relaxed">
        <b>Mini App ipucu:</b> Uygulamayı listenize eklemek için <span className="underline">⋯</span> menüsüne dokunup
        <b> Add to your apps</b> seçeneğini kullanabilirsiniz.
      </div>
      <div className="mt-3 flex items-center gap-2">
        <button
          className="badge hover:bg-white/10"
          onClick={() => {
            localStorage.setItem(STORAGE_KEY, '1')
            setVisible(false)
          }}
        >
          Tamam, bir daha gösterme
        </button>
      </div>
    </div>
  )
}
