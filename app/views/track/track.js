'use strict';

const frame = require('@nativescript/core').Frame;
const observableModule = require('@nativescript/core');
const { CoreTypes } = require('@nativescript/core');
const Accuracy = CoreTypes.Accuracy;

const appSettings = require('@nativescript/core').ApplicationSettings;

const Toast = require('../../shared/toast');
const geolocation = require('@nativescript/geolocation');
const { CameraUpdate } = require('@nativescript/google-maps');
const SocialShare = require('@nativescript/social-share');

const trackingService = require('../../services/tracking-service');
const battery = require('../../shared/battery');
const walksDb = require('../../shared/walks-db');
const walkFormat = require('../../shared/walk-format');
const calories = require('../../shared/calories');

const config = require('../../shared/config');
const navigation = require('../../shared/navigation');
const strings = require('../../shared/language');

const ROUTE_COLOR = '#3d5afe';
const ROUTE_WIDTH = 10;

const MAX_PLAUSIBLE_SPEED_KMH = 15;
const MAX_REJECTED_JUMPS = 3;
const FAST_SEGMENTS_FOR_WARNING = 3;

const GPS_UPDATE_INTERVAL_MS = 5000;
const GPS_FASTEST_INTERVAL_MS = 2000;

let minHorizontalAccuracy = appSettings.getNumber('gpsDesiredAccuracy', config.gps.accuracy.default);
let mapZoomLevel = appSettings.getNumber('mapZoomLevel', config.map.zoom.default);

let tracking = false;

let latitude = 0.000000;
let longitude = 0.000000;
let totalDistance = 0;
let totalTime = 0;
let averageSpeed = 0.0;
let caloriesBurned = 0;

let googleMap;

let route = [];
let routeLine = null;
let startedAt = null;

let page;
const pageData = observableModule.fromObject({
    isEnabledStartButton: true,
    isEnabledStopButton: false,
    distanceText: '',
    timeText: '',
    speedText: '',
    caloriesText: '',
    horizontalAccuracy: '',
    latitude: latitude,
    longitude: longitude,
    zoom: mapZoomLevel,
    startButton: '',
    isTracking: false,
    speedWarning: '',
    lang: {},
});

let watchId;
let weight = null;
let isPageActive = false;
let lastAccuracy = 0;

let clockTimer = null;

function startClock(startMs) {
    stopClock();

    clockTimer = setInterval(function () {
        totalTime = (Date.now() - startMs) / 3600000;
        averageSpeed = totalTime > 0 ? (totalDistance * 0.001) / totalTime : 0;

        pageData.set('timeText', walkFormat.duration(totalTime * 3600));
        pageData.set('speedText', walkFormat.speed(averageSpeed));
    }, 1000);
}

function stopClock() {
    if (clockTimer !== null) {
        clearInterval(clockTimer);
        clockTimer = null;
    }
}

function showTotals() {
    pageData.set('distanceText', walkFormat.distance(totalDistance));
    pageData.set('speedText', walkFormat.speed(averageSpeed));
    pageData.set('caloriesText', walkFormat.calories(caloriesBurned));
    pageData.set('timeText', walkFormat.duration(totalTime * 3600));
    pageData.set('horizontalAccuracy', walkFormat.meters(lastAccuracy));
}

function speedWarningText() {
    return trackStrings().speedWarning.replace('{speed}', walkFormat.speed(calories.MAX_WALKING_SPEED_KMH));
}

function navigatedTo(args) {
    page = args.object;
    isPageActive = true;

    const lang = trackStrings();
    pageData.set('lang', lang);
    pageData.set('startButton', tracking ? lang.stopButton : lang.startButton);
    showTotals();
    if (pageData.get('speedWarning')) {
        pageData.set('speedWarning', speedWarningText());
    }

    page.bindingContext = pageData;

    minHorizontalAccuracy = appSettings.getNumber('gpsDesiredAccuracy', config.gps.accuracy.default);
    mapZoomLevel = appSettings.getNumber('mapZoomLevel', config.map.zoom.default);
    pageData.set('zoom', mapZoomLevel);

    weight = parseWeightInKilograms(page.navigationContext);
}

function parseWeightInKilograms(context) {
    if (!context || context.weight === null || context.weight === undefined) {
        return null;
    }

    let value = parseFloat(context.weight);
    if (!isFinite(value) || value <= 0) {
        return null;
    }

    const units = appSettings.getString('units', config.units.default).toLowerCase();
    if (units === 'imperial') {
        value *= config.units.convert.toKilograms;
    }

    return value;
}

function navigatingFrom() {
    isPageActive = false;

    stopTracking();

    routeLine = null;
}

