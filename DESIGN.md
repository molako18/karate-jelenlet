# Karate jelenléti napló – design

Irány: **natív telefonos alkalmazás érzet** (iOS/Android beállítások-szerű csoportosított listák), a klub piros jelével mint egyetlen erős kiemelőszínnel. Kevés díszítés, nagy koppintási felületek, egy kézzel használható alsó navigáció.

Összehasonlítási alap: az iOS Beállítások/Egészség és az Android Material 3 listás alkalmazások, valamint edzésnapló appok (pl. jelenléti/klub appok) mintái: nagy oldalcím, kártyába csoportosított listák, alsó tab sáv ikonnal, alulról felcsúszó lapok, műveletlap a ritka, veszélyes műveletekhez.

## Színek (szerepek)

| Szerep | Világos | Sötét |
|---|---|---|
| Háttér (`--bg`) | `#F2F2F7` | `#000000` |
| Felület / kártya (`--card`) | `#FFFFFF` | `#1C1C1E` |
| Másodlagos felület (`--card2`) | `#E9E9EE` | `#2C2C2E` |
| Szöveg (`--ink`) | `#111114` | `#F5F5F7` |
| Halvány szöveg (`--mut`) | `#6E6E76` | `#98989F` |
| Elválasztó (`--line`) | `#E2E2E7` | `#38383A` |
| Kiemelés, márka (`--red`) | `#E0161E` | `#FF453A` |
| Kiemelés halvány háttere (`--redsoft`) | `#FDE7E8` | `#3A1517` |
| Siker (`--ok`) | `#1F9D55` | `#30D158` |

A piros csak: jelen-pipa, elsődleges gomb, aktív fül, kiválasztott dátum, veszélyes művelet. Minden más szürke skála.

## Tipográfia
Rendszerbetű (SF Pro iPhone-on, Roboto Androidon): `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`.
- Nagy oldalcím: 32/1.1, 800
- Szekciócím: 13, 600, halvány, a csoport fölött
- Lista sor: 17/1.3, 500
- Másodlagos: 15 vagy 13, halvány
- Nagy szám (létszám, KPI): 40 / 28, 800, tabuláris számok

## Tér, forma
- Oldalmargó 16px, csoportok közt 24px.
- Sor magasság min. 52px, koppintási felület min. 44px.
- Sarkok: kártya 14px, gomb 12px, chip/pill 999px, lap (sheet) 20px felül.
- Árnyék csak lebegő elemeken (lap, naptár, toast).

## Komponensek
- **Alsó tab sáv**: ikon + felirat, áttetsző, elmosott háttér, aktív = piros.
- **Csoportosított lista**: kártyában sorok, köztük behúzott elválasztó.
- **Jelenlét sor**: öv csík + név + kör alakú pipa (jelen = piros kitöltött).
- **Lenyíló**: natív `select` pill formában az időszakokhoz.
- **Lebegő naptár**: középre nyíló ablak, két koppintással időszak.
- **Alsó lap**: tag adatai, azonnali mentés, kívülre koppintva bezárul.
- **Műveletlap**: a „⋯” gombról, Inaktiválás / Végleges törlés / Mégse.
- **Toast**: alul, a tab sáv fölött.
