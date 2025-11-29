import { Request, Response } from 'express';
import { DBModel } from '../models/db.model';

export class DataController {
    static getTracks(req: Request, res: Response) {
        try {
            const tracks = DBModel.getAllTracks();
            res.json(tracks);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch tracks' });
        }
    }

    static getPayouts(req: Request, res: Response) {
        try {
            const payouts = DBModel.getPayouts();
            res.json(payouts);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch payouts' });
        }
    }

    static getLogs(req: Request, res: Response) {
        try {
            const logs = DBModel.getLogs();
            // Parse payload JSON for frontend convenience
            const parsedLogs = logs.map(l => ({
                ...l,
                payload: l.payload // Keep as string or parse if needed, currently string in DB
            }));
            res.json(parsedLogs);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch logs' });
        }
    }
}
