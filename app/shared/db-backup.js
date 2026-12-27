'use strict';

const { Utils, isAndroid } = require('@nativescript/core');

const database = require('./db');
const { startActivityForResult, closeQuietly } = require('./saf');

const REQUEST_BACKUP = 4801;
const REQUEST_RESTORE = 4802;

const SQLITE_HEADER = 'SQLite format 3';

function getContext() {
    return Utils.android.getApplicationContext();
}

function copyStream(input, output) {
    const buffer = Array.create('byte', 8192);
    let length;

    while ((length = input.read(buffer)) !== -1) {
        output.write(buffer, 0, length);
    }

    output.flush();
}

function checkpoint(dbFile) {
    const SQLiteDatabase = android.database.sqlite.SQLiteDatabase;
    let db;
    let cursor;

    try {
        db = SQLiteDatabase.openDatabase(dbFile.getAbsolutePath(), null, SQLiteDatabase.OPEN_READWRITE);
        cursor = db.rawQuery('PRAGMA wal_checkpoint(TRUNCATE)', null);
        cursor.moveToFirst();
    } finally {
        if (cursor) {
            cursor.close();
        }
        if (db) {
            db.close();
        }
    }
}

function isValidBackup(file) {
    const SQLiteDatabase = android.database.sqlite.SQLiteDatabase;

    let input;
    try {
        input = new java.io.FileInputStream(file);
        const header = Array.create('byte', SQLITE_HEADER.length);
        if (input.read(header) !== SQLITE_HEADER.length) {
            return false;
        }
        for (let i = 0; i < SQLITE_HEADER.length; i++) {
            if (header[i] !== SQLITE_HEADER.charCodeAt(i)) {
                return false;
            }
        }
    } finally {
        closeQuietly(input);
    }

    let db;
    let cursor;
    try {
        db = SQLiteDatabase.openDatabase(file.getAbsolutePath(), null, SQLiteDatabase.OPEN_READONLY);
        cursor = db.rawQuery("SELECT count(*) FROM sqlite_master WHERE type = 'table' AND name = 'weight'", null);

        return cursor.moveToFirst() && cursor.getInt(0) === 1;
    } catch (e) {
        return false;
    } finally {
        if (cursor) {
            cursor.close();
        }
        if (db) {
            db.close();
        }
    }
}

function deleteWithSidecars(file) {
    ['', '-wal', '-shm', '-journal'].forEach(function (suffix) {
        new java.io.File(file.getAbsolutePath() + suffix).delete();
    });
}

function backup(dbName, suggestedFileName) {
    if (!isAndroid) {
        return Promise.reject(new Error('Backup is only supported on Android'));
    }

    const context = getContext();
    const dbFile = context.getDatabasePath(dbName);

    if (!dbFile.exists()) {
        return Promise.reject(new Error('Database file not found'));
    }

    const intent = new android.content.Intent(android.content.Intent.ACTION_CREATE_DOCUMENT);
    intent.addCategory(android.content.Intent.CATEGORY_OPENABLE);
    intent.setType('application/octet-stream');
    intent.putExtra(android.content.Intent.EXTRA_TITLE, suggestedFileName);

    return startActivityForResult(intent, REQUEST_BACKUP).then(function (uri) {
        if (!uri) {
            return false;
        }

        return database.close().then(function () {
            checkpoint(dbFile);

            let input;
            let output;
            try {
                input = new java.io.FileInputStream(dbFile);
                output = context.getContentResolver().openOutputStream(uri, 'wt');
                if (!output) {
                    throw new Error('Could not open the selected file for writing');
                }
                copyStream(input, output);
            } finally {
                closeQuietly(input);
                closeQuietly(output);
            }

            return true;
        });
    });
}

function restore(dbName) {
    if (!isAndroid) {
        return Promise.reject(new Error('Restore is only supported on Android'));
    }

    const context = getContext();

    const intent = new android.content.Intent(android.content.Intent.ACTION_OPEN_DOCUMENT);
    intent.addCategory(android.content.Intent.CATEGORY_OPENABLE);
    intent.setType('*/*');

    return startActivityForResult(intent, REQUEST_RESTORE).then(function (uri) {
        if (!uri) {
            return false;
        }

        return database.close().then(function () {
            const tempFile = new java.io.File(context.getCacheDir(), 'restore.db');
            deleteWithSidecars(tempFile);

            let input;
            let output;
            try {
                input = context.getContentResolver().openInputStream(uri);
                if (!input) {
                    throw new Error('Could not open the selected file');
                }
                output = new java.io.FileOutputStream(tempFile);
                copyStream(input, output);
            } finally {
                closeQuietly(input);
                closeQuietly(output);
            }

            try {
                if (!isValidBackup(tempFile)) {
                    throw new Error('The selected file is not a valid backup');
                }

                const dbFile = context.getDatabasePath(dbName);
                dbFile.getParentFile().mkdirs();

                const stagedFile = new java.io.File(dbFile.getAbsolutePath() + '.restoring');

                try {
                    try {
                        input = new java.io.FileInputStream(tempFile);
                        output = new java.io.FileOutputStream(stagedFile);
                        copyStream(input, output);
                    } finally {
                        closeQuietly(input);
                        closeQuietly(output);
                    }

                    ['-wal', '-shm', '-journal'].forEach(function (suffix) {
                        new java.io.File(dbFile.getAbsolutePath() + suffix).delete();
                    });

                    if (!stagedFile.renameTo(dbFile)) {
                        throw new Error('Could not replace the database file');
                    }
                } finally {
                    stagedFile.delete();
                }
            } finally {
                deleteWithSidecars(tempFile);
            }

            return true;
        });
    });
}

exports.backup = backup;
exports.restore = restore;
