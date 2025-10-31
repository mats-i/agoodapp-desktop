# AGoodApp Desktop

Universal desktop app for AGoodSport, AGoodMember and other AGoodID products, built with Electron.

## Snabbstart

### Development
```bash
npm start
```
Detta startar appen i development mode och pekar på `http://localhost:3000`.

**OBS:** Se till att din Next.js-app körs på port 3000 först!

### Bygga för produktion

#### Mac
```bash
npm run build:mac
```
Detta skapar en `.dmg`-fil i `dist/` mappen som du kan installera.

#### Windows
```bash
npm run build:win
```

#### Linux
```bash
npm run build:linux
```

## Funktioner

✅ Native Mac-app med egen ikon i Dock
✅ Native notifikationer (ingen Chrome-förvirring)
✅ Dark mode support
✅ Kan köras offline (om webbappen stödjer det)
✅ Auto-öppnar externa länkar i default browser
✅ DevTools i development mode

## Anpassa

### Ändra production URL
Redigera `main.js` och ändra `appUrl` till din production URL:
```javascript
const appUrl = 'https://din-domän.com';
```

### Lägg till ikon
1. Skapa en `assets/` mapp i projektets rot
2. Lägg till:
   - `icon.icns` (Mac)
   - `icon.ico` (Windows)
   - `icon.png` (Linux, 512x512px)

Du kan använda verktyg som [electron-icon-builder](https://www.npmjs.com/package/electron-icon-builder) för att generera alla format från en PNG:
```bash
npx electron-icon-builder --input=icon.png --output=assets
```

## Nästa steg

- [ ] Lägg till app-ikon
- [ ] Testa notifikationer
- [ ] Konfigurera auto-updates (via electron-updater)
- [ ] Lägg till Mac-menybar med shortcuts
- [ ] Signera app för distribution (kräver Apple Developer account)

## Distribution

### Mac App Store
1. Registrera Apple Developer account
2. Skapa certificates och provisioning profiles
3. Konfigurera `electron-builder` för Mac App Store
4. Kör `npm run build:mas`

### Direkt distribution
Distribuera `.dmg`-filen via din webbsida eller GitHub Releases.

För auto-updates, integrera [electron-updater](https://www.electron.build/auto-update).
