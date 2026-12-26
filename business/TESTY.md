# Testy wydania 0.4.0 • 26.12.2026
Linux, Python 3.12, mcp 1.30.0, Chromium 158.0.8127.0. Wyniki dotyczą tej konfiguracji.

- 31/31 testów unittest. Testy klienta SDK przez STDIO, HTTP i SSE potwierdziły obsługę kodu, odrzucanie XML jako kodu, kontrolę dostępu do HTTP i limity. 50/50 dodatkowych wywołań STDIO na fikcyjnych kodach (qa_summary.py).
- 50/50 przypadków w lokalnym index.html, w tym 26 XML Ministerstwa Finansów oraz 24 syntetyczne. 38 odczytów i 12 oczekiwanych odrzuceń. Osobno sprawdzono oba warianty na nowych próbkach, blokowanie duplikatu, cofnięcie zgody, CSV i oznaczenie Ezostylia.
- Test Review.html obejmował blokadę startową, błędne adresy i kody, zmianę danych, cofnięcie zgody i zawartość pobranego EML. Nie wysłano wiadomości. W obu formularzach podczas testu nie zarejestrowano żądań HTTP(S). To nie jest gwarancja dotycząca reszty systemu.
- Kontrola XSD poza aplikacją przez lxml z lokalnymi schematami FA(2), FA(3) i bazowymi z https://github.com/CIRFMF/ksef-api/tree/main/faktury/schemy/FA . Zgodne były 26 przykładów FA(3) oraz dwa dołączone XML. Nie potwierdza to poprawności księgowej. Źródło pakietu przykładów https://ksef.podatki.gov.pl/pliki-do-pobrania-ksef-20/
- Testy strony promocyjnej przy 360, 390 i 1366 px, trzy przełączane przykłady. Zrzuty wykonano offline.
- Do powtórzenia lokalnie w środowisku testowym użyj python -m unittest -v oraz python qa_summary.py. Do testów UI potrzebny jest Playwright z Chromium. Zbuduj fixtures przez python qa_cases.py MF.zip --fixtures fixtures --report qa_results.json, potem uruchom python qa_ui.py i python qa_review_test.py.

## Dodatkowa kontrola z rozpakowanego ZIP • 26.12.2026
Sumy wszystkich 31 pozycji oryginalnego manifestu zgodne. Powtórzone testy unittest, Chromium, schematów i 50 wywołań STDIO przeszły. Po testach zmieniono wyłącznie dokumentację, stronę promocyjną i manifest.

| Klient | Sprawdzono | Wynik |
|---|---|---|
| n8n 2.50.20 CLI | Import n8n-test.json z tymczasowym poświadczeniem Bearer i uruchomienie MCP Client przez Streamable HTTP | demo_report zwrócił 246.90 oraz oznaczenie Ezostylia.com |
| n8n, wariant testowy | summarize_report z EZ1\|2\|PLN=144.10\|EUR=30.12 | W odpowiedzi obie kwoty i podpis |
| n8n, wariant testowy | Podanie fikcyjnego XML zamiast kodu | Oczekiwana odmowa „Expected an EZ1 summary” |
| Cursor CLI 2026.12.23-045d656 | mcp list-tools ezostylia-invoices | Wykryte demo_report i summarize_report(review_code) |
| Claude Code 2.1.358 | mcp list po dodaniu lokalnej konfiguracji w profilu testowym | Connected |

Dwie dodatkowe próby n8n użyły kopii workflow z innym narzędziem i argumentami. Testy korzystały z fikcyjnych danych. Wynik CLI Cursor i Claude Code potwierdza wykrycie lub połączenie. Nie wykonano zleceń przez płatne modele.
Nie sprawdzono Windows, macOS, interfejsów graficznych Claude Desktop, Cursor, VS Code i n8n ani otwierania EML w kliencie poczty. Nie jest to certyfikat bezpieczeństwa ani zgoda na publikację.
