'use strict';

const { Frame, fromObject } = require('@nativescript/core');
const { CameraUpdate } = require('@nativescript/google-maps');
const SocialShare = require('@nativescript/social-share');

const walksDb = require('../../shared/walks-db');
const walkFormat = require('../../shared/walk-format');
const walkActions = require('./walk-actions');

const ROUTE_COLOR = '#3d5afe';
const ROUTE_WIDTH = 10;
const ROUTE_PADDING = 60;
const SINGLE_POINT_ZOOM = 16;

let page;
let pageData;
let walk = null;
let googleMap = null;

function navigatedTo(args) {
    page = args.object;
    walk = null;

    pageData = fromObject({
        lang: walkActions.lang(),
        date: '',
        distanceText: '',
        durationText: '',
        speed: '',
        caloriesText: '',
    });

    page.bindingContext = pageData;

    const id = page.navigationContext && page.navigationContext.id;

    walksDb.getWalk(id).then(function (result) {
        if (!result) {
            back();

            return;
        }

        walk = result;

        pageData.set('date', walkFormat.dateTime(walk.startedAt));
        pageData.set('distanceText', walkFormat.distance(walk.distanceMeters));
        pageData.set('durationText', walkFormat.duration(walk.durationSeconds));
        pageData.set('speed', walkFormat.speed(walk.averageSpeedKmh));
        pageData.set('caloriesText', walkFormat.calories(walk.calories));

        drawRoute();
    }).catch(walkActions.showDatabaseError);
}

function navigatingFrom() {
    googleMap = null;
}

function onMapReady(args) {
    googleMap = args.map;

    drawRoute();
}

function drawRoute() {
    if (!googleMap || !walk || walk.route.length === 0) {
        return;
    }

    const lang = walkActions.lang();
    const first = walk.route[0];
    const last = walk.route[walk.route.length - 1];

    try {
        googleMap.clear();

        googleMap.addPolyline({ points: walk.route, color: ROUTE_COLOR, width: ROUTE_WIDTH });
        googleMap.addMarker({ position: first, title: lang.start, color: 'green' });
        googleMap.addMarker({ position: last, title: lang.finish, color: 'red' });
    } catch (e) {
        console.error('Could not draw the route', e);
    }

    try {
        googleMap.moveCamera(walk.route.length > 1
            ? CameraUpdate.fromCoordinates(walk.route, ROUTE_PADDING)
            : CameraUpdate.fromCoordinate(first, SINGLE_POINT_ZOOM));
    } catch (e) {
        googleMap.moveCamera(CameraUpdate.fromCoordinate(first, SINGLE_POINT_ZOOM));
    }
}

function share() {
    if (!walk) {
        return;
    }

    SocialShare.shareText(
        walkActions.lang().detailsTitle + ': ' +
        walkFormat.distance(walk.distanceMeters) + ' · ' +
        walkFormat.duration(walk.durationSeconds) + ' · ' +
        walkFormat.calories(walk.calories)
    );
}

function exportGpx() {
    if (!walk) {
        return;
    }

    walkActions.exportGpx(walk);
}

function deleteWalk() {
    if (!walk) {
        return;
    }

    walkActions.confirmAndDeleteWalk(walk.id).then(function (deleted) {
        if (deleted) {
            back();
        }
    });
}

function back() {
    const frame = Frame.topmost();

    if (frame.canGoBack()) {
        frame.goBack();
    } else {
        frame.navigate({ moduleName: 'views/walks/walks', context: {} });
    }
}

exports.navigatedTo = navigatedTo;
exports.navigatingFrom = navigatingFrom;
exports.onMapReady = onMapReady;
exports.share = share;
exports.exportGpx = exportGpx;
exports.deleteWalk = deleteWalk;
exports.back = back;
