import { DB } from './db';
import crypto from 'crypto';

export class StoryProtocolMock {
    static async distributeRoyalty(wallet: string, amountUsd: number): Promise<string> {
        // Simulate blockchain latency
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Simulate a transaction hash
        const txHash = '0x' + crypto.randomBytes(32).toString('hex');

        console.log(`[Story Protocol] Sending $${amountUsd.toFixed(4)} to ${wallet} | Tx: ${txHash}`);

        return txHash;
    }
}
