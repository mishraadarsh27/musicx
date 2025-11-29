import axios from 'axios';
import { Logger } from '../utils/logger';

export class MusicBrainzService {
    static async getTopTracks(limit: number = 5): Promise<{ title: string, artist: string, mbid: string }[]> {
        try {
            // Fetch top tracks for a popular artist (e.g., The Weeknd)
            const artistId = 'c8b03190-306c-4120-bb0b-6f2ebfc06ea9'; // The Weeknd
            const url = `https://musicbrainz.org/ws/2/release-group?artist=${artistId}&type=album&fmt=json`;

            const response = await axios.get(url, {
                headers: { 'User-Agent': 'Antigravity/1.0 ( contact@example.com )' }
            });

            const releases = response.data['release-groups'].slice(0, limit);

            return releases.map((r: any) => ({
                title: r.title,
                artist: 'The Weeknd',
                mbid: r.id
            }));

        } catch (error) {
            Logger.error('Failed to fetch from MusicBrainz', error);
            // Fallback data
            return [
                { title: 'Blinding Lights', artist: 'The Weeknd', mbid: 'mock-1' },
                { title: 'Starboy', artist: 'The Weeknd', mbid: 'mock-2' },
                { title: 'Save Your Tears', artist: 'The Weeknd', mbid: 'mock-3' },
                { title: 'The Hills', artist: 'The Weeknd', mbid: 'mock-4' },
                { title: 'Can\'t Feel My Face', artist: 'The Weeknd', mbid: 'mock-5' }
            ];
        }
    }
}
