'use strict';

const { Dialogs, Utils, isAndroid } = require('@nativescript/core');

function makeText(text, duration) {
    const message = text == null ? '' : String(text);

    return {
        show() {
            if (isAndroid) {
                const length = duration === 'long'
                    ? android.widget.Toast.LENGTH_LONG
                    : android.widget.Toast.LENGTH_SHORT;

                android.widget.Toast.makeText(Utils.android.getApplicationContext(), message, length).show();
            } else {
                Dialogs.alert({ message: message, okButtonText: 'OK' });
            }
        },
    };
}

exports.makeText = makeText;
