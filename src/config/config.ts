import dotenv from 'dotenv';
dotenv.config();

export const config = {
    port: process.env.PORT || 3000,
    env: process.env.NODE_ENV || 'development',
    dbPath: process.env.DB_PATH || 'antigravity.db',
    simulation: {
        intervalMs: 10000, // 10 seconds
        baseRate: 0.004
    }
};
