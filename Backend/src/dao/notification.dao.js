import notificationModel from '../models/notification.model.js'

export async function createNotification({
userId,
title,
messages
}) {
    const notification = await notificationModel.create({
        userId,
        title,
        messages
   });
   return notification
}

export async function getNotificationByUser(
    userId,
    limit = 20,
    skip = 0
) {
    const notification = await notificationModel
        .find({userId})
        .sort({createdAt: -1})
        .skip(skip)
        .limit(limit)

        return notification
    
    
}

export async function markNotificationRead(notificationId) {
    const notification = await notificationModel.findByIdAndUpdate(
 notificationId,
 {isRead:true},
 {new:true}
    )
    return notification;
}