function stopTracking() {
    const wasTracking = tracking;

    tracking = false;
    stopClock();

    pageData.set('startButton', trackStrings().startButton);
    pageData.set('isTracking', false);

    if (watchId !== undefined) {
        geolocation.clearWatch(watchId);
        watchId = undefined;
    }

    trackingService.stop();

    if (wasTracking) {
        saveWalk();
    }
}

function trackStrings() {
    return strings[walkFormat.getLanguage()]['track'];
}

function saveWalk() {
    if (startedAt === null || route.length < 2 || totalDistance <= 0 || totalTime <= 0) {
        return;
    }

    const walk = {
        startedAt: startedAt.toISOString(),
        durationSeconds: totalTime * 3600,
        distanceMeters: totalDistance,
        averageSpeedKmh: averageSpeed,
        calories: caloriesBurned,
        weightKg: weight,
        route: route.slice(),
    };

    startedAt = null;

    walksDb.addWalk(walk).then(function () {
        Toast.makeText(trackStrings().walkSaved, 'long').show();
    }).catch(function (e) {
        console.error('Could not save the walk', e);

        Toast.makeText(trackStrings().walkSaveError, 'long').show();
    });
}

function addRoutePoint(loc) {
    const point = { lat: loc.latitude, lng: loc.longitude };

    const fixTime = loc.timestamp instanceof Date ? loc.timestamp.getTime() : Date.now();
    const altitude = typeof loc.altitude === 'number' && isFinite(loc.altitude) && loc.altitude !== 0 ? loc.altitude : null;

    route.push({ lat: point.lat, lng: point.lng, time: fixTime, ele: altitude });

    if (!googleMap) {
        return;
    }

    try {
        googleMap.animateCamera(CameraUpdate.fromCoordinate(point));
    } catch (e) {
        console.error('Could not move the map', e);
    }

    try {
        if (routeLine === null) {
            routeLine = googleMap.addPolyline({ points: route.slice(), color: ROUTE_COLOR, width: ROUTE_WIDTH });
        } else {
            routeLine.addPoint(point);
        }
    } catch (e) {
        console.error('Could not draw the route', e);
    }
}

function history() {
    frame.topmost().navigate({
        moduleName: 'views/walks/walks',
        context: {},
        animated: true,
    });
}

function back() {
    navigation.goBack();
}

function share() {
    const message = trackStrings().shareMessage
        .replace('{calories}', walkFormat.calories(caloriesBurned))
        .replace('{duration}', walkFormat.duration(totalTime * 3600))
        .replace('{speed}', walkFormat.speed(averageSpeed));

    SocialShare.shareText(message);
}

function start() {
    if (weight === null) {
        Toast.makeText(trackStrings().weightRequired, 'long').show();

        return;
    }

    if (tracking) {
        stopTracking();

        return;
    }

    battery.confirmBeforeTracking().then(function (proceed) {
        if (proceed && !tracking && isPageActive) {
            beginTracking();
        }
    });
}

