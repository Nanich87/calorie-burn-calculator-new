'use strict';

const { Frame, ObservableArray, fromObject } = require('@nativescript/core');
const moment = require('moment');

const walksDb = require('../../shared/walks-db');
const walkFormat = require('../../shared/walk-format');
const walkActions = require('./walk-actions');

let page;
let pageData;

function navigatedTo(args) {
    page = args.object;

    pageData = fromObject({
        lang: walkActions.lang(),
        walks: new ObservableArray([]),
        isLoaded: false,
        isEmpty: false,
        weekSummary: '',
        monthSummary: '',
    });

    page.bindingContext = pageData;

    load();
}

function summarize(walks, since) {
    let count = 0;
    let meters = 0;
    let kcal = 0;

    walks.forEach(function (walk) {
        if (moment(walk.startedAt).isSameOrAfter(since)) {
            count++;
            meters += walk.distanceMeters;
            kcal += walk.calories;
        }
    });

    return count + ' ' + walkActions.lang().walksCount + ' · ' + walkFormat.distance(meters) + ' · ' + walkFormat.calories(kcal);
}

function load() {
    walksDb.listWalks().then(function (walks) {
        pageData.set('walks', new ObservableArray(walks.map(function (walk) {
            return {
                id: walk.id,
                date: walkFormat.dateTime(walk.startedAt),
                distance: walkFormat.distance(walk.distanceMeters),
                duration: walkFormat.duration(walk.durationSeconds),
                calories: walkFormat.calories(walk.calories),
            };
        })));

        pageData.set('weekSummary', summarize(walks, moment().startOf('isoWeek')));
        pageData.set('monthSummary', summarize(walks, moment().startOf('month')));
        pageData.set('isEmpty', walks.length === 0);
        pageData.set('isLoaded', true);
    }).catch(walkActions.showDatabaseError);
}

function onWalkTap(args) {
    Frame.topmost().navigate({
        moduleName: 'views/walks/walk-details',
        context: { id: args.view.dataID },
        animated: true,
    });
}

function onWalkLongPress(args) {
    walkActions.confirmAndDeleteWalk(args.view.dataID).then(function (deleted) {
        if (deleted) {
            load();
        }
    });
}

function back() {
    const frame = Frame.topmost();

    if (frame.canGoBack()) {
        frame.goBack();
    } else {
        frame.navigate({ moduleName: 'views/home/home', context: {} });
    }
}

exports.navigatedTo = navigatedTo;
exports.onWalkTap = onWalkTap;
exports.onWalkLongPress = onWalkLongPress;
exports.back = back;
