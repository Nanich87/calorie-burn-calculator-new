'use strict';

const { Dialogs } = require('@nativescript/core');

const Toast = require('../../shared/toast');
const gpx = require('../../shared/gpx');
const saf = require('../../shared/saf');
const walksDb = require('../../shared/walks-db');
const walkFormat = require('../../shared/walk-format');
const strings = require('../../shared/language');

function lang() {
    return strings[walkFormat.getLanguage()]['walks'];
}

function showDatabaseError(e) {
    console.error('Walk history database error', e);

    const alert = lang().alerts.database;

    return Dialogs.alert({
        title: alert.title,
        message: alert.message,
        okButtonText: alert.ok,
    });
}

function confirmAndDeleteWalk(id) {
    const alert = lang().alerts.delete;

    return Dialogs.confirm({
        title: alert.title,
        message: alert.message,
        okButtonText: alert.ok,
        cancelButtonText: alert.cancel,
    }).then(function (confirmed) {
        if (!confirmed) {
            return false;
        }

        return walksDb.deleteWalk(id).then(function () {
            Toast.makeText(lang().messages.deleted, 'long').show();

            return true;
        }, function (e) {
            console.error('Could not delete the walk', e);

            Toast.makeText(lang().messages.error, 'long').show();

            return false;
        });
    });
}

function exportGpx(walk) {
    const name = lang().detailsTitle + ' ' + walkFormat.dateTime(walk.startedAt);

    return saf.saveText(gpx.toGpx(walk, name), gpx.fileName(walk), 'application/gpx+xml').then(function (saved) {
        if (saved) {
            Toast.makeText(lang().messages.gpxSaved, 'long').show();
        }
    }).catch(function (e) {
        console.error('Could not export the walk as GPX', e);

        Toast.makeText(lang().messages.gpxError, 'long').show();
    });
}

exports.lang = lang;
exports.showDatabaseError = showDatabaseError;
exports.confirmAndDeleteWalk = confirmAndDeleteWalk;
exports.exportGpx = exportGpx;
