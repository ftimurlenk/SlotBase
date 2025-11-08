import { ethers } from 'ethers'
export async function getProvider(){ if((window as any).ethereum) return new ethers.BrowserProvider((window as any).ethereum); throw new Error('No provider') }
export async function getSigner(){ const p=await getProvider(); return await p.getSigner() }
export function getContract(address:string, abi:any, signerOrProvider:any){ return new ethers.Contract(address, abi, signerOrProvider) }
