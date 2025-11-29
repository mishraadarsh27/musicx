export interface Track {
    id: number;
    spotify_id: string;
    story_ip_asset_id: string;
    base_rate_usd: number;
    last_stream_count: number;
}

export interface Contributor {
    id: number;
    track_id: number;
    name: string;
    wallet_address: string;
    split_percent: number;
}

export interface Payout {
    id: number;
    tx_hash: string;
    amount_usd: number;
    contributor_wallet: string;
    status: 'PENDING' | 'SUCCESS' | 'FAILED';
    timestamp: string;
}

export interface LogEntry {
    id: number;
    event_type: string;
    payload: string;
    timestamp: string;
}
