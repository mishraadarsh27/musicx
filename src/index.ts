import { initDB } from './db';
import { startServer } from './server';
import { SystemController } from './controller';

console.log('------------------------------------------------');
console.log('ANTIGRAVITY: Autonomous Streaming Royalty System');
console.log('Mode: SIMULATION');
console.log('------------------------------------------------');

// Initialize Database
initDB();

// Start API Server
startServer();

// Auto-start the system
SystemController.start();

console.log('System initialized. Access Dashboard at http://localhost:3000');
