# Distribution till agoodsport.se

## Filer att ladda upp

Du har två alternativ för distribution:

### 1. ZIP-fil (Rekommenderat för nu)
**Fil:** `AGoodMember-1.0.0-arm64-mac.zip` (9 MB)
**För:** Apple Silicon Macs (M1, M2, M3)

### 2. DMG-fil (Om den finns)
**Fil:** `AGoodMember-1.0.0-arm64.dmg`
**För:** Apple Silicon Macs (M1, M2, M3)
**Fördel:** Snyggare installationsupplevelse med drag-and-drop

## Steg för att publicera på agoodsport.se

### Alternativ 1: Ladda upp direkt till webbserver

1. Skapa en mapp på din webbserver: `/downloads/` eller `/apps/`
2. Ladda upp filen via FTP/SFTP
3. Skapa en nedladdningssida på agoodsport.se

### Alternativ 2: Använd GitHub Releases (Rekommenderat)

1. Skapa ett GitHub repo för desktop-appen
2. Pusha koden till GitHub
3. Skapa en ny Release
4. Ladda upp ZIP/DMG som assets
5. Länka till GitHub Release från agoodsport.se

**Fördelar:**
- Gratis hosting
- Automatisk versionhantering
- Användare kan se changelog
- Kan automatisera med GitHub Actions

### Alternativ 3: Använd Vercel (Enklast)

1. Skapa en enkel Next.js-sida för nedladdning
2. Lägg ZIP/DMG i `public/downloads/`
3. Deploya till Vercel
4. Länka från agoodsport.se

## Exempel på nedladdningssida HTML

```html
<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Ladda ner AGoodMember Desktop</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      max-width: 800px;
      margin: 50px auto;
      padding: 20px;
      line-height: 1.6;
    }
    .download-button {
      display: inline-block;
      padding: 15px 30px;
      background: #007AFF;
      color: white;
      text-decoration: none;
      border-radius: 8px;
      font-weight: 600;
      margin: 20px 0;
    }
    .download-button:hover {
      background: #0056b3;
    }
    .requirements {
      background: #f5f5f5;
      padding: 20px;
      border-radius: 8px;
      margin: 20px 0;
    }
  </style>
</head>
<body>
  <h1>AGoodMember Desktop</h1>
  <p>Native Mac-app för AGoodMember med stöd för notifikationer och offline-åtkomst.</p>

  <a href="/downloads/AGoodMember-1.0.0-arm64-mac.zip" class="download-button">
    📥 Ladda ner för Mac (Apple Silicon)
  </a>

  <div class="requirements">
    <h3>Systemkrav</h3>
    <ul>
      <li>macOS 11 (Big Sur) eller senare</li>
      <li>Apple Silicon (M1, M2, M3)</li>
      <li>~10 MB ledigt utrymme</li>
    </ul>
  </div>

  <h3>Installation</h3>
  <ol>
    <li>Ladda ner ZIP-filen</li>
    <li>Dubbelklicka för att packa upp</li>
    <li>Dra AGoodMember.app till din Applications-mapp</li>
    <li>Första gången: Högerklicka → Öppna (för att godkänna osignerad app)</li>
  </ol>

  <h3>Funktioner</h3>
  <ul>
    <li>✅ Native Mac-app med egen ikon i Dock</li>
    <li>✅ Native push-notifikationer</li>
    <li>✅ Dark mode support</li>
    <li>✅ Snabbare än webbversion</li>
  </ul>

  <p><small>Version 1.0.0 - Senast uppdaterad: 31 oktober 2025</small></p>
</body>
</html>
```

## Säkerhetsvarning

⚠️ **Viktig information:**

Eftersom appen inte är signerad med ett Apple Developer Certificate kommer användare att se en varning första gången de öppnar appen:

**Lösning för användare:**
1. Högerklicka på AGoodMember.app
2. Välj "Öppna"
3. Klicka "Öppna" i dialogrutan

**För att undvika detta i framtiden:**
1. Registrera Apple Developer Program ($99/år)
2. Skaffa Developer ID Certificate
3. Signera appen med `electron-builder`
4. Notarisera appen hos Apple

## Auto-updates (Framtida feature)

För att lägga till automatiska uppdateringar:

```bash
npm install electron-updater
```

Konfigurera i `package.json`:
```json
"build": {
  "publish": {
    "provider": "github",
    "owner": "ditt-github-användarnamn",
    "repo": "agoodmember-desktop"
  }
}
```

Detta gör att appen automatiskt letar efter nya versioner på GitHub Releases.

## Support

Om användare har problem:
- Kolla att de har macOS 11 eller senare
- Kolla att de har Apple Silicon (M1/M2/M3)
- För Intel Macs: Bygg med `electron-builder --mac --x64`
