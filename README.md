# Calorie Burn Calculator

A NativeScript mobile app (Android, with iOS sources) for tracking body weight,
recording walks with GPS and estimating the calories they burn. It also includes
a set of health calculators and a small food library. The UI is available in
English and Bulgarian, with a light and a dark theme.

Current version: **1.6.0** (`package.json`).

## Features

- **Weight tracker**: add, edit and delete weight entries. The home screen shows
  them on four tabs:
  - **Progress**: a paged list of entries with the change between them
  - **Stats**: average weight per week, sortable by year, month or week
  - **Chart**: weight over time
  - **Calorie burn**: estimates the calories burned walking for a given weight,
    speed and time, on slopes from -5% to +5%
- **Walk tracking**: records a walk on Google Maps with live distance, time,
  speed and calories. A foreground service keeps GPS running while the screen is
  off or the app is in the background.
- **Walk history**: a list of saved walks with route, totals and details. You
  can delete a walk or export it as a **GPX 1.1** file.
- **Calculators**: BMI, BMR (Harris-Benedict or Mifflin-St Jeor), RMR, and body
  fat percentage (YMCA method)
- **Food library**: a list of foods with quantity and calories
- **Settings**: language, metric or imperial units, theme, GPS accuracy, and
  **backup or restore** of the database to a file of your choice
- **Battery help**: a guide to removing Android battery restrictions so
  tracking is not stopped in the background

## Tech stack

| Area | Library |
| --- | --- |
| Framework | NativeScript 9 (`@nativescript/core`), plain JavaScript with XML views |
| Storage | SQLite (`@nativescript-community/sqlite`), `ApplicationSettings` |
| Location and maps | `@nativescript/geolocation`, `@nativescript/google-maps` |
| UI | `@nativescript/theme`, `nativescript-ui-sidedrawer`, `nativescript-ui-chart`, Font Awesome |
| Other | `@nativescript/social-share`, `moment` |
| Build | `@nativescript/webpack` 5 |
| Quality | ESLint 10, `node:test` |

Android: `minSdkVersion` 24, `targetSdkVersion` 36. App id:
`org.nativescript.CalorieBurnCalculator`.

## Project structure

```
.
├── app/                          Application source (appPath)
│   ├── app.js                    Entry point
│   ├── app-root.xml              Root frame, opens views/home/home
│   ├── app.css                   Global styles and the light/dark palette
│   ├── db.db                     Bundled SQLite database, copied on first run
│   ├── fonts/                    Font Awesome
│   ├── services/
│   │   ├── tracking-service.android.js   Foreground service for GPS tracking
│   │   └── tracking-service.ios.js       iOS counterpart
│   ├── shared/                   Logic shared by the views
│   │   ├── config.js             Defaults, units, conversion factors, slope data
│   │   ├── language.js           English and Bulgarian strings
│   │   ├── formulas.js           BMI, BMR, RMR and body fat formulas
│   │   ├── calories.js           Walking calorie model
│   │   ├── db.js                 Opens the database and creates the schema
│   │   ├── walks-db.js           Queries for walks
│   │   ├── db-backup.js          Database backup and restore
│   │   ├── saf.js                Android Storage Access Framework helpers
│   │   ├── gpx.js                GPX 1.1 export
│   │   ├── walk-format.js        Formatting of distance, time and speed
│   │   ├── battery.js            Battery optimization checks
│   │   ├── theme.js, navigation.js, input.js, number.js, toast.js
│   └── views/                    One folder per screen (.xml layout + .js code)
│       ├── home/                 Weight tracker tabs and side drawer
│       ├── add-weight/           Add or edit a weight entry
│       ├── track/                Live walk tracking on the map
│       ├── walks/                Walk history, details, delete and GPX export
│       ├── calorie-burn/         Calorie burn by slope
│       ├── bmi-calculator/, bmr-calculator/, rmr-calculator/, bf-calculator/
│       ├── libraries/            Food library
│       ├── settings/, battery/, about/
├── App_Resources/                Native resources (Android manifest, Gradle, icons)
├── test/                         Unit tests (node:test)
├── media/                        Store graphics
├── .github/workflows/android.yml CI: lint, tests, signed release APK
├── nativescript.config.js
├── webpack.config.js
└── eslint.config.js
```

## Data

The app keeps its data in an SQLite database (`db.db`). On the first run the
bundled copy in `app/db.db` is copied to the app's database folder. Tables:

| Table | Columns |
| --- | --- |
| `weight` | `id`, `weight`, `date` |
| `foods` | `id`, `name`, `quantity`, `calories`, `date` |
| `walks` | `id`, `started_at`, `duration_seconds`, `distance_meters`, `average_speed_kmh`, `calories`, `weight_kg`, `route` |

