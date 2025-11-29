import axios from 'axios';

export class MusicBrainzService {
    private static BASE_URL = 'https://musicbrainz.org/ws/2';
    private static USER_AGENT = 'Antigravity/1.0 ( contact@antigravity.ai )';

    static async getTopTracks(limit: number = 5): Promise<any[]> {
        try {
            // Fetch top recordings (simulated by searching for a popular tag or artist)
            // Here we search for recordings by 'The Weeknd' for demo purposes
            const response = await axios.get(`${this.BASE_URL}/recording`, {
                params: {
                    query: 'artist:"The Weeknd" AND type:single',
                    limit: limit,
                    fmt: 'json'
                },
                headers: {
                    'User-Agent': this.USER_AGENT
                }
            });

            return response.data.recordings.map((rec: any) => ({
                title: rec.title,
                artist: rec['artist-credit']?.[0]?.name || 'Unknown Artist',
                mbid: rec.id
            }));
        } catch (error) {
            console.error('Error fetching from MusicBrainz:', error);
            return [];
        }
    }
}
