# Karate jelenléti napló

Egyszerű online jelenléti napló karate edzésekhez. Az edzők edzés elején névsor alapján kipipálják, ki van jelen, a korábbi edzések visszanézhetők, választható időszakra részvételi arány látszik, és a Vizsga fül megmutatja, ki mikor mehet a következő övért.

Az oldal GitHub Pages-en fut, az adatok a Google Firebase ingyenes adatbázisában vannak. Csak az a Google-fiók látja és módosítja az adatokat, amelyiknek az e-mail-címe szerepel a `firestore.rules` listájában.

## Egyszeri beállítás (kb. 10–15 perc)

### 1. Firebase projekt
1. Nyisd meg: https://console.firebase.google.com → **Create a project** (Projekt létrehozása). Név pl. `karate-jelenlet`. A Google Analytics kikapcsolható.
2. Bal oldalt **Build → Authentication → Get started → Sign-in method → Google** → kapcsold be (Enable), adj meg támogatási e-mail-címet → **Save**.
3. **Build → Firestore Database → Create database** → helynek válassz európait (pl. `europe-central2`, Varsó) → **Start in production mode**.
4. A Firestore-ban nyisd meg a **Rules** fület, töröld a tartalmát, másold be a [`firestore.rules`](firestore.rules) fájl tartalmát, írd át a két e-mail-címet a két edzőére → **Publish**.
5. Fogaskerék → **Project settings** → lent **Your apps** → web ikon (`</>`) → adj nevet, a Hosting-ot NEM kell bejelölni → **Register app**. A megjelenő `firebaseConfig` értékeit másold át a [`firebase-config.js`](firebase-config.js) fájlba (GitHubon a ceruza ikonnal szerkeszthető), és mentsd (Commit changes).
6. **Authentication → Settings → Authorized domains → Add domain**: `molako18.github.io`

### 2. GitHub Pages
1. A tárolóban: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, Branch: `main`, mappa: `/ (root)` → **Save**.
2. Pár perc múlva az oldal elérhető: `https://molako18.github.io/karate-jelenlet/`

Megjegyzés: ingyenes GitHub fióknál a Pages csak **nyilvános** tárolóból működik. Ehhez: **Settings → General → Danger Zone → Change visibility → Public**. Ez biztonságos: a tárolóban csak az oldal kódja van, a névsor és a jelenlét a Firebase-ben, ahová csak a felvett fiókok férnek hozzá. (GitHub Pro előfizetéssel a tároló privát maradhat.)

## Használat
- Belépés a „Belépés Google-fiókkal” gombbal.
- **Jelenlét**: válaszd ki a napot, koppints a nevekre.
- **Statisztika**: időszak választás, részvételi arány, napló táblázat.
- **Vizsga**: vizsgafeltételek beállítása, becsült vizsgadátum, „Vizsgázott” gomb.
- **Névsor és edzésnapok**: tagok felvétele, öv, utolsó vizsga, heti edzésnapok.

## Új edző hozzáadása / elvétele
Firebase konzol → Firestore Database → Rules → írd be vagy töröld az e-mail-címet a listában → **Publish**.
