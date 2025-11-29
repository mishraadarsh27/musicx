import { DBModel } from '../models/db.model';
import { SpotifyService } from './spotify.service';
import { StoryService } from './story.service';
import { Logger } from '../utils/logger';

export class RevenueService {
    static async processTrack(trackId: number) {
        const tracks = DBModel.getAllTracks();
        const track = tracks.find(t => t.id === trackId);
        if (!track) return;

        try {
            // 1. Get new streams (simulated delta)
            const deltaStreams = await SpotifyService.getStreamCount(track.spotify_id);
            if (deltaStreams <= 0) return;

            const newTotal = track.last_stream_count + deltaStreams;
            DBModel.updateStreamCount(track.id, newTotal);

            // 2. Calculate Revenue
            const revenue = deltaStreams * track.base_rate_usd;
            Logger.info(`Processed ${track.spotify_id}: +${deltaStreams} streams = $${revenue.toFixed(4)}`);

            DBModel.logEvent('PROCESSED_TRACK', { trackId, delta: deltaStreams, revenue });

            // 3. Distribute to Contributors
            const contributors = DBModel.getContributors(track.id);

            // Validate splits
            const totalSplit = contributors.reduce((sum, c) => sum + c.split_percent, 0);
            if (Math.abs(totalSplit - 100) > 0.01) {
                Logger.error(`Invalid splits for track ${track.id}: Sum is ${totalSplit}%`);
                return;
            }

            for (const contributor of contributors) {
                const share = revenue * (contributor.split_percent / 100);
                if (share > 0) {
                    const txHash = await StoryService.distributeRoyalty(track.story_ip_asset_id, contributor.wallet_address, share);
                    DBModel.logPayout(txHash, share, contributor.wallet_address, 'SUCCESS');
                }
            }

        } catch (error) {
            Logger.error(`Error processing track ${trackId}`, error);
            DBModel.logEvent('ERROR', { trackId, error: String(error) });
        }
    }
}
