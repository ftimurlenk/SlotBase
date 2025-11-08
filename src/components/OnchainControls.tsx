import React, { useEffect, useState } from 'react'
import { getSigner, getContract } from '../lib/chain'
import { SLOTBASE_ABI } from '../lib/abi/slotbase'

export default function OnchainControls({ contractAddress }:{contractAddress:string}){
  const [address,setAddress]=useState('')
  const [checkedIn,setCheckedIn]=useState(false)
  const [left,setLeft]=useState(0)
  const [loading,setLoading]=useState(false)

  async function refresh(){
    try{
      const signer=await getSigner(); const addr=await signer.getAddress(); setAddress(addr)
      const c=getContract(contractAddress,SLOTBASE_ABI,signer)
      const st=await c.getState(addr); setCheckedIn(st[0]); setLeft(Number(st[2]))
    }catch(e){console.warn(e)}
  }
  useEffect(()=>{refresh()},[contractAddress])

  async function doCheckIn(){ try{ setLoading(true); const s=await getSigner(); const c=getContract(contractAddress,SLOTBASE_ABI,s); const tx=await c.checkIn(); await tx.wait(); await refresh() } finally { setLoading(false)} }
  async function doSpin(){ try{ setLoading(true); const s=await getSigner(); const c=getContract(contractAddress,SLOTBASE_ABI,s); const tx=await c.spin(); await tx.wait(); await refresh() } finally { setLoading(false)} }

  return (<div className="w-full max-w-sm sm:max-w-md mt-2">
    {!checkedIn ? (
      <button
        className="btn-primary w-full py-3 disabled:opacity-60 disabled:cursor-not-allowed"
        onClick={doCheckIn}
        disabled={loading || checkedIn}
      >
        ✅ Daily Check-in
      </button>
    ) : (
      <div className="flex flex-col gap-2">
        <button className="btn-primary w-full py-3 opacity-60 cursor-not-allowed" disabled>
          🕒 Checked-in ✓
        </button>
        <div className="flex items-center justify-between gap-3">
          <div className="badge">Spins left: <b className="ml-1">{left}</b></div>
          <button className="btn-primary px-6 py-3" onClick={doSpin} disabled={loading || left<=0}>
            Onchain Spin
          </button>
        </div>
      </div>
    )}
  </div>)
}