function beginTracking() {
    totalDistance = 0;
    totalTime = 0;
    averageSpeed = 0;
    caloriesBurned = 0;

    let startTimeInSeconds = null;
    let startTimestamp = null;

    let previousLocation = null;
    let previousFixTime = 0;
    let rejectedJumps = 0;
    let fastSegments = 0;

    pageData.set('speedWarning', '');
    showTotals();

    geolocation.isEnabled().then(function (enabled) {
        return enabled ? null : geolocation.enableLocationRequest();
    }).then(function () {
        if (tracking || !isPageActive) {
            return;
        }

        tracking = true;
        pageData.set('isTracking', true);

        route = [];
        routeLine = null;
        startedAt = null;

        pageData.set('startButton', trackStrings().stopButton);

        try {
            trackingService.start({
                channelName: trackStrings().notificationChannel,
                title: trackStrings().notificationTitle,
                content: trackStrings().waitingForGps,
                onStopRequested: stopTracking,
            });
        } catch (e) {
            console.error('Could not start background tracking', e);
        }

        return geolocation.watchLocation(function (loc) {
            if (!tracking) {
                return;
            }

            if (loc && loc.horizontalAccuracy <= minHorizontalAccuracy) {
                latitude = loc.latitude;
                longitude = loc.longitude;

                if (previousLocation === null) {
                    if (googleMap) {
                        googleMap.clear();
                    }

                    startedAt = new Date();
                    addRoutePoint(loc);

                    previousLocation = loc;

                    startTimeInSeconds = Math.floor(Date.now() / 1000);
                    startClock(startTimeInSeconds * 1000);
                    startTimestamp = loc.timestamp;

                    previousFixTime = Date.now();
                    rejectedJumps = 0;

                    pageData.set('startTimestamp', walkFormat.dateTime(startTimestamp));
                    pageData.set('startLocation', loc.latitude + ',' + loc.longitude);
                    lastAccuracy = loc.horizontalAccuracy;
                    pageData.set('horizontalAccuracy', walkFormat.meters(lastAccuracy));
                } else {
                    const now = Date.now();

                    totalTime = (now / 1000 - startTimeInSeconds) / 3600;

                    pageData.set('timeText', walkFormat.duration(totalTime * 3600));
                    lastAccuracy = loc.horizontalAccuracy;
                    pageData.set('horizontalAccuracy', walkFormat.meters(lastAccuracy));

                    const segmentHours = (now - previousFixTime) / 3600000;
                    const segmentMeters = geolocation.distance(previousLocation, loc);

                    const noiseMeters = Math.max(loc.horizontalAccuracy, previousLocation.horizontalAccuracy);
                    if (segmentMeters < noiseMeters || segmentHours <= 0) {
                        return;
                    }

                    const segmentSpeed = (segmentMeters / 1000) / segmentHours;

                    if (segmentSpeed > MAX_PLAUSIBLE_SPEED_KMH) {
                        rejectedJumps++;

                        if (rejectedJumps >= MAX_REJECTED_JUMPS) {
                            previousLocation = loc;
                            previousFixTime = now;
                            rejectedJumps = 0;
                        }

                        return;
                    }

                    rejectedJumps = 0;

                    fastSegments = segmentSpeed > calories.MAX_WALKING_SPEED_KMH ? fastSegments + 1 : 0;
                    if (fastSegments >= FAST_SEGMENTS_FOR_WARNING) {
                        pageData.set('speedWarning', speedWarningText());
                    }

                    totalDistance += segmentMeters;

                    caloriesBurned += calories.walkingCalories(segmentSpeed, 0, weight, segmentHours);

                    averageSpeed = totalTime > 0 ? (totalDistance * 0.001) / totalTime : 0;

                    showTotals();

                    previousLocation = loc;
                    previousFixTime = now;

                    addRoutePoint(loc);

                    trackingService.update(
                        walkFormat.distance(totalDistance) + ' · ' +
                        walkFormat.duration(totalTime * 3600) + ' · ' +
                        walkFormat.calories(caloriesBurned)
                    );
                }
            } else if (loc) {
                lastAccuracy = loc.horizontalAccuracy;
                pageData.set('horizontalAccuracy', walkFormat.meters(lastAccuracy));

                if (previousLocation === null) {
                    Toast.makeText(trackStrings().waitingForGps, 'long').show();
                }
            }
        }, function (e) {
            Toast.makeText(e.message, 'long').show();
        }, {
            desiredAccuracy: Accuracy.high,
            updateTime: GPS_UPDATE_INTERVAL_MS,
            minimumUpdateTime: GPS_FASTEST_INTERVAL_MS,
        });
    }).then(function (id) {
        if (id === undefined) {
            return;
        }

        if (tracking) {
            watchId = id;
        } else {
            geolocation.clearWatch(id);
        }
    }).catch(function (e) {
        Toast.makeText((e && e.message) || trackStrings().locationUnavailable, 'long').show();
    });
}

function placeMarker() {
    if (!tracking || !googleMap) {
        return;
    }

    if (route.length === 0) {
        Toast.makeText(trackStrings().waitingForGps, 'long').show();

        return;
    }

    try {
        googleMap.addMarker({
            position: { lat: latitude, lng: longitude },
            title: walkFormat.distance(totalDistance) + ' | ' + walkFormat.duration(totalTime * 3600),
            snippet: walkFormat.calories(caloriesBurned),
        });
    } catch (e) {
        console.error('Could not place the marker', e);
    }
}

function onMapReady(args) {
    const map = args.map;
    googleMap = map;

    routeLine = null;
    if (tracking && route.length > 0) {
        try {
            routeLine = googleMap.addPolyline({ points: route.slice(), color: ROUTE_COLOR, width: ROUTE_WIDTH });
        } catch (e) {
            console.error('Could not draw the route', e);
        }
    }

    geolocation.enableLocationRequest()
        .then(function () {
            map.myLocationEnabled = true;

            return geolocation.getCurrentLocation({ desiredAccuracy: Accuracy.high, updateDistance: 0.1, maximumAge: 5000, timeout: 20000 });
        })
        .then(function (loc) {
            if (loc) {
                map.animateCamera(CameraUpdate.fromCoordinate({ lat: loc.latitude, lng: loc.longitude }, mapZoomLevel));
            }
        })
        .catch(function (e) {
            Toast.makeText((e && e.message) || trackStrings().locationUnavailable, 'long').show();
        });
}

exports.navigatedTo = navigatedTo;
exports.navigatingFrom = navigatingFrom;
exports.back = back;
exports.share = share;
exports.history = history;

exports.start = start;
exports.placeMarker = placeMarker;

exports.onMapReady = onMapReady;