`route` holds the walk's points as JSON. New walks store the time and altitude
of every point, so their GPX export has full track data. Walks recorded before
that keep only coordinates.

Preferences (language, units, theme, GPS accuracy and so on) are stored in
`ApplicationSettings`.

## Formulas

- **BMI** = weight (kg) / height (m)²
- **BMR**, Harris-Benedict: men `13.75W + 5H - 6.76A + 66`, women `9.56W + 1.85H - 4.68A + 655`
- **BMR**, Mifflin-St Jeor: `10W + 6.25H - 5A + 5` for men, `- 161` for women
- **RMR**: Mifflin-St Jeor
- **Body fat**: YMCA method, from weight, waist, and for women also wrist, hips and forearm

`W` is weight in kg, `H` height in cm, `A` age in years.

**Walking calories** use a cubic model per kilogram and hour,
`a·v³ - b·v² + c·v + d`, where `v` is speed in km/h (capped at 7.5) and the
coefficients depend on the slope (-5% to +5%, see `config.surfaces`). Only speeds
between 1 and 7.5 km/h count as walking.

## Development

Requirements: Node.js 24 or newer, the NativeScript CLI 9 (`npm install -g nativescript`),
JDK 17 and the Android SDK.

```sh
npm ci
npm run lint      # ESLint
npm test          # unit tests in test/
ns run android    # build and run on a device or emulator
```

Set `ANDROID_HOME` if the SDK is not found, for example:

```sh
export ANDROID_HOME=$HOME/Android/Sdk
```

The tests cover the formulas, the calorie model, number parsing, GPX export and
the XML bindings. They run in plain Node, without a device.

## Release build

The release APK is signed with `calorie-burn-calculator.keystore` (alias `cbc`).
The keystore and its password are **not** in the repository (`*.keystore` is
ignored). Keep a separate backup: updates install over the existing app only
when they are signed with the same key.

Set the password in your shell before a build:

```sh
read -rs CBC_KEYSTORE_PASSWORD && export CBC_KEYSTORE_PASSWORD
```

Then build:

```sh
ns build android --release --env.production \
  --key-store-path calorie-burn-calculator.keystore \
  --key-store-password "$CBC_KEYSTORE_PASSWORD" \
  --key-store-alias cbc \
  --key-store-alias-password "$CBC_KEYSTORE_PASSWORD" \
  --copy-to calorie-burn-calculator.apk
```

Add `--aab` to produce an Android App Bundle for Google Play.

<details>
<summary>Older build commands</summary>

NativeScript 6:

```sh
tns build android --bundle --env.uglify --release --key-store-path calorie-burn-calculator.keystore --key-store-password "$CBC_KEYSTORE_PASSWORD" --key-store-alias cbc --key-store-alias-password "$CBC_KEYSTORE_PASSWORD" --copy-to calorie-burn-calculator.apk
```

Before NativeScript 6:

```sh
tns build android --release --key-store-path calorie-burn-calculator.keystore --key-store-password "$CBC_KEYSTORE_PASSWORD" --key-store-alias cbc --key-store-alias-password "$CBC_KEYSTORE_PASSWORD" --copy-to calorie-burn-calculator.apk
```

</details>

## Continuous integration

`.github/workflows/android.yml` runs on GitHub Actions:

| Trigger | What runs |
| --- | --- |
| Pull request | Lint and tests |
| Push to `master` | Lint, tests and a signed release APK, uploaded as a workflow artifact for 30 days |
| Tag `v*` | The same, and the APK is attached to a GitHub Release |

The build needs two repository secrets (Settings → Secrets and variables → Actions):

| Secret | Value |
| --- | --- |
| `CBC_KEYSTORE_BASE64` | The keystore file, base64 encoded (`base64 -w0 calorie-burn-calculator.keystore`) |
| `CBC_KEYSTORE_PASSWORD` | Password of the keystore and of the `cbc` alias |

To publish a release, bump `version` in `package.json`, then tag and push:

```sh
git tag v1.6.0
git push origin v1.6.0
```

## Permissions (Android)

| Permission | Used for |
| --- | --- |
| `ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION` | GPS tracking of walks |
| `FOREGROUND_SERVICE`, `FOREGROUND_SERVICE_LOCATION` | Tracking while the app is in the background |
| `POST_NOTIFICATIONS` | The ongoing tracking notification |
| `INTERNET`, `ACCESS_NETWORK_STATE` | Google Maps tiles |

The Google Maps API key is set in `App_Resources/Android/src/main/AndroidManifest.xml`.

## License

See [`app/LICENSE`](app/LICENSE).
