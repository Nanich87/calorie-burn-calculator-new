import { Application, ApplicationSettings } from '@nativescript/core';
import Theme from '@nativescript/theme';

Application.on(Application.readyEvent, () => {
    Theme.setMode(ApplicationSettings.getBoolean('darkTheme', false) ? Theme.Dark : Theme.Light);
});

Application.run({
    moduleName: 'app-root',
});

