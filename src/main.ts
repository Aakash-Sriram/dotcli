import { ApiPromise, WsProvider } from '@polkadot/api';

async function main() {
  console.log("Connecting to Polkadot...");
  
  const api = await ApiPromise.create({
    provider: new WsProvider("wss://rpc.polkadot.io"),
  });

  console.log("Connected Listening for new blocks...");

  await api.rpc.chain.subscribeNewHeads((header) => {
    console.log(`Chain is at #${header.number}`);
  });
}

main().catch(console.error);
