import app from './app';
import { config } from './config/config';
import { DBModel } from './models/db.model';
import { SchedulerService } from './services/scheduler.service';
import { Logger } from './utils/logger';

// Initialize Database
DBModel.init();

// Start Scheduler
SchedulerService.start();

// Start Server
app.listen(config.port, () => {
    Logger.info(`MusicX Server running on port ${config.port}`);
    Logger.info(`Dashboard available at http://localhost:${config.port}/dashboard`);
});
