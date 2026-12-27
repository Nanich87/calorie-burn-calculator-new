'use strict';

const { Application, Utils, isAndroid } = require('@nativescript/core');

const REQUEST_SAVE_TEXT = 4803;

function startActivityForResult(intent, requestCode) {
    return new Promise(function (resolve, reject) {
        const app = Application.android;

        const onResult = function (args) {
            if (args.requestCode !== requestCode) {
                return;
            }

            app.off(app.activityResultEvent, onResult);

            const data = args.intent ? args.intent.getData() : null;

            resolve(args.resultCode === android.app.Activity.RESULT_OK && data ? data : null);
        };

        app.on(app.activityResultEvent, onResult);

        try {
            (app.foregroundActivity || app.startActivity).startActivityForResult(intent, requestCode);
        } catch (e) {
            app.off(app.activityResultEvent, onResult);
            reject(e);
        }
    });
}

function closeQuietly(stream) {
    if (stream) {
        try {
            stream.close();
        } catch (e) {
        }
    }
}

function saveText(text, suggestedFileName, mimeType) {
    if (!isAndroid) {
        return Promise.reject(new Error('Saving files is only supported on Android'));
    }

    const intent = new android.content.Intent(android.content.Intent.ACTION_CREATE_DOCUMENT);
    intent.addCategory(android.content.Intent.CATEGORY_OPENABLE);
    intent.setType(mimeType);
    intent.putExtra(android.content.Intent.EXTRA_TITLE, suggestedFileName);

    return startActivityForResult(intent, REQUEST_SAVE_TEXT).then(function (uri) {
        if (!uri) {
            return false;
        }

        let output;
        try {
            output = Utils.android.getApplicationContext().getContentResolver().openOutputStream(uri, 'wt');
            if (!output) {
                throw new Error('Could not open the selected file for writing');
            }
            output.write(new java.lang.String(text).getBytes('UTF-8'));
            output.flush();
        } finally {
            closeQuietly(output);
        }

        return true;
    });
}

exports.startActivityForResult = startActivityForResult;
exports.closeQuietly = closeQuietly;
exports.saveText = saveText;
