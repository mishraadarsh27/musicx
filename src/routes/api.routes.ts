import { Router } from 'express';
import { SystemController } from '../controllers/system.controller';
import { DataController } from '../controllers/data.controller';

const router = Router();

// System Routes
router.get('/status', SystemController.getStatus);
router.post('/api/start', SystemController.startSystem);
router.post('/api/stop', SystemController.stopSystem);

// Data Routes
router.get('/tracks', DataController.getTracks);
router.get('/payouts', DataController.getPayouts);
router.get('/logs', DataController.getLogs);

export default router;
