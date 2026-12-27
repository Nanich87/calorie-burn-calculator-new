const language = {
    en: {
        monthNames: {
            '01': 'January',
            '02': 'February',
            '03': 'March',
            '04': 'April',
            '05': 'May',
            '06': 'June',
            '07': 'July',
            '08': 'August',
            '09': 'September',
            '10': 'October',
            '11': 'November',
            '12': 'December'
        },
        genders: {
            male: 'Male',
            female: 'Female',
        },
        units: {
            metric: {
                weight: 'Kilograms',
                shortWeight: 'kg',
                height: 'Centimeters',
                waist: 'Centimeters',
                wrist: 'Centimeters',
                hips: 'Centimeters',
                forearm: 'Centimeters',
                distance: 'Kilometers',
                shortDistance: 'km',
                shortSpeed: 'km/h',
                shortCalories: 'kcal',
                shortMeters: 'm'
            },
            imperial: {
                weight: 'Pounds',
                shortWeight: 'lbs',
                height: 'Inches',
                waist: 'Inches',
                wrist: 'Inches',
                hips: 'Inches',
                forearm: 'Inches',
                distance: 'Miles',
                shortDistance: 'mi',
                shortSpeed: 'mph',
                shortCalories: 'kcal',
                shortMeters: 'm'
            },
        },
        home: {
            progressTabTitle: 'Progress',
            progressTabDescription: 'Page size: ',
            entries: ' entries',
            statsTabTitle: 'Stats',
            calorieBurnTabTitle: 'Calorie Burn',
            calorieBurnTabDescription: 'Walking Calorie Burn Calculator',
            chartTabTitle: 'Chart',
            chartDescription: 'Average weight by week for the last 3 months',
            appTitle: 'Calorie Burn',
            appSubtitle: 'Calculator',
            checkInButton: '\uf274 Check-In',
            calorieBurnButton: '\uf1ec Calculate Calorie Burn',
            weight: 'Weight:',
            walkDistance: 'Walk Distance:',
            walkTime: 'Walk Time:',
            minutes: 'minutes',
            seconds: 'seconds',
            averageWeight: 'Average Weight',
            year: 'Year',
            month: 'Month',
            week: 'Week',
            alerts: {
                entry: {
                    message: 'Please select an action:',
                    delete: 'Delete',
                    edit: 'Edit',
                    cancel: 'Cancel'
                },
                database: {
                    title: 'Error',
                    message: 'Could not connect to the database.',
                    ok: 'OK'
                }
            },
            messages: {
                notANumberWeightError: 'Please enter a valid weight.',
                negativeNumberWeightError: 'Weight must be a positive number.',
                notANumberDistanceError: 'Please enter a valid distance.',
                negativeNumberDistanceError: 'Distance must be a positive number.',
                negativeNumberWalkTimeError: 'Please enter a valid walk time.',
                entryDeleted: 'Entry deleted.',
            },
            menu: {
                calculators: {
                    title: 'Calculators',
                    items: {
                        rmr: 'Resting Metabolic Rate',
                        bmr: 'Basal Metabolic Rate',
                        bmi: 'Body Mass Index',
                        bfp: 'Body Fat Percentage',
                    }
                },
                libraries: {
                    title: 'Libraries',
                    items: {
                        foods: 'Foods',
                    }
                },
                activity: {
                    title: 'Activity',
                    items: {
                        walks: 'Walk History',
                    },
                },
                home: {
                    title: 'Home',
                    items: {
                        about: 'About',
                    },
                },
            },
        },
        addWeight: {
            pageTitle: 'Check-In',
            weightText: 'Weight:',
            date: 'Date:',
            backButton: 'Back',
            saveButton: '\uf0c7 Save',
            messages: {
                notANumberWeightError: 'Please enter a valid weight.',
                negativeNumberWeightError: 'Weight must be a positive number.',
                entrySuccessfullyAdded: 'Your entry was added.',
                entrySuccessfullyUpdated: 'Your entry was updated.'
            },
        },
        addFood: {
            pageTitle: 'Add Food',
            name: 'Name:',
            nameHint: 'Rice (white, cooked)',
            quantity: 'Quantity:',
            quantityHint: '100 grams',
            calories: 'Calories:',
            caloriesHint: '130',
            messages: {
                invalidNameError: 'Please enter a valid name.',
                invalidQuantityError: 'Please enter a valid quantity.',
                invalidCaloriesError: 'Please enter a valid number of calories.',
                entrySuccessfullyAdded: 'Your entry was added.',
                entrySuccessfullyUpdated: 'Your entry was updated.'
            },
        },
        calorieBurn: {
            pageTitle: 'Calorie Burn',
            backButton: 'Back',
            distance: 'Distance:',
            surfaceGrade: 'Surface Grade',
            calories: 'Calories Burned'
        },
        about: {
            pageTitle: 'About',
            backButton: 'Back',
            pageContent: '<p><h1>Calorie Burn Calculator</h1></p><p>Version: <b>1.6.0</b></p><p><h2>Calorie Burn Calculator</h2></p><p><i>This calculator estimates the calories you burn while walking a given distance. It takes into account the grade (incline) of the surface you walk on, your weight, and the total walking distance and time.</i></p><p><h2>Body Mass Index</h2></p><p><i>Body Mass Index (BMI) is a person\'s weight in kilograms divided by the square of height in meters. A high BMI can be an indicator of high body fatness. BMI can be used to screen for weight categories that may lead to health problems, but it does not diagnose the body fatness or health of an individual.</i></p><p><h2>Basal Metabolic Rate</h2></p><p><i>Basal metabolic rate (BMR) is the amount of energy expended while at rest in a neutrally temperate environment, in the post-absorptive state (meaning that the digestive system is inactive, which requires about twelve hours of fasting). The release of energy in this state is sufficient only for the functioning of the vital organs, such as the heart, lungs, brain and the rest of the nervous system, liver, kidneys, sex organs, muscles and skin. BMR decreases with age and with the loss of lean body mass. Increasing muscle mass increases BMR.</i></p><p><b>Harris-Benedict Equations:</b></p><p><i>Male (metric): BMR = (13.75 * WKG) + (5 * HC) - (6.76 * age) + 66</i></p><p><i>Female (metric): BMR = (9.56 * WKG) + (1.85 * HC) - (4.68 * age) + 655</i></p><p><b>Mifflin-St Jeor Equations (default):</b></p><p><i>Male (metric): BMR = (10 * WKG) + (6.25 * HC) - (5 * age) + 5</i></p><p><i>Female (metric): BMR = (10 * WKG) + (6.25 * HC) - (5 * age) - 161</i></p><p><i>WKG = Weight in Kilograms; HC = Height in Centimeters</i></p><p><h2>Resting Metabolic Rate</h2></p><p><b>Mifflin-St Jeor Equations:</b></p><p><i>Male (metric): RMR = (10 * WKG) + (6.25 * HC) - (5 * age) + 5</i></p><p><i>Female (metric): RMR = (10 * WKG) + (6.25 * HC) - (5 * age) - 161</i></p><p><i>WKG = Weight in Kilograms; HC = Height in Centimeters</i></p><p><b>Resources:</b></p><p>https://www.cdc.gov/healthyweight/assessing/bmi/</p><p><b>Graphics:</b></p><p>http://www.freepik.com/photoroyalty</p><p>http://www.freepik.com/freepik-exclusive-vectors</p>'
        },
        foods: {
            pageTitle: 'Foods',
            alerts: {
                entry: {
                    message: 'Please select an action:',
                    delete: 'Delete',
                    edit: 'Edit',
                    cancel: 'Cancel',
                },
                database: {
                    title: 'Error',
                    message: 'Could not connect to the database.',
                    ok: 'OK'
                },
            },
        },
        track: {
            notificationChannel: 'Walk tracking',
            notificationTitle: 'Tracking your walk',
            waitingForGps: 'Waiting for GPS...',
            walkSaved: 'Walk saved to history.',
            walkSaveError: 'Could not save the walk.',
            speedWarning: 'You are moving faster than walking pace: calories above {speed} are not fully counted.',
            pageTitle: 'Live Calorie Burn Tracker',
            averageSpeed: 'Average Speed',
            caloriesBurned: 'Calories Burned',
            totalDistance: 'Total Distance',
            totalTime: 'Total Time',
            startTime: 'Start Time',
            gpsAccuracy: 'GPS Accuracy',
            startButton: ' Start',
            stopButton: ' Stop',
            markerButton: ' Marker',
            shareMessage: 'I burned {calories} in {duration} of walking at an average speed of {speed}.',
            locationUnavailable: 'Location services are not available.',
            weightRequired: 'Please enter your weight on the Calorie Burn tab first.',
        },
        walks: {
            pageTitle: 'Walk History',
            detailsTitle: 'Walk',
            thisWeek: 'This week',
            thisMonth: 'This month',
            walksCount: 'walks',
            empty: 'No walks yet. Use the live tracker to record your first walk.',
            distance: 'Distance',
            duration: 'Duration',
            averageSpeed: 'Average Speed',
            calories: 'Calories Burned',
            start: 'Start',
            finish: 'Finish',
            exportGpx: 'Export GPX',
            alerts: {
                delete: {
                    title: 'Delete walk',
                    message: 'Delete this walk from the history?',
                    ok: 'Delete',
                    cancel: 'Cancel',
                },
                database: {
                    title: 'Error',
                    message: 'Could not connect to the database.',
                    ok: 'OK',
                },
            },
            messages: {
                deleted: 'Walk deleted.',
                error: 'Could not delete the walk.',
                gpxSaved: 'GPX file saved.',
                gpxError: 'Could not save the GPX file.',
            },
        },
        battery: {
            pageTitle: 'Background Tracking',
            description: 'To keep recording your walk while the screen is off, Android must not restrict this app in the background. Battery optimization can pause GPS tracking, and the recorded walk may come out shorter than it really was.',
            statusTitle: 'Status',
            statusOk: 'Unrestricted – background tracking is allowed.',
            statusRestricted: 'Optimized – tracking may stop when the screen is off.',
            stepsTitle: 'How to fix it',
            steps: "1. Tap the button below to open the app settings.\n2. Open \"Battery\" (or \"App battery usage\").\n3. Choose \"Unrestricted\" (or \"Don't optimize\").",
            openSettings: 'Open App Settings',
            vendorTitle: 'Additional step for your phone',
            vendors: {
                xiaomi: 'Xiaomi / Redmi / POCO: in the app settings, enable "Autostart" and set "Battery saver" to "No restrictions".',
                huawei: 'Huawei / Honor: Settings → Battery → App launch → find this app, switch to manual management and enable all three options.',
                samsung: 'Samsung: Settings → Battery → Background usage limits → make sure this app is not in "Sleeping apps" or "Deep sleeping apps".',
                oneplus: 'OnePlus / OPPO / realme: in the app settings → Battery usage, allow background activity.',
                vivo: 'vivo: Settings → Battery → Background power consumption management → allow high background power consumption for this app.',
            },
            guideDescription: 'Step-by-step guides for many phone models are available at dontkillmyapp.com.',
            openGuide: 'Open Guide',
            prompt: {
                title: 'Background tracking',
                message: 'Battery optimization is on for this app, so tracking may stop when the screen is off. Do you want to see how to turn it off?',
                showMe: 'Show me how',
                startAnyway: 'Start anyway',
                dontAsk: "Don't ask again",
            },
        },
        settings: {
            pageTitle: 'Settings',
            backButton: 'Back',
            themeTitle: 'Theme',
            themeDescription: 'Dark theme:',
            progressTitle: 'Progress',
            progressDescription: 'Number of entries to show:',
            unitsTitle: 'Units',
            languageTitle: 'Language',
            gps: 'GPS',
            map: 'Map',
            zoom: 'Zoom level:',
            backgroundTitle: 'Background Tracking',
            backgroundOpen: 'Details',
            db: {
                title: 'Database',
                buttonBackupTitle: 'Back Up',
                buttonRestoreTitle: 'Restore',
                messages: {
                    backup: {
                        success: 'Backup created successfully.',
                        error: 'Could not create the backup.',
                    },
                    restore: {
                        success: 'Database restored successfully.',
                        error: 'Could not restore the database.',
                    },
                },
                restoreConfirm: {
                    title: 'Restore database',
                    message: 'All current data will be replaced with the selected backup. Continue?',
                    ok: 'Restore',
                    cancel: 'Cancel',
                },
            },
            backup: 'Backup',
            restore: 'Restore',
            accuracy: 'Desired Accuracy (meters):',
            saveButton: '\uf0c7 Save',
            messages: {
                error: 'Some settings are invalid. Please check the values.',
                success: 'Settings saved.'
            }
        },
        rmr: {
            pageTitle: 'RMR Calculator',
            backButton: 'Back',
            pageDescription: 'Resting Metabolic Rate',
            weight: 'Weight:',
            height: 'Height:',
            age: 'Age:',
            years: 'Years',
            gender: 'Gender:',
            calcButton: '\uf1ec Calculate Resting Metabolic Rate',
            formulaNote: 'Calculated with the Mifflin-St Jeor equation, which was derived from measured resting energy expenditure. That is why the result matches the BMR calculator when it uses the Mifflin-St Jeor formula. In practice, BMR and RMR differ by less than 10%, and RMR is the value usually used for planning calorie intake.',
            messages: {
                notANumberWeightError: 'Please enter a valid weight.',
                negativeNumberWeightError: 'Weight must be a positive number.',
                notANumberHeightError: 'Please enter a valid height.',
                negativeNumberHeightError: 'Height must be a positive number.',
                notANumberAgeError: 'Please enter a valid age.',
                negativeNumberAgeError: 'Age must be a number between 1 and 120.',
            },
            alerts: {
                title: 'Resting Metabolic Rate',
                alertMessageStart: 'Your estimated RMR is ',
                alertMessageEnd: ' calories a day',
                ok: 'OK'
            }
        },
        bmr: {
            pageTitle: 'BMR Calculator',
            backButton: 'Back',
            pageDescription: 'Basal Metabolic Rate',
            weight: 'Weight:',
            height: 'Height:',
            age: 'Age:',
            years: 'Years',
            gender: 'Gender:',
            formula: 'Formula:',
            calcButton: '\uf1ec Calculate Basal Metabolic Rate',
            messages: {
                notANumberWeightError: 'Please enter a valid weight.',
                negativeNumberWeightError: 'Weight must be a positive number.',
                notANumberHeightError: 'Please enter a valid height.',
                negativeNumberHeightError: 'Height must be a positive number.',
                notANumberAgeError: 'Please enter a valid age.',
                negativeNumberAgeError: 'Age must be a number between 1 and 120.',
            },
            alerts: {
                title: 'Basal Metabolic Rate',
                alertMessageStart: 'Your estimated BMR is ',
                alertMessageEnd: ' calories a day',
                ok: 'OK'
            }
        },
        bmi: {
            pageTitle: 'BMI Calculator',
            backButton: 'Back',
            pageDescription: 'Body Mass Index',
            weight: 'Weight:',
            height: 'Height:',
            bmi: 'BMI:',
            bmiOptions: {
                a: 'Below 18.5',
                b: '18.5 – 24.9',
                c: '25 – 29.9',
                d: '30 or higher'
            },
            classification: 'Classification:',
            classificationOptions: {
                a: 'Underweight',
                b: 'Normal',
                c: 'Overweight',
                d: 'Obese'
            },
            calcButton: '\uf1ec Calculate Body Mass Index',
            messages: {
                notANumberWeightError: 'Please enter a valid weight.',
                negativeNumberWeightError: 'Weight must be a positive number.',
                notANumberHeightError: 'Please enter a valid height.',
                negativeNumberHeightError: 'Height must be a positive number.',
                notANumberAgeError: 'Please enter a valid age.',
                negativeNumberAgeError: 'Age must be a number between 1 and 120.',
            },
            alerts: {
                title: 'Body Mass Index',
                message: 'Your body mass index is ',
                ok: 'OK'
            }
        },
        bf: {
            pageTitle: 'Body Fat Calculator',
            backButton: 'Back',
            pageDescription: 'Body Fat Percentage',
            weight: 'Weight:',
            waist: 'Waist:',
            wrist: 'Wrist:',
            hips: 'Hips:',
            forearm: 'Forearm:',
            gender: 'Gender:',
            bf: 'Body Fat:',
            bfOptions: {
                a: 'Essential fat',
                b: 'Athletes',
                c: 'Fitness',
                d: 'Acceptable',
                e: 'Obese'
            },
            classificationWomen: 'Women (% fat)',
            classificationMen: 'Men (% fat)',
            calcButton: '\uf1ec Calculate Body Fat',
            messages: {
                notANumberWeightError: 'Please enter a valid weight.',
                negativeNumberWeightError: 'Weight must be a positive number.',
                notANumberWaistError: 'Please enter a valid waist measurement.',
                negativeNumberWaistError: 'Waist measurement must be a positive number.',
                notANumberWristError: 'Please enter a valid wrist measurement.',
                negativeNumberWristError: 'Wrist measurement must be a positive number.',
                notANumberHipsError: 'Please enter a valid hip measurement.',
                negativeNumberHipsError: 'Hip measurement must be a positive number.',
                notANumberForearmError: 'Please enter a valid forearm measurement.',
                negativeNumberForearmError: 'Forearm measurement must be a positive number.',
                implausibleResultError: 'The result is outside the realistic range. Please check your measurements and units.',
            },
            alerts: {
                title: 'Body Fat Percentage',
                message: 'Your body fat percentage is ',
                ok: 'OK'
            }
        }
    },
    bg: {
        monthNames: {
            '01': 'Януари',
            '02': 'Февруари',
            '03': 'Март',
            '04': 'Април',
            '05': 'Май',
            '06': 'Юни',
            '07': 'Юли',
            '08': 'Август',
            '09': 'Септември',
            '10': 'Октомври',
            '11': 'Ноември',
            '12': 'Декември'
        },
        genders: {
            male: 'Мъж',
            female: 'Жена',
        },
        units: {
            metric: {
                weight: 'Килограми',
                shortWeight: 'кг',
                height: 'Сантиметри',
                waist: 'Сантиметри',
                wrist: 'Сантиметри',
                hips: 'Сантиметри',
                forearm: 'Сантиметри',
                distance: 'Километри',
                shortDistance: 'км',
                shortSpeed: 'км/ч',
                shortCalories: 'ккал',
                shortMeters: 'м'
            },
            imperial: {
                weight: 'Фунтове',
                shortWeight: 'lb',
                height: 'Инчове',
                waist: 'Инчове',
                wrist: 'Инчове',
                hips: 'Инчове',
                forearm: 'Инчове',
                distance: 'Мили',
                shortDistance: 'мили',
                shortSpeed: 'мили/ч',
                shortCalories: 'ккал',
                shortMeters: 'м'
            },
        },
        home: {
            progressTabTitle: 'Прогрес',
            progressTabDescription: 'Показване на последните ',
            entries: ' записа',
            statsTabTitle: 'Обща статистика',
            calorieBurnTabTitle: 'Калории',
            calorieBurnTabDescription: 'Изгорени калории при ходене / разходка',
            chartTabTitle: 'Графика',
            chartDescription: 'Средно тегло по седмици за последните 3 месеца',
            appTitle: 'Изгорени калории',
            appSubtitle: 'Калкулатор',
            checkInButton: '\uf274 Регистрация на прогрес',
            calorieBurnButton: '\uf1ec Изгорени калории',
            weight: 'Тегло:',
            walkDistance: 'Изминато разстояние:',
            walkTime: 'Време:',
            minutes: 'минути',
            seconds: 'секунди',
            averageWeight: 'Средно тегло',
            year: 'Година',
            month: 'Месец',
            week: 'Седмица',
            alerts: {
                entry: {
                    message: 'Моля, изберете действие:',
                    delete: 'Изтриване',
                    edit: 'Редактиране',
                    cancel: 'Отказ'
                },
                database: {
                    title: 'Грешка',
                    message: 'Няма връзка с базата данни.',
                    ok: 'Добре'
                }
            },
            messages: {
                notANumberWeightError: 'Моля, въведете валидна стойност за тегло.',
                negativeNumberWeightError: 'Въведената стойност за тегло трябва да бъде положително число.',
                notANumberDistanceError: 'Моля, въведете валидна стойност за изминато разстояние.',
                negativeNumberDistanceError: 'Въведената стойност за изминато разстояние трябва да бъде положително число.',
                negativeNumberWalkTimeError: 'Въведената стойност за време трябва да бъде положително число.',
                entryDeleted: 'Записът беше изтрит.',
            },
            menu: {
                calculators: {
                    title: 'Калкулатори',
                    items: {
                        rmr: 'Метаболизъм в покой',
                        bmr: 'Базов метаболизъм',
                        bmi: 'Индекс на телесната маса',
                        bfp: 'Процент телесни мазнини',
                    },
                },
                libraries: {
                    title: 'Библиотека',
                    items: {
                        foods: 'Храни',
                    },
                },
                activity: {
                    title: 'Активност',
                    items: {
                        walks: 'История на разходките',
                    },
                },
                home: {
                    title: 'Други',
                    items: {
                        about: 'За приложението',
                    },
                },
            },
        },
        addWeight: {
            pageTitle: 'Регистрация',
            weightText: 'Тегло:',
            date: 'Дата:',
            backButton: 'Назад',
            saveButton: '\uf0c7 Запис',
            messages: {
                notANumberWeightError: 'Моля, въведете валидна стойност за тегло.',
                negativeNumberWeightError: 'Въведената стойност за тегло трябва да бъде положително число.',
                entrySuccessfullyAdded: 'Вашият запис беше добавен успешно.',
                entrySuccessfullyUpdated: 'Вашият запис беше редактиран успешно.'
            },
        },
        addFood: {
            pageTitle: 'Добави храна',
            name: 'Име:',
            nameHint: 'Ориз (бял, готвен)',
            quantity: 'Количество:',
            quantityHint: '100 грама',
            calories: 'Калории:',
            caloriesHint: '130',
            messages: {
                invalidNameError: 'Моля, въведете валидно име.',
                invalidQuantityError: 'Моля, въведете валидно количество.',
                invalidCaloriesError: 'Моля, въведете валидна стойност за калории.',
                entrySuccessfullyAdded: 'Вашият запис беше добавен успешно.',
                entrySuccessfullyUpdated: 'Вашият запис беше редактиран успешно.'
            },
        },
        calorieBurn: {
            pageTitle: 'Изгорени калории',
            backButton: 'Назад',
            distance: 'Разстояние:',
            surfaceGrade: 'Наклон на терена',
            calories: 'Изгорени калории'
        },
        about: {
            pageTitle: 'За приложението',
            backButton: 'Назад',
            pageContent: '<p><h1>Калкулатор за изгорени калории</h1></p><p>Версия: <b>1.6.0</b></p><p><h2>Калкулатор за изгорени калории</h2></p><p><i>Калкулаторът изчислява приблизително калориите, които изгаряте при ходене на дадено разстояние. Той отчита наклона на терена, по който вървите, теглото ви, както и общото разстояние и времето на ходене.</i></p><p><h2>Индекс на телесната маса</h2></p><p><i>Индексът на телесната маса (BMI) е теглото на човека в килограми, разделено на квадрата на височината му в метри. Високият BMI може да е показател за голямо количество телесни мазнини. Той се използва за определяне на тегловни категории, които могат да доведат до здравословни проблеми, но не е диагноза за телесните мазнини или здравето на конкретен човек.</i></p><p><h2>Базов метаболизъм</h2></p><p><i>Базовият метаболизъм (BMR) е количеството енергия, което тялото изразходва в покой, в неутрална температурна среда и в постабсорбтивно състояние (когато храносмилателната система не е активна, което изисква около дванадесет часа гладуване). Енергията, отделена в това състояние, стига само за работата на жизненоважните органи – сърцето, белите дробове, мозъка и останалата нервна система, черния дроб, бъбреците, половите органи, мускулите и кожата. Базовият метаболизъм намалява с възрастта и със загубата на чиста телесна маса, а увеличаването на мускулната маса го повишава.</i></p><p><b>Уравнения на Harris-Benedict:</b></p><p><i>Мъже (метрична система): BMR = (13.75 * Т) + (5 * В) - (6.76 * възраст) + 66</i></p><p><i>Жени (метрична система): BMR = (9.56 * Т) + (1.85 * В) - (4.68 * възраст) + 655</i></p><p><b>Уравнения на Mifflin-St Jeor (по подразбиране):</b></p><p><i>Мъже (метрична система): BMR = (10 * Т) + (6.25 * В) - (5 * възраст) + 5</i></p><p><i>Жени (метрична система): BMR = (10 * Т) + (6.25 * В) - (5 * възраст) - 161</i></p><p><i>Т = тегло в килограми; В = височина в сантиметри</i></p><p><h2>Метаболизъм в покой</h2></p><p><b>Уравнения на Mifflin-St Jeor:</b></p><p><i>Мъже (метрична система): RMR = (10 * Т) + (6.25 * В) - (5 * възраст) + 5</i></p><p><i>Жени (метрична система): RMR = (10 * Т) + (6.25 * В) - (5 * възраст) - 161</i></p><p><i>Т = тегло в килограми; В = височина в сантиметри</i></p><p><b>Източници:</b></p><p>https://www.cdc.gov/healthyweight/assessing/bmi/</p><p><b>Графики:</b></p><p>http://www.freepik.com/photoroyalty</p><p>http://www.freepik.com/freepik-exclusive-vectors</p>'
        },
        foods: {
            pageTitle: 'Храни',
            alerts: {
                entry: {
                    message: 'Моля, изберете действие:',
                    delete: 'Изтриване',
                    edit: 'Редакция',
                    cancel: 'Отказ',
                },
                database: {
                    title: 'Грешка',
                    message: 'Няма връзка с базата данни.',
                    ok: 'Добре'
                },
            },
        },
        track: {
            notificationChannel: 'Проследяване на разходка',
            notificationTitle: 'Проследяване на разходката',
            waitingForGps: 'Изчакване на GPS...',
            walkSaved: 'Разходката е запазена в историята.',
            walkSaveError: 'Разходката не може да бъде запазена.',
            speedWarning: 'Движите се по-бързо от ходене: калориите над {speed} не се отчитат изцяло.',
            pageTitle: 'Изгорени калории на живо',
            averageSpeed: 'Средна скорост',
            caloriesBurned: 'Изгорени калории',
            totalDistance: 'Изминато разстояние',
            totalTime: 'Общо време',
            startTime: 'Начало',
            gpsAccuracy: 'Точност на GPS',
            startButton: ' Старт',
            stopButton: ' Стоп',
            markerButton: ' Маркер',
            shareMessage: 'Изгорих {calories} за {duration} ходене със средна скорост {speed}.',
            locationUnavailable: 'Услугите за местоположение не са достъпни.',
            weightRequired: 'Моля, първо въведете теглото си в раздела „Калории“.',
        },
        walks: {
            pageTitle: 'История на разходките',
            detailsTitle: 'Разходка',
            thisWeek: 'Тази седмица',
            thisMonth: 'Този месец',
            walksCount: 'разходки',
            empty: 'Все още няма разходки. Използвайте проследяването на живо, за да запишете първата си разходка.',
            distance: 'Разстояние',
            duration: 'Продължителност',
            averageSpeed: 'Средна скорост',
            calories: 'Изгорени калории',
            start: 'Старт',
            finish: 'Финал',
            exportGpx: 'Експорт в GPX',
            alerts: {
                delete: {
                    title: 'Изтриване на разходка',
                    message: 'Да се изтрие ли тази разходка от историята?',
                    ok: 'Изтрий',
                    cancel: 'Отказ',
                },
                database: {
                    title: 'Грешка',
                    message: 'Няма връзка с базата данни.',
                    ok: 'Добре',
                },
            },
            messages: {
                deleted: 'Разходката е изтрита.',
                error: 'Разходката не може да бъде изтрита.',
                gpxSaved: 'GPX файлът е записан.',
                gpxError: 'GPX файлът не може да бъде записан.',
            },
        },
        battery: {
            pageTitle: 'Фоново проследяване',
            description: 'За да продължи записът на разходката при заключен екран, Android не трябва да ограничава приложението във фонов режим. Оптимизацията на батерията може да спре GPS проследяването и разходката да се запише по-кратка, отколкото е била.',
            statusTitle: 'Състояние',
            statusOk: 'Без ограничения – фоновото проследяване е разрешено.',
            statusRestricted: 'Оптимизирано – проследяването може да спре при заключен екран.',
            stepsTitle: 'Как да се поправи',
            steps: '1. Натиснете бутона отдолу, за да отворите настройките на приложението.\n2. Отворете „Батерия“ (или „Използване на батерията“).\n3. Изберете „Без ограничения“ (или „Без оптимизиране“).',
            openSettings: 'Настройки на приложението',
            vendorTitle: 'Допълнителна стъпка за вашия телефон',
            vendors: {
                xiaomi: 'Xiaomi / Redmi / POCO: в настройките на приложението включете „Автоматично стартиране“ и задайте „Пестене на батерия“ на „Без ограничения“.',
                huawei: 'Huawei / Honor: Настройки → Батерия → Стартиране на приложения → намерете приложението, превключете на ръчно управление и включете и трите опции.',
                samsung: 'Samsung: Настройки → Батерия → Ограничения за фоново използване → проверете дали приложението не е в „Приложения в спящ режим“ или „Приложения в дълбок спящ режим“.',
                oneplus: 'OnePlus / OPPO / realme: в настройките на приложението → Използване на батерията разрешете фоновата активност.',
                vivo: 'vivo: Настройки → Батерия → Управление на фоновата консумация → разрешете висока фонова консумация за приложението.',
            },
            guideDescription: 'Подробни инструкции за много модели телефони има на dontkillmyapp.com (на английски).',
            openGuide: 'Отвори ръководството',
            prompt: {
                title: 'Фоново проследяване',
                message: 'Оптимизацията на батерията е включена за приложението и проследяването може да спре при заключен екран. Искате ли да видите как да я изключите?',
                showMe: 'Покажи ми как',
                startAnyway: 'Започни въпреки това',
                dontAsk: 'Не питай повече',
            },
        },
        settings: {
            pageTitle: 'Настройки',
            backButton: 'Назад',
            themeTitle: 'Тема',
            themeDescription: 'Тъмна:',
            progressTitle: 'Прогрес',
            progressDescription: 'Ограничение на показваните записи:',
            unitsTitle: 'Мерни единици',
            languageTitle: 'Език',
            gps: 'GPS',
            map: 'Карта',
            zoom: 'Ниво на увеличение:',
            backgroundTitle: 'Фоново проследяване',
            backgroundOpen: 'Подробности',
            db: {
                title: 'База данни',
                buttonBackupTitle: 'Архивиране',
                buttonRestoreTitle: 'Възстановяване',
                messages: {
                    backup: {
                        success: 'Базата данни беше архивирана успешно.',
                        error: 'Базата данни не може да бъде архивирана.',
                    },
                    restore: {
                        success: 'Базата данни беше възстановена успешно.',
                        error: 'Базата данни не може да бъде възстановена.',
                    },
                },
                restoreConfirm: {
                    title: 'Възстановяване на базата данни',
                    message: 'Всички текущи данни ще бъдат заменени с избрания архив. Продължаване?',
                    ok: 'Възстанови',
                    cancel: 'Отказ',
                },
            },
            accuracy: 'Желана точност (в метри):',
            saveButton: '\uf0c7 Запис',
            messages: {
                error: 'Невалидни настройки.',
                success: 'Настройките бяха записани успешно.'
            }
        },
        rmr: {
            pageTitle: 'Калкулатор за RMR',
            backButton: 'Назад',
            pageDescription: 'Метаболизъм в покой',
            weight: 'Тегло:',
            height: 'Височина:',
            age: 'Възраст:',
            years: 'Години',
            gender: 'Пол:',
            calcButton: '\uf1ec Изчисляване на RMR',
            formulaNote: 'Изчислява се с уравнението на Mifflin-St Jeor, което е изведено от измерен разход на енергия в покой. Затова резултатът съвпада с BMR калкулатора при избрана формула Mifflin-St Jeor: на практика BMR и RMR се различават с по-малко от 10%, а RMR е стойността, която обикновено се използва при планиране на приема на калории.',
            messages: {
                notANumberWeightError: 'Моля, въведете валидна стойност за тегло.',
                negativeNumberWeightError: 'Въведената стойност за тегло трябва да бъде положително число.',
                notANumberHeightError: 'Моля, въведете валидна стойност за височина.',
                negativeNumberHeightError: 'Въведената стойност за височина трябва да бъде положително число.',
                notANumberAgeError: 'Моля, въведете възраст.',
                negativeNumberAgeError: 'Въведената стойност за възраст трябва да бъде от 1 до 120.',
            },
            alerts: {
                title: 'Метаболизъм в покой',
                alertMessageStart: 'Вашият приблизително изчислен метаболизъм в покой е ',
                alertMessageEnd: ' калории дневно',
                ok: 'Добре'
            }
        },
        bmr: {
            pageTitle: 'Калкулатор за BMR',
            backButton: 'Назад',
            pageDescription: 'Базов метаболизъм',
            weight: 'Тегло:',
            height: 'Височина:',
            age: 'Възраст:',
            years: 'Години',
            gender: 'Пол:',
            formula: 'Формула:',
            calcButton: '\uf1ec Изчисляване на BMR',
            messages: {
                notANumberWeightError: 'Моля, въведете валидна стойност за тегло.',
                negativeNumberWeightError: 'Въведената стойност за тегло трябва да бъде положително число.',
                notANumberHeightError: 'Моля, въведете валидна стойност за височина.',
                negativeNumberHeightError: 'Въведената стойност за височина трябва да бъде положително число.',
                notANumberAgeError: 'Моля, въведете възраст.',
                negativeNumberAgeError: 'Въведената стойност за възраст трябва да бъде от 1 до 120.',
            },
            alerts: {
                title: 'Базов метаболизъм',
                alertMessageStart: 'Вашият приблизително изчислен базов метаболизъм е ',
                alertMessageEnd: ' калории дневно',
                ok: 'Добре'
            }
        },
        bmi: {
            pageTitle: 'Калкулатор за BMI',
            backButton: 'Назад',
            pageDescription: 'Индекс на телесната маса',
            weight: 'Тегло:',
            height: 'Височина:',
            bmi: 'Индекс:',
            bmiOptions: {
                a: 'под 18.5',
                b: '18.5 – 24.9',
                c: '25 – 29.9',
                d: '30 и повече'
            },
            classification: 'Класификация:',
            classificationOptions: {
                a: 'поднормено тегло',
                b: 'нормално тегло',
                c: 'наднормено тегло',
                d: 'затлъстяване'
            },
            calcButton: '\uf1ec Изчисляване на BMI',
            messages: {
                notANumberWeightError: 'Моля, въведете валидна стойност за тегло.',
                negativeNumberWeightError: 'Въведената стойност за тегло трябва да бъде положително число.',
                notANumberHeightError: 'Моля, въведете валидна стойност за височина.',
                negativeNumberHeightError: 'Въведената стойност за височина трябва да бъде положително число.',
            },
            alerts: {
                title: 'Индекс на телесната маса',
                message: 'Вашият индекс на телесната маса е ',
                ok: 'Добре'
            }
        },
        bf: {
            pageTitle: 'Калкулатор за телесни мазнини',
            backButton: 'Назад',
            pageDescription: 'Процент телесни мазнини',
            weight: 'Тегло:',
            waist: 'Талия:',
            wrist: 'Китка:',
            hips: 'Ханш:',
            forearm: 'Предмишница:',
            gender: 'Пол:',
            bf: 'Класификация:',
            bfOptions: {
                a: 'Есенциални мазнини',
                b: 'Атлети',
                c: 'Във форма',
                d: 'Приемливо',
                e: 'Затлъстяване'
            },
            classificationWomen: 'Жени (% мазнини)',
            classificationMen: 'Мъже (% мазнини)',
            calcButton: '\uf1ec Изчисляване на телесните мазнини',
            messages: {
                notANumberWeightError: 'Моля, въведете валидна стойност за тегло.',
                negativeNumberWeightError: 'Въведената стойност за тегло трябва да бъде положително число.',
                notANumberWaistError: 'Моля, въведете валидна стойност за талия.',
                negativeNumberWaistError: 'Въведената стойност за талия трябва да бъде положително число.',
                notANumberWristError: 'Моля, въведете валидна стойност за китка.',
                negativeNumberWristError: 'Въведената стойност за китка трябва да бъде положително число.',
                notANumberHipsError: 'Моля, въведете валидна стойност за ханш.',
                negativeNumberHipsError: 'Въведената стойност за ханш трябва да бъде положително число.',
                notANumberForearmError: 'Моля, въведете валидна стойност за предмишница.',
                negativeNumberForearmError: 'Въведената стойност за предмишница трябва да бъде положително число.',
                implausibleResultError: 'Резултатът е извън реалистичния диапазон. Моля, проверете измерванията и мерните единици.',
            },
            alerts: {
                title: 'Процент телесни мазнини',
                message: 'Вашият процент телесни мазнини е ',
                ok: 'Добре'
            }
        }
    }
};

module.exports = language;