# Poradnik Wdrożeniowy: Strona dla Psychologa

Ten plik pomoże Ci krok po kroku uruchomić i skonfigurować Twoją nową podstronę na wybranym hostingu. Całość została maksymalnie uproszczona, by każdy, nawet bez wiedzy technicznej, poradził sobie z wdrożeniem.

## 1. Jak wrzucić pliki na serwer (hosting)?

Aby strona była widoczna w Internecie, musisz przesłać wygenerowane pliki na swój hosting (np. po kupieniu usług w firmach typu CyberFolks, LH.pl, ovh itp.).

1. Zaloguj się do Panelu Klienta swojego hostingu i znajdź narzędzie **"Menadżer Plików"** (File Manager) albo skorzystaj z darmowego programu typu **FileZilla** do wysłania plików przez tzw. połączenie "FTP".
2. Wejdź do folderu głównego Twojej domeny (zazwyczaj nazywa się on `public_html` lub nazywa się dokładną nazwą Twojej domeny np. `twojadomena.pl`).
3. Z folderu "Strona dla psychologa" przekopiuj **wszystkie pliki i foldery**, które dla Ciebie wygenerowałem:
   - folder `css`
   - folder `images`
   - folder `js`
   - pliki html: `index.html`, `o-mnie.html`, `uslugi.html`, `pytania.html`, `kontakt.html`
   - pliki ukryte i konfiguracyjne: `.htaccess`, `sitemap.xml`, `robots.txt`
   *(Upewnij się, że przesyłasz te elementy luźno, a nie spakowane w jeden główny folder!)*

## 2. Gdzie zmienić zdjęcia?

Wszystkie zdjęcia, których używa strona, znajdują się w folderze `/images/`. Uporządkowałem je dla Ciebie pod nazwami takimi jak:
- `zdjecię_lekarza.png` - zdjęcie na stronie głównej
- `o-mnie.png` - zdjęcie w sekcji O Mnie
- `uslugi.png` - zdjęcie przy usługach

**Instrukcja zamiany:**
Jeśli w przyszłości zechcesz podmienić grafikę, po prostu wejdź do folderu `images` na swoim komputerze i usuń np. `uslugi.png`, po czym wstaw tam swoje zdjęcie upewniając się, że nazwiesz je dokładnie tak samo (`uslugi.png`). Następnie zaktualizuj też ten podmieniony plik na swoim serwerze (podmieniasz go w Menadżerze Plików hostingu).

## 3. Jak podpiąć Analytics i Piksel Facebooka?

W każdym z pięciu plików `.html`, w linijkach u samej góry pliku (w sekcji nazywającej się `<head>`), zostawiłem wykomentowane specjalne "miejsce" (Placeholder) na Twoje skrypty. 

Jeżeli w przyszłości zdecydujesz się podpiąć narzędzia śledzące (np. Google Analytics), to skrypt od Google'a musisz wkleić zamiast tych zielonych (lub szarych, zależy w jakim programie otworzysz) wykomentowanych linijek, w każdym pliku od `index.html` po `kontakt.html`.

Szukaj zawsze takiego fragmentu:
```html
<!-- Skrypty Analityczne (np. Google Analytics, Facebook Pixel) -->
<!-- 
<script async src="https://www.googletagmanager.com/gtag/js?id=TWOJE-ID-TUTAJ"></script>
...
-->
```
Wyrzuć tę zawartość wraz ze strzałkami `<!--` i `-->` i w to wolne miejsce wklej skrypt prosto z Google Analytics.

## 4. Ostatnie szlify pod SEO
- Pamiętaj, aby edytując pliki `.html`, wyszukać w nich linijkę `https://twojadomena.pl` (szczególnie w `sitemap.xml` i tagach Schema w części `<head>`) i podmienić to na **swój prawdziwy adres**.

Powodzenia!
