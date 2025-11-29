import Database from 'better-sqlite3';
import { Track, Contributor, Payout, LogEntry } from './types';
import { MusicBrainzService } from './musicbrainz';

const db = new Database('antigravity.db', { verbose: console.log });

export function initDB() {
    db.exec(`
        CREATE TABLE IF NOT EXISTS tracks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            spotify_id TEXT UNIQUE,
            story_ip_asset_id TEXT,
            base_rate_usd REAL,
            last_stream_count INTEGER DEFAULT 0
        );
        CREATE TABLE IF NOT EXISTS contributors (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            track_id INTEGER,
            name TEXT,
            wallet_address TEXT,
            split_percent REAL,
            FOREIGN KEY(track_id) REFERENCES tracks(id)
        );
        CREATE TABLE IF NOT EXISTS payouts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            tx_hash TEXT,
            amount_usd REAL,
            contributor_wallet TEXT,
            status TEXT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        );
        CREATE TABLE IF NOT EXISTS logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            event_type TEXT,
            payload TEXT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    `);
    console.log('Database initialized.');
    seedDB();
}

async function seedDB() {
    const stmt = db.prepare('SELECT count(*) as count FROM tracks');
    const result = stmt.get() as { count: number };

    if (result.count === 0) {
        console.log('Seeding database with Real MusicBrainz data...');
        const insertTrack = db.prepare('INSERT INTO tracks (spotify_id, story_ip_asset_id, base_rate_usd, last_stream_count) VALUES (?, ?, ?, ?)');
        const insertContributor = db.prepare('INSERT INTO contributors (track_id, name, wallet_address, split_percent) VALUES (?, ?, ?, ?)');

        const tracks = await MusicBrainzService.getTopTracks(5);

        for (const [index, track] of tracks.entries()) {
            const trackId = insertTrack.run(track.title, track.mbid, 0.004, 1000 * (index + 1)).lastInsertRowid;

            // Assign random contributors
            insertContributor.run(trackId, track.artist, `0xArtistWallet${index}`, 70);
            insertContributor.run(trackId, 'Producer X', `0xProducerWallet${index}`, 30);

            console.log(`  Seeded: ${track.title} by ${track.artist}`);
        }
    }
}

export const DB = {
    getAllTracks: (): Track[] => db.prepare('SELECT * FROM tracks').all() as Track[],
    getContributors: (trackId: number): Contributor[] => db.prepare('SELECT * FROM contributors WHERE track_id = ?').all(trackId) as Contributor[],
    updateStreamCount: (trackId: number, newCount: number) => db.prepare('UPDATE tracks SET last_stream_count = ? WHERE id = ?').run(newCount, trackId),
    logPayout: (txHash: string, amount: number, wallet: string, status: string) => db.prepare('INSERT INTO payouts (tx_hash, amount_usd, contributor_wallet, status) VALUES (?, ?, ?, ?)').run(txHash, amount, wallet, status),
    logEvent: (type: string, payload: any) => db.prepare('INSERT INTO logs (event_type, payload) VALUES (?, ?)').run(type, JSON.stringify(payload)),
    getPayouts: () => db.prepare('SELECT * FROM payouts ORDER BY id DESC LIMIT 50').all() as Payout[],
    getLogs: () => db.prepare('SELECT * FROM logs ORDER BY id DESC LIMIT 50').all() as LogEntry[]
};
