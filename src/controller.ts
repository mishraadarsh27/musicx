import cron from 'node-cron';
import { DB } from './db';
import { RevenueEngine } from './revenue';

export class SystemController {
    // Use 'any' for the task type to avoid namespace issues with node-cron types
    private static task: any = null;
    private static isRunning = false;

    static start() {
        if (this.isRunning) return;

        console.log(`[${new Date().toISOString()}] System Started.`);
        this.isRunning = true;

        // Schedule: Run every 10 seconds
        this.task = cron.schedule('*/10 * * * * *', () => {
            this.runLoop().catch(err => console.error(err));
        });
        // node-cron tasks auto-start by default, but we can be explicit
        this.task.start();
    }

    static stop() {
        if (!this.isRunning || !this.task) return;

        console.log(`[${new Date().toISOString()}] System Stopped.`);
        this.task.stop();
        this.isRunning = false;
        this.task = null;
    }

    static getStatus() {
        return { running: this.isRunning };
    }

    private static async runLoop() {
        console.log(`\n[${new Date().toISOString()}] Starting Automation Loop...`);
        const tracks = DB.getAllTracks();

        for (const track of tracks) {
            await RevenueEngine.processTrack(track.id);
        }
        console.log(`[${new Date().toISOString()}] Loop Complete.`);
    }
}
