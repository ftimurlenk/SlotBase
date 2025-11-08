import { useEffect, useState, useCallback } from 'react'
export function useFarcaster(){
  const [status,setStatus]=useState<'idle'|'ready'|'unavailable'>('idle')
  const [client,setClient]=useState<any>(null)
  const [profile,setProfile]=useState<{fid?:number;username?:string}|null>(null)
  useEffect(()=>{let c=false;(async()=>{try{const m='@farcaster/miniapp-sdk';const dyn=new Function('m','return import(m)') as any;const mod=await dyn(m).catch(()=>null);if(!mod||c){setStatus('unavailable');return;}const cl=new mod.MiniAppClient();setClient(cl);setStatus('ready');try{const auth=await cl.quickAuth({scope:['FID','USERNAME'],silent:true});if(auth?.user) setProfile({fid:auth.user.fid,username:auth.user.username});}catch{}}catch{!c&&setStatus('unavailable')}})();return()=>{c=true}} ,[])
  const requestAuth=useCallback(async()=>{if(!client)return null;try{const res=await client.quickAuth({scope:['FID','USERNAME']});if(res?.user){const u={fid:res.user.fid,username:res.user.username};setProfile(u);return u}}catch(e){console.warn(e)}return null},[client])
  const getProvider=useCallback(async()=>{if(!client)return null;try{return await client.getEthereumProvider()}catch(e){console.warn(e);return null}},[client])

  // New: share on Farcaster (uses SDK if present; otherwise opens Warpcast compose deep-link)
  const shareWin = useCallback(async (text: string, embedUrl?: string) => {
    try{
      if (client?.composeCast) {
        const args: any = { text }
        if (embedUrl) args.embeds = [embedUrl]
        await client.composeCast(args)
        return true
      }
    }catch(e){ console.warn('composeCast error', e) }
    // fallback: open compose URL
    const url = 'https://warpcast.com/~/compose?text=' + encodeURIComponent(text)
    window.open(url, '_blank', 'noopener,noreferrer')
    return false
  }, [client])

  return {status,client,profile,requestAuth,getProvider,shareWin}
}