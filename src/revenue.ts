import { DB } from './db';
import { SpotifyMock } from './spotifyMock';
import { StoryProtocolMock } from './storyMock';

export class RevenueEngine {
    static async processTrack(trackId: number) {
        const track = DB.getAllTracks().find(t => t.id === trackId);
        if (!track) return;

        console.log(`Processing Track: ${track.spotify_id}...`);

        // 1. Get current stream count (Mock)
        const currentStreams = await SpotifyMock.getStreamCount(track.spotify_id);

        // 2. Calculate delta
        const delta = currentStreams - track.last_stream_count;

        if (delta <= 0) {
            console.log(`  No new streams (Current: ${currentStreams}, Last: ${track.last_stream_count})`);
            return;
        }

        console.log(`  New Streams: ${delta}`);

        // 3. Calculate Revenue
        const totalRevenueUsd = delta * track.base_rate_usd;
        console.log(`  Revenue Generated: $${totalRevenueUsd.toFixed(4)}`);

        // 4. Distribute to Contributors
        const contributors = DB.getContributors(track.id);

        // Validate splits
        const totalSplit = contributors.reduce((sum, c) => sum + c.split_percent, 0);
        if (Math.abs(totalSplit - 100) > 0.01) {
            console.error(`  CRITICAL: Splits do not sum to 100% for track ${track.spotify_id}. Aborting.`);
            DB.logEvent('ERROR', { msg: 'Split mismatch', trackId: track.id });
            return;
        }

        for (const contributor of contributors) {
            const shareUsd = totalRevenueUsd * (contributor.split_percent / 100);
            if (shareUsd > 0) {
                try {
                    const txHash = await StoryProtocolMock.distributeRoyalty(contributor.wallet_address, shareUsd);
                    DB.logPayout(txHash, shareUsd, contributor.wallet_address, 'SUCCESS');
                } catch (err: any) {
                    console.error(`  Failed to pay ${contributor.name}: ${err.message}`);
                    DB.logPayout('FAILED', shareUsd, contributor.wallet_address, 'FAILED');
                }
            }
        }

        // 5. Update DB
        DB.updateStreamCount(track.id, currentStreams);
        DB.logEvent('PROCESSED_TRACK', { trackId: track.id, delta, revenue: totalRevenueUsd });
    }
}
