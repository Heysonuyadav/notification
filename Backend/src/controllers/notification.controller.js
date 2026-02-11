import { getIO } from "../socket/socket.js";

import { createNotification, getNotificationByUser, markNotificationRead } from "../dao/notification.dao.js";

export async function createNotificationControler(req, res) {
    try {
        const notification = await createNotification(req.body);

        const io = getIO();
        io.emit("receiveNotification", notification)

        res.status(201).json(notification);
    }
    catch (err) {
        console.error("create notification error", err)
        res.status(500).json({ message: "failed to create notification", error: err.message })
    }
}

export async function getNotification(req, res) {
    try {

        const { userId } = req.params;
        const notification = await getNotificationByUser(userId)
        res.json(notification)
    } catch (err) {
        res.status(500).json({ message: "failed to fetch notification" })
    }

}

export async function markNotificationReadControler(req, res) {

    try {
        const { Id } = req.params;
        const notification = await markNotificationRead(Id)
        res.json(notification)
    } catch (err) {
        res.status(500).json({ message: "failed to update notification" })
    }

}

