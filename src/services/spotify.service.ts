import { Logger } from '../utils/logger';

export class SpotifyService {
    static async getStreamCount(trackId: string): Promise<number> {
        // Simulate API latency
        await new Promise(resolve => setTimeout(resolve, 100));

        // Random increment between 0 and 100
        const increment = Math.floor(Math.random() * 100);
        return increment;
    }
}
