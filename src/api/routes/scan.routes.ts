import { Router } from 'express';
import { triggerScan, getScanState, health } from '../controllers/scan.controller';

const router = Router();

router.get('/health', health);
router.post('/scan', triggerScan);
router.get('/scans', getScanState);

export default router;
