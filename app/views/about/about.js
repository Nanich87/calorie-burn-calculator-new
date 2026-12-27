const observableModule = require('@nativescript/core');

const appSettings = require('@nativescript/core').ApplicationSettings;

const config = require('../../shared/config');
const navigation = require('../../shared/navigation');
const strings = require('../../shared/language');

let page;

function navigatedTo(args) {
    page = args.object;

    const language = appSettings.getString('language', config.language.default);
    page.bindingContext = observableModule.fromObject({
        language: strings[language]['about']
    });
}

function back() {
    navigation.goBack();
}

exports.navigatedTo = navigatedTo;
exports.back = back;