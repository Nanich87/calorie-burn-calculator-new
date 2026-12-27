'use strict';

const { Application, Utils } = require('@nativescript/core');

const SERVICE_CLASS = 'org.nativescript.CalorieBurnCalculator.TrackingService';
const CHANNEL_ID = 'walk_tracking';
const NOTIFICATION_ID = 4711;
const REQUEST_NOTIFICATION_PERMISSION = 4803;

let texts = {
    channelName: 'Walk tracking',
    title: 'Tracking your walk',
};
let lastContent = '';
let onStopRequested = null;
let running = false;

let foregroundStarted = false;
let stopWhenStarted = false;

function getContext() {
    return Utils.android.getApplicationContext();
}

function sdkInt() {
    return android.os.Build.VERSION.SDK_INT;
}

function ensureChannel(context) {
    if (sdkInt() < 26) {
        return;
    }

    const manager = context.getSystemService(android.content.Context.NOTIFICATION_SERVICE);
    const channel = new android.app.NotificationChannel(CHANNEL_ID, texts.channelName, android.app.NotificationManager.IMPORTANCE_LOW);
    channel.setShowBadge(false);
    manager.createNotificationChannel(channel);
}

function buildNotification(context, content) {
    const NotificationCompat = androidx.core.app.NotificationCompat;

    const launchIntent = context.getPackageManager().getLaunchIntentForPackage(context.getPackageName());
    launchIntent.setFlags(android.content.Intent.FLAG_ACTIVITY_SINGLE_TOP);

    const pendingIntent = android.app.PendingIntent.getActivity(
        context,
        0,
        launchIntent,
        android.app.PendingIntent.FLAG_UPDATE_CURRENT | android.app.PendingIntent.FLAG_IMMUTABLE
    );

    return new NotificationCompat.Builder(context, CHANNEL_ID)
        .setSmallIcon(android.R.drawable.ic_menu_mylocation)
        .setContentTitle(texts.title)
        .setContentText(content)
        .setContentIntent(pendingIntent)
        .setCategory(NotificationCompat.CATEGORY_SERVICE)
        .setPriority(NotificationCompat.PRIORITY_LOW)
        .setOngoing(true)
        .setOnlyAlertOnce(true)
        .build();
}

android.app.Service.extend('org.nativescript.CalorieBurnCalculator.TrackingService', {
    onStartCommand: function (intent, flags, startId) {
        try {
            ensureChannel(this);

            const notification = buildNotification(this, lastContent);

            if (sdkInt() >= 29) {
                this.startForeground(NOTIFICATION_ID, notification, android.content.pm.ServiceInfo.FOREGROUND_SERVICE_TYPE_LOCATION);
            } else {
                this.startForeground(NOTIFICATION_ID, notification);
            }
            foregroundStarted = true;
        } catch (e) {
            console.error('Could not start the tracking foreground service', e);

            foregroundStarted = true;
            running = false;
        }

        if (stopWhenStarted || !running) {
            stopWhenStarted = false;
            this.stopSelf();
        }

        return android.app.Service.START_NOT_STICKY;
    },

    onBind: function (intent) {
        return null;
    },

    onTaskRemoved: function (rootIntent) {
        if (onStopRequested) {
            onStopRequested();
        }

        this.stopSelf();
    },
});

function serviceIntent(context) {
    const intent = new android.content.Intent();
    intent.setClassName(context, SERVICE_CLASS);

    return intent;
}

function requestNotificationPermission() {
    if (sdkInt() < 33) {
        return;
    }

    const context = getContext();
    const permission = 'android.permission.POST_NOTIFICATIONS';

    if (androidx.core.content.ContextCompat.checkSelfPermission(context, permission) === android.content.pm.PackageManager.PERMISSION_GRANTED) {
        return;
    }

    const activity = Application.android.foregroundActivity || Application.android.startActivity;
    if (!activity) {
        return;
    }

    const permissions = Array.create(java.lang.String, 1);
    permissions[0] = permission;

    androidx.core.app.ActivityCompat.requestPermissions(activity, permissions, REQUEST_NOTIFICATION_PERMISSION);
}

function start(options) {
    options = options || {};

    texts = {
        channelName: options.channelName || texts.channelName,
        title: options.title || texts.title,
    };
    lastContent = options.content || '';
    onStopRequested = options.onStopRequested || null;

    requestNotificationPermission();

    const context = getContext();

    foregroundStarted = false;
    stopWhenStarted = false;

    if (sdkInt() >= 26) {
        context.startForegroundService(serviceIntent(context));
    } else {
        context.startService(serviceIntent(context));
    }

    running = true;
}

function update(content) {
    if (!running) {
        return;
    }

    lastContent = content;

    try {
        const context = getContext();
        const manager = context.getSystemService(android.content.Context.NOTIFICATION_SERVICE);
        manager.notify(NOTIFICATION_ID, buildNotification(context, content));
    } catch (e) {
        console.error('Could not update the tracking notification', e);
    }
}

function stop() {
    if (!running) {
        return;
    }

    running = false;
    onStopRequested = null;

    if (!foregroundStarted) {
        stopWhenStarted = true;

        return;
    }

    const context = getContext();
    context.stopService(serviceIntent(context));
}

exports.start = start;
exports.update = update;
exports.stop = stop;
