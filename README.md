# codewe.ai · Biuro w WorkAdventure

Mapa dla zespołu do 10 osób. Po lewej jest gabinet prezesa z miejscem do wyciszenia się, po prawej sala Daily. Na dole są dwie salki 1:1.

![Plan biura](biuro-codewe.png)

[Instrukcja korzystania z biura](START.md) · [Podgląd offline do pobrania](spacer.html)

## Własna mapa

W WorkAdventure wybierz **Custom** i podaj publiczny adres pliku `biuro.json`. Pliki do hostowania znajdują się w katalogu `docs`. Mapa wymaga też pliku PNG i skryptu JS z tego samego katalogu.

## Aktualizacja

1. Edytuj `biuro.tmj` w Tiled. Kafelki są w `codewe.png`, a skrypt strefy w `office.js`.
2. Uruchom `npm ci` i `npm run buildmap`.
3. Zapisz zmiany źródeł i katalogu `docs` w Git i wyślij je na `main`.
4. Aby uaktualnić gałąź GitHub Pages, wykonaj `git subtree push --prefix docs origin gh-pages`.

Pliki podglądu PNG i HTML przedstawiają pierwszą wersję biura. Edycja w Tiled nie zmienia ich automatycznie.
