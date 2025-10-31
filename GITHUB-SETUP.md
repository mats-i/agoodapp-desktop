# Publicera AGoodMember Desktop på GitHub

## ✅ Git är klart!
Projektet är redan committat lokalt.

## 📋 Steg för att publicera på GitHub:

### 1. Skapa GitHub Repository (via webbläsaren)

1. Gå till: https://github.com/new
2. Fyll i:
   - **Repository name:** `agoodmember-desktop`
   - **Description:** `AGoodMember Desktop - Native Mac app for AGoodSport`
   - **Public** (så användare kan ladda ner)
   - **KRYSSA INTE I** "Initialize this repository with a README" (vi har redan filer)
3. Klicka "Create repository"

### 2. Pusha koden till GitHub

Kör dessa kommandon i terminalen:

```bash
cd /Users/matsingerdal/Documents/GitHub/agoodmember-desktop

# Lägg till GitHub som remote (byt ditt-github-användarnamn)
git remote add origin https://github.com/agoodid/agoodmember-desktop.git

# Pusha koden
git push -u origin main
```

### 3. Skapa första Release

1. Gå till ditt nya repo på GitHub
2. Klicka på "Releases" (till höger på sidan)
3. Klicka "Create a new release"
4. Fyll i:
   - **Tag:** `v1.0.0`
   - **Release title:** `AGoodMember Desktop v1.0.0`
   - **Description:**
   ```markdown
   ## 🎉 Första versionen av AGoodMember Desktop!

   En native Mac-app för AGoodSport med:
   - ✅ Native push-notifikationer
   - ✅ Dark mode support
   - ✅ Snabbare än webbversion
   - ✅ Fungerar offline (när det är möjligt)

   ### 📥 Installation

   1. Ladda ner ZIP-filen nedan
   2. Dubbelklicka för att packa upp
   3. Dra AGoodMember.app till din Applications-mapp
   4. Första gången: Högerklicka → Öppna (för att godkänna osignerad app)

   ### 💻 Systemkrav

   - macOS 11 (Big Sur) eller senare
   - Apple Silicon (M1, M2, M3)

   ### ⚠️ Säkerhetsvarning

   Eftersom appen inte är signerad kommer macOS att varna första gången:
   1. Högerklicka på AGoodMember.app
   2. Välj "Öppna"
   3. Klicka "Öppna" i dialogrutan
   ```

5. **Ladda upp filen:**
   - Dra och släpp: `/Users/matsingerdal/Documents/GitHub/agoodmember-desktop/dist/AGoodMember-1.0.0-arm64-mac.zip`
   - Eller klicka "Attach binaries by dropping them here or selecting them"

6. Klicka "Publish release"

## ✅ Klar!

Din nedladdningslänk blir nu:
```
https://github.com/agoodid/agoodmember-desktop/releases/latest/download/AGoodMember-1.0.0-arm64-mac.zip
```

Detta är exakt den länk som redan finns i user-menyn! 🎉

## 🔄 Framtida uppdateringar

När du vill släppa en ny version:

1. **Bygg ny version:**
   ```bash
   cd /Users/matsingerdal/Documents/GitHub/agoodmember-desktop

   # Uppdatera version i package.json (t.ex. 1.1.0)

   # Bygga
   npm run build:mac
   ```

2. **Commit och pusha:**
   ```bash
   git add .
   git commit -m "chore: Release v1.1.0"
   git push
   ```

3. **Skapa ny Release på GitHub:**
   - Samma steg som ovan men med ny version (v1.1.0)
   - Ladda upp den nya ZIP-filen

4. **Användare får automatisk länk:**
   - Eftersom vi använder `/releases/latest/download/` kommer användare alltid få senaste versionen!

## 🚀 Bonus: Auto-updates

För att lägga till automatiska uppdateringar senare:

1. Installera electron-updater:
   ```bash
   npm install electron-updater
   ```

2. Konfigurera i package.json:
   ```json
   "build": {
     "publish": {
       "provider": "github",
       "owner": "agoodid",
       "repo": "agoodmember-desktop"
     }
   }
   ```

3. Appen kommer då automatiskt kolla efter uppdateringar på GitHub!

## 📞 Support

Om du behöver hjälp:
- Kolla att ditt GitHub-användarnamn är `agoodid`
- Eller ändra URL:en i steg 2 till ditt riktiga användarnamn
