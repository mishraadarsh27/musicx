import { DB } from './db';

export class SpotifyMock {
    static async getStreamCount(spotifyTrackId: string): Promise<number> {
        // Simulate API latency
        await new Promise(resolve => setTimeout(resolve, 500));

        // Fetch current count from DB to ensure we always increment
        const track = DB.getAllTracks().find(t => t.spotify_id === spotifyTrackId);
        const currentCount = track ? track.last_stream_count : 0;

        // Generate a random increment between 0 and 100
        const increment = Math.floor(Math.random() * 100);
        return currentCount + increment;
    }
}
