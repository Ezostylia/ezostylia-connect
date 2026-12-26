# Ezostylia Connect Business • 0.4.0 • wersja testowa
[Licencja Ezostylia](LICENSE.md) • Bezpłatne korzystanie prywatne i wewnętrzne w firmie z zachowaniem oznaczenia źródła.


**Bezpłatna wtyczka MCP do podsumowań faktur FA(2) i FA(3).** Ezostylia prezentuje i udostępnia narzędzie do samodzielnego użycia. Nie prowadzimy księgowości użytkownika, nie obsługujemy jego kont i nie wysyłamy dokumentów w jego imieniu.

W tej wersji pliki XML odczytujesz lokalnie. Wtyczka nie przesyła nam faktur ani raportów. To Ty sprawdzasz kwoty, wybierasz integrację i decydujesz, czy przekazać podsumowanie. Dostawca wybranej usługi może otrzymać dane już po ich wklejeniu. Szkic e-maila wysyłasz samodzielnie.

[**Pobierz ZIP 0.4.0**](https://ezostylia.github.io/ezostylia-connect/business/Ezostylia-Connect-Business-0.4.0-PL.zip) · [Strona z przykładami](https://ezostylia.github.io/ezostylia-connect/business/)

SHA-256 `45172c1f56c94ab7af3965f6226033ebf0baba63538f9134ef0fa8f9f8b7048d`

## Pomóż sprawdzić wtyczkę na swoim komputerze

**Testy zgodności trwają.** Szukamy osób, które sprawdzą działanie na Windows i macOS, w Claude Desktop, graficznych wersjach Cursor, Visual Studio Code i n8n oraz w programach pocztowych. Zgodność z tymi środowiskami czeka na potwierdzenie.

**Sprawdzone 26.12.2026 na Linuksie** z Pythonem 3.12 i Chromium 158. Przeszło 31/31 testów automatycznych, 50/50 prób XML, 50/50 wywołań MCP i 3/3 próby w n8n CLI 2.50.20. Cursor CLI wykrył dwa narzędzia. Claude Code potwierdził połączenie.

[Instrukcja dla testerów i wzór zgłoszenia](TESTERZY.md) · [Pełne wyniki](TESTY.md)

![Podgląd Ezostylia Connect Business](Ezostylia-Connect.png)

[Poznaj Ezostylię](https://ezostylia.com/?utm_source=github&utm_medium=referral&utm_campaign=ezostylia_connect&utm_content=business_readme) · [Testy](TESTY.md) · [Prywatność](SECURITY.md)

Wtyczka łączy lokalny raport faktur z wybranym klientem MCP poprzez ręczne przekazanie kodu. Nie synchronizuje aplikacji między sobą. Nie wysyła faktur do KSeF. Strona promocyjna [Ezostylia Connect Business](https://ezostylia.github.io/ezostylia-connect/business/) ma trzy fikcyjne przykłady.

## Pierwsze użycie
1. Rozpakuj ZIP do folderu poza synchronizacją chmurową. Otwórz index.html z dysku w zaufanej przeglądarce bez rozszerzeń czytających strony. Możesz odłączyć sieć. Wybierz sample.xml i sample-fa2.xml, następnie „Przeanalizuj pliki”.
2. Porównaj dokumenty i kwoty. Oba przykłady mają P_15 po 123,45 PLN. CSV zapisujesz na żądanie. Błędy i możliwe duplikaty blokują pokazanie kodu, ale CSV może zawierać sumy częściowe lub powtórzenia. Odczyt wybranych pól nie stanowi walidacji XSD, rozliczenia ani porady.
3. Jeżeli chcesz przekazać wynik, zaznacz potwierdzenie i pokaż kod. Dla próbek będzie to EZ1|2|PLN=246.90. Kod jest zwykłym tekstem i można go zmienić. Nie jest podpisem, szyfrem ani dowodem zgody. Zachowaj go dla siebie, jeśli nie chcesz przekazywać kwot.
4. Opcjonalnie otwórz Review.html z dysku. Włącz szkic, wpisz kod i jeden adres, przeczytaj podgląd, potwierdź ryzyko oraz poprawność. Pobierz EML. Konto nadawcy, adres, uprawnienie do wysyłki i treść sprawdź ponownie w poczcie. Klikasz „Wyślij” samodzielnie. Nie każdy klient obsługuje edytowanie EML. Nie wysyłaj plików XML jako załączników. Usunięcie danych z formularza nie usuwa pobranych plików.

## Połączenia opcjonalne
Do lokalnego raportu nie trzeba instalować Pythona. Dla MCP zainstaluj Python 3.12. Na Ubuntu może być potrzebny pakiet python3.12-venv. Uruchom setup-windows.cmd albo sh setup-unix.sh. Instalacja pobiera zależności z internetu. Nie używaj uprawnień administratora do uruchamiania wtyczki. Usuń konfigurację poprzedniej wersji i zatrzymaj stare procesy. Wersja 0.4 usuwa narzędzia przyjmujące XML. Nie stosuj dawnych workflow.

- Claude Desktop i Cursor • skopiuj tylko wpis ezostylia-invoices z wyświetlonej konfiguracji do mcpServers. Nie nadpisuj pozostałych ustawień. W Cursor można użyć .cursor/mcp.json.
- Visual Studio Code • dla formatu servers w .vscode/mcp.json uruchom .venv/bin/python configure.py --client vscode (Windows .venv\\Scripts\\python.exe configure.py --client vscode). Dla formatu mcpServers użyj domyślnej konfiguracji. Nie publikuj plików z lokalnymi ścieżkami.
- Po ponownym uruchomieniu klienta sprawdź demo_report bez danych, a następnie summarize_report z argumentem review_code. Przykład polecenia „Użyj summarize_report dla EZ1|2|PLN=246.90”. Wklejenie danych do usługi AI może od razu przekazać je do chmury. Nigdy nie wklejaj tam faktur. Nie łącz z automatyczną wysyłką ani dostępem do dysku.
- n8n natywnie na tym samym komputerze • start-n8n-windows.cmd lub sh start-n8n-unix.sh. Importuj n8n-test.json. W Read ustaw prywatny Bearer Auth z tokenem wyświetlonym w terminalu i adres http://127.0.0.1:8766/mcp. Uruchom ręcznie. Nie udostępniaj portu. Ctrl+C kończy serwer. Nowy start domyślnie generuje nowy token. Starsze klienty mogą użyć --transport sse i /sse. Nie testowano kontenerów ani chmury.
- Odinstalowanie • zatrzymaj procesy, usuń wpis z klienta, token i workflow n8n, folder programu oraz niepotrzebne eksporty i historię klienta.

Dokumentacja • https://modelcontextprotocol.io/docs/2026-07-28/develop/connect-local-servers • https://cursor.com/docs/mcp • https://code.visualstudio.com/docs/agents/reference/mcp-configuration • https://docs.n8n.io/sustainable-use-license

## Widok lokalnego raportu na dwóch fikcyjnych próbkach
![Raport dla dwóch dokumentów](Raport-Ezostylia.png)
