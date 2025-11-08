declare module "@farcaster/miniapp-sdk" {
  export class MiniAppClient {
    quickAuth(args?: any): Promise<any>;
    getEthereumProvider(): Promise<any>;
  }
}