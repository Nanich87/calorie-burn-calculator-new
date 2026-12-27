'use strict';

const { ApplicationSettings, Dialogs, File, isAndroid, knownFolders, Utils } = require('@nativescript/core');
const { openOrCreate } = require('@nativescript-community/sqlite');

const config = require('./config');
const strings = require('./language');

const SCHEMA = [
    'CREATE TABLE IF NOT EXISTS foods (' +
        'id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, quantity TEXT, calories INTEGER, date TEXT)',
    'CREATE TABLE IF NOT EXISTS walks (' +
        'id INTEGER PRIMARY KEY AUTOINCREMENT, ' +
        'started_at TEXT NOT NULL, ' +
        'duration_seconds REAL NOT NULL, ' +
        'distance_meters REAL NOT NULL, ' +
        'average_speed_kmh REAL NOT NULL, ' +
        'calories REAL NOT NULL, ' +
        'weight_kg REAL, ' +
        'route TEXT)',
];

let dbPromise = null;

function databasePath() {
    const name = config.database.name;

    if (isAndroid) {
        return Utils.android.getApplicationContext().getDatabasePath(name).getAbsolutePath();
    }

    return knownFolders.documents().path + '/' + name;
}

function copyBundledDatabaseIfMissing() {
    const target = databasePath();
    if (File.exists(target)) {
        return;
    }

    if (isAndroid) {
        new java.io.File(target).getParentFile().mkdirs();
    }

    const bundled = knownFolders.currentApp().getFile(config.database.name);
    File.fromPath(target).writeSync(bundled.readSync());
}

function open() {
    if (!dbPromise) {
        dbPromise = Promise.resolve().then(function () {
            copyBundledDatabaseIfMissing();

            const db = openOrCreate(databasePath(), { wal: false });

            return db.ready.then(function () {
                return SCHEMA.reduce(function (done, sql) {
                    return done.then(function () {
                        return db.execute(sql);
                    });
                }, Promise.resolve());
            }).then(function () {
                return db;
            });
        });

        dbPromise.catch(function () {
            dbPromise = null;
        });
    }

    return dbPromise;
}

function close() {
    const previous = dbPromise;
    dbPromise = null;

    if (!previous) {
        return Promise.resolve();
    }

    return previous.then(function (db) {
        return db.close();
    }, function () {
    });
}

function alertError(error) {
    console.error('Database error', error);

    const language = ApplicationSettings.getString('language', config.language.default);
    const alert = strings[language]['home']['alerts']['database'];

    Dialogs.alert({
        title: alert.title,
        message: alert.message,
        okButtonText: alert.ok,
    });
}

exports.open = open;
exports.close = close;
exports.alertError = alertError;
exports.databasePath = databasePath;
