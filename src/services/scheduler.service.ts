import cron from 'node-cron';
import { DBModel } from '../models/db.model';
import { RevenueService } from './revenue.service';
import { Logger } from '../utils/logger';
import { config } from '../config/config';

export class SchedulerService {
    private static task: any = null;
    private static isRunning = false;

    static start() {
        if (this.isRunning) return;

        Logger.info('Scheduler Started.');
        this.isRunning = true;

        // Schedule: Run every 10 seconds (or config interval)
        this.task = cron.schedule('*/10 * * * * *', () => {
            this.runLoop().catch(err => Logger.error('Loop Error', err));
        });
        this.task.start();
    }

    static stop() {
        if (!this.isRunning || !this.task) return;

        Logger.info('Scheduler Stopped.');
        this.task.stop();
        this.isRunning = false;
        this.task = null;
    }

    static getStatus() {
        return { running: this.isRunning };
    }

    private static async runLoop() {
        Logger.info('Starting Automation Loop...');
        const tracks = DBModel.getAllTracks();

        for (const track of tracks) {
            await RevenueService.processTrack(track.id);
        }
        Logger.info('Loop Complete.');
    }
}
