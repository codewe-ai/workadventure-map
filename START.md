# codewe.ai · Biuro dla 10 osób

## Jak korzystać

Otwórz spacer.html w przeglądarce. Klikaj miejsca na mapie albo poruszaj się strzałkami. Przycisk „Daily × 10” pokazuje obsadę stołu. To lokalny podgląd układu i efektów bez kamery, mikrofonu i połączeń z serwerem.

| Miejsce | Działanie w WorkAdventure |
| --- | --- |
| Daily po prawej | Dziesięć miejsc. Wejście otwiera Jitsi. |
| Prezes po lewej | Wejście do gabinetu automatycznie otwiera osobne Jitsi. Przejście na niebieski dywan kończy udział w spotkaniu. Po zejściu z dywanu do części z biurkiem Jitsi otworzy się ponownie. |
| Niebieski dywan z łóżkiem i kanapą | Strefa ciszy do rozmów poza WorkAdventure i na czas AFK. Wyłącza bąbelki, nie uruchamia Jitsi. WorkAdventure sygnalizuje ciszę, a nie ręcznie ustawiony status nieobecności. |
| 1:1 A i B | Podejdź do drugiej osoby przy fotelach. Rozmowa odbywa się w zwykłym bąbelku. Brak blokady wejścia i limitu dwóch rozmówców. |
| Hol | Wszystkie 10 pól startowych pod logo jest wyciszonych. Poza tą strefą wracają zwykłe bąbelki. |

Projekt przewiduje 10 osób jednocześnie. Mapa nie egzekwuje limitu logowań.

## Wgranie przez administratora

1. Rozpakuj ZIP. Do edycji w Tiled służy biuro.tmj. Zachowaj obok codewe.png i office.js. Warstwy Kolizje i start znajdują się pod podłogą.
2. Zainstaluj Node.js 22 lub 24 z npm. Otwórz terminal w katalogu zawierającym package.json. Wykonaj `npm ci`, potem `npm run buildmap`. Powstanie katalog dist z mapą, zoptymalizowanymi kafelkami oraz skryptem.
3. Z panelu administracyjnego swojego świata pobierz adres Map Storage i klucz API. Wykonaj `npm run upload`. Podaj je w terminalu i wybierz **nowy, pusty katalog**, np. codewe-biuro-v1. Wysyłka zastępuje wcześniejszą zawartość wskazanego katalogu. Nie udostępniaj plików .env ani .env.secret.
4. W panelu świata otwórz nową mapę biuro.wam. Połącz się z dwóch kont i sprawdź po kolei bąbelek, Jitsi w Daily, spotkanie u prezesa oraz strefę ciszy. Mapa korzysta z Jitsi skonfigurowanego w tym świecie. Efekt świetlny wymaga włączonych skryptów mapy.

[Publikowanie w WorkAdventure](https://docs.workadventu.re/map-building/tiled-editor/publish/wa-hosted/) · [Jitsi](https://docs.workadventu.re/map-building/tiled-editor/meeting-rooms/) · [Strefy ciszy](https://docs.workadventu.re/map-building/tiled-editor/special-zones/) · [Skrypty](https://docs.workadventu.re/developer/map-scripting/)

## Sekrety dla administratora

Za donicami między drukarką a ekspresem jest sześć pól strefy „gendruk”. Wejdź tam z boku. Jitsi uruchomi się automatycznie. Skrypt office.js pokaże zielone światło i napis tylko osobie w strefie, a po wyjściu je ukryje. Ukrycie jest efektem wizualnym i nie ogranicza dostępu. W prawym górnym rogu sali Daily co kilka sekund mruga małpka.

Grafika kafelkowa przygotowana do tego projektu. Logo pochodzi z [codewe.ai](https://codewe.ai/).
