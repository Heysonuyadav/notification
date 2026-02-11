import express from 'express';

import { createNotificationControler,getNotification, markNotificationReadControler} from '../controllers/notification.controller.js';

const router = express.Router();


router.post("/", createNotificationControler);
router.get("/:userId", getNotification);
router.patch("/read/:Id", markNotificationReadControler);


export default router;