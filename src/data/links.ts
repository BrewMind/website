/**
 * Der App-Store-Eintrag, seit 2026-12-11 öffentlich (Version 1.0). Mit
 * Länderpfad /de/: ohne ihn liefert apps.apple.com eine 404, und den
 * US-Store gibt es nicht, weil BrewMind dort nicht angeboten wird. Ein Ort
 * für Hero, App-Abschnitt und „BrewMind holen“ auf /r/ und /e/.
 */
export const APP_STORE_ID = '6806380656';
export const APP_STORE_URL = `https://apps.apple.com/de/app/brewmind-espresso-coach/id${APP_STORE_ID}`;

/**
 * Der TestFlight-Link der Website, für alle, die neue Versionen vor dem
 * App Store testen. Jeder Kanal hat einen eigenen Link, damit App Store
 * Connect zählen kann, woher die Tester kommen; dieser hier gehört der
 * Website und darf nirgends sonst auftauchen. Liste aller Links:
 * brewmind-core/socials/beta-links.md
 */
export const TESTFLIGHT_URL = 'https://testflight.apple.com/join/9VptC31s';

/**
 * Android laeuft als geschlossener Test in Google Play. Zugelassen ist, wer
 * der Google-Gruppe beitritt (Beitritt offen fuer alle); erst danach zeigt der
 * Teilnahme-Link die Seite "Tester werden", sonst kommt dort ein 404.
 */
export const ANDROID_GROUP_URL = 'https://groups.google.com/g/brewmind-beta';
export const ANDROID_TESTING_URL = 'https://play.google.com/apps/testing/app.brewmind.core';

/**
 * Store-Eintrag fuer Tester. Solange es keine Produktionsversion gibt, findet
 * die Suche im Play Store die App nicht; Tester kommen nur ueber diesen Link
 * hin (Google Play Console Hilfe 9845334: Store-URL mit Testern teilen).
 */
export const ANDROID_STORE_URL = 'https://play.google.com/store/apps/details?id=app.brewmind.core';
