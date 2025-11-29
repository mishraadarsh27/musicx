import { Request, Response } from 'express';
import { SchedulerService } from '../services/scheduler.service';

export class SystemController {
    static getStatus(req: Request, res: Response) {
        res.json({
            success: true,
            data: {
                system: 'Antigravity',
                version: '1.0.0',
                status: SchedulerService.getStatus()
            }
        });
    }

    static startSystem(req: Request, res: Response) {
        SchedulerService.start();
        res.json({ success: true, message: 'System Started' });
    }

    static stopSystem(req: Request, res: Response) {
        SchedulerService.stop();
        res.json({ success: true, message: 'System Stopped' });
    }
}
