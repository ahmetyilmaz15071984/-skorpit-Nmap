I18N.add('pl', 'Polski', {
ui: {
  nav_cmds:'Polecenia', nav_term:'Terminal', nav_build:'Kreator', nav_setup:'Konfiguracja',
  target:'Cel', target_word:'CEL', target_ph:'IP, domena lub sieć',
  legal_short:'Skanuj tylko systemy, które należą do ciebie lub na które masz zgodę.',
  kicker:'{n} poleceń · {m} kategorii', search_ph:'Szukaj poleceń, flag lub opisów…',
  all:'Wszystkie', no_results:'Brak wyników dla „{q}”.',
  copy:'Kopiuj', term:'Terminal', run:'Uruchom', run_termux:'▶ Uruchom w Termux',
  copied:'Skopiowano', copy_fail:'Nie udało się skopiować — zaznacz ręcznie',
  web_copied:'Tryb web: polecenie skopiowane → wklej je w Termux', running:'▶ Działa w Termux…',
  need_perm:'Potrzebne uprawnienie Termux — zezwól', no_termux:'Termux nie jest zainstalowany — zobacz kartę Konfiguracja',
  error:'Błąd', perm_denied:'Odmówiono uprawnienia', open_termux_web:'W trybie web otwórz Termux samodzielnie',
  apk_only:'Dostępne tylko w APK', install_first:'Najpierw zainstaluj Termux', perm_ok:'Uprawnienie już przyznane ✓',
  st_ready:'TERMUX ✓', st_ready_s:'TERMUX ✓', st_ready_t:'Termux jest połączony. „Uruchom” otwiera polecenie bezpośrednio w Termux.',
  st_noperm:'BRAK UPRAWNIENIA', st_noperm_s:'UPRAWNIENIE?', st_noperm_t:'Termux jest zainstalowany, ale ta aplikacja nie ma jeszcze uprawnienia. Stuknij „Zezwól”.',
  st_missing:'BRAK TERMUX', st_missing_s:'BRAK TERMUX', st_missing_t:'Nie znaleziono Termux. Zainstaluj go w kroku 1 poniżej.',
  st_web:'TRYB WEB', st_web_s:'TRYB WEB', st_web_t:'Jesteś w przeglądarce: „Uruchom” kopiuje polecenie, a ty wklejasz je w Termux. Bezpośrednie uruchamianie działa w APK.',
  builder:'Kreator poleceń', b_target:'Cel', b_scan:'Typ skanu', b_ports:'Porty', b_timing:'Tempo',
  b_detect:'Wykrywanie', b_output:'Wyjście', b_script:'Skrypt NSE', b_save:'Zapisz do pliku',
  so_def:'Domyślny (-sS z rootem, inaczej -sT)', so_sT:'TCP Connect (bez roota)', so_sS:'TCP SYN (root)', so_sU:'UDP (root)',
  so_sn:'Tylko ping / wykrywanie urządzeń', so_sA:'TCP ACK (root)', so_sF:'TCP FIN (root)', so_sN:'TCP Null (root)', so_sX:'TCP Xmas (root)', so_sL:'Skan listy',
  po_def:'Domyślne (top 1000)', po_F:'Szybki (100 portów)', po_all:'Wszystkie porty (65535)', po_custom:'Własne…', po_ph:'np. 22,80,443 lub 1-500',
  tg_sV:'wersja', tg_sC:'skrypty', tg_O:'system', tg_A:'agresywny', tg_Pn:'bez pinga', tg_n:'bez DNS', tg_6:'IPv6',
  tg_v:'szczegółowo', tg_open:'tylko otwarte', tg_reason:'powód',
  sc_none:'Brak', sc_default:'skrypty domyślne', sc_safe:'skrypty bezpieczne', sc_vuln:'podatności (twoje systemy)',
  sc_banner:'baner usługi', sc_dns:'subdomeny',
  out_none:'Nie zapisuj', out_txt:'tekst', out_xml:'XML', out_grep:'grep', out_all:'wszystkie formaty',
  note_root:'⚠ Wymaga roota: {f} — bez roota usuń je', note_root_on:'⚠ Wymaga roota: {f} (tryb root włączony)',
  note_sn:'ℹ Przy -sn wybór portów jest pomijany.',
  setup_conn:'Połączenie z Termux', open_termux:'Otwórz Termux', allow:'Zezwól', app_settings:'Ustawienia aplikacji',
  steps:'Kroki konfiguracji',
  s1_h:'Zainstaluj Termux', s1_p:'Pobierz go z oficjalnej strony Termux na GitHubie — wersja „universal” działa na każdym telefonie. Nie używaj wersji ze Sklepu Play.',
  s1_btn:'⬇ Pobierz Termux (APK)',
  s2_h:'Zaktualizuj pakiety', s2_p:'Otwórz Termux i wklej:',
  s3_h:'Zainstaluj Nmap',
  s4_h:'Zezwól na polecenia zewnętrzne', s4_p:'Potrzebne, aby ta aplikacja mogła wysyłać polecenia do Termux. Wklej to samodzielnie w Termux:',
  s5_h:'Nadaj uprawnienie tej aplikacji', s5_p:'Zaakceptuj uprawnienie „Uruchamianie poleceń w środowisku Termux”.', s5_btn:'Poproś o uprawnienie',
  s6_h:'Zezwól Termux na „wyświetlanie nad innymi”',
  s6_p:'Android 10+: Ustawienia → Aplikacje → Termux → <b>Wyświetlanie nad innymi aplikacjami</b> → Zezwól. Bez tego Termux nie otworzy się z tła.',
  s7_h:'Przetestuj',
  settings:'Ustawienia', language:'Język',
  root_mode:'Tryb root', root_desc:'Dodaje <code>sudo</code> przed poleceniami nmap. Wymaga zrootowanego telefonu + <code>pkg install tsu</code>. Bez roota zostaw wyłączone — skany -sT działają bez roota.',
  legal:'Informacja prawna',
  legal1:'Nmap to potężny skaner sieci. Skanuj tylko systemy, które <b>należą do ciebie</b> lub na które masz <b>pisemną zgodę</b>. Skanowanie bez zgody może mieć skutki prawne.',
  legal2:'Do ćwiczeń możesz użyć <code>scanme.nmap.org</code>, na co pozwala projekt Nmap — nie skanuj go intensywnie ani bez przerwy.',
  about:'Nmap jest produktem Nmap Software LLC · ta aplikacja jest nieoficjalna',
  t_banner2:'{n} poleceń · {m} kategorii · most do Termux',
  t_banner3:'Wpisz {help}, aby zacząć. Wpisz polecenie nmap, a wyjaśnię każdą flagę; potem możesz je uruchomić w Termux.',
  t_runlink:'▶ Uruchom w Termux', t_copylink:'⧉ kopiuj', t_explain:'? wyjaśnij',
  t_notnmap:'To nie jest polecenie nmap.', t_analysis:'analiza nmap', t_noopts:'(brak opcji)', t_default:'Domyślnie: 1000 najpopularniejszych portów TCP',
  t_target:'cel', t_notarget:'⚠ Brak celu.', t_addtarget:'Dodaj na końcu IP lub domenę — np.',
  t_needroot:'⚠ Wymaga roota:', t_rooton:'(tryb root włączony → zostanie dodane sudo)', t_rootoff:'— bez roota usuń je i użyj -sT jako typu skanu',
  t_unknown:'Brak w katalogu — sprawdź pisownię', t_ports:'Port(y)', t_script:'Skrypt(y) NSE', t_timing:'Ustawienie tempa / wydajności',
  t_tapcat:'Stuknij kategorię lub wpisz „ls 3”.', t_nocat:'Nie ma takiej kategorii:', t_range:'Numer polecenia musi być z zakresu 1-{n}.',
  t_nothing:'Nie ma czego uruchomić. Najpierw wpisz polecenie nmap.', t_sent:'▶ Wysłano do Termux:',
  t_webcopied:'Tryb web: polecenie skopiowane → wklej je w Termux.', t_failed:'Nie udało się wysłać ({e}). Zobacz kartę Konfiguracja.',
  t_usage:'Użycie:', t_noresult:'Brak wyników.', t_more:'… +{n} kolejnych wyników',
  t_target_set:'Cel →', t_target_is:'Cel:', t_target_hint:'(aby zmienić: target 192.168.1.1)',
  t_root:'Tryb root:', t_on:'WŁĄCZONY (sudo dodawane do poleceń nmap)', t_off:'WYŁĄCZONY',
  t_notinternal:'„{c}” nie jest wbudowanym poleceniem — może działać w powłoce Termux:',
  h_help:'Ten ekran pomocy', h_ls:'Lista kategorii', h_lsn:'Polecenia w kategorii', h_show:'Szczegóły polecenia',
  h_run:'Uruchom w Termux · samo: ostatnie polecenie nmap', h_nmap:'Wyjaśnia twoje polecenie nmap flaga po fladze', h_search:'Szukaj w katalogu',
  h_target:'Pokaż / zmień cel', h_root:'Włącz/wyłącz tryb sudo', h_lang:'Zmień język (tr en de fr pl it)',
  h_setup:'Polecenia konfiguracji Termux', h_status:'Stan połączenia z Termux', h_history:'Historia poleceń', h_clear:'Wyczyść ekran',
  h_banner:'Pokaż logo', h_exit:'Wróć do listy poleceń', h_other:'Każde inne polecenie można wysłać do Termux'
},
data: `
# Określanie celów § Co skanować: od jednego IP po całe podsieci
Pojedynczy adres IP § Skanuje jedno IP z domyślnymi ustawieniami (1000 najpopularniejszych portów TCP).
Domena / host § Zamienia domenę na IP i ją skanuje. Używa wartości z pola celu.
Wiele celów § Skanuje naraz wszystkie cele oddzielone spacjami.
Lista ostatniego oktetu § Skrócony zapis .1, .5 i .10 po przecinkach.
Zakres IP § Skanuje wszystkie adresy od 192.168.1.1 do .50.
Podsieć CIDR § Skanuje wszystkie 256 adresów w podsieci /24.
Symbol wieloznaczny § * obejmuje wszystkie wartości 0-255 oktetu. W cudzysłowie, żeby powłoka go nie rozwinęła.
Cele z pliku § Skanuje wszystkie cele z targets.txt (oddzielone liniami lub spacjami).
Wyklucz cel § Skanuje podsieć, ale pomija podany adres.
Wyklucz cele z pliku § Pomija w skanie adresy z exclude.txt.
Cel IPv6 § Włącza skanowanie IPv6; cel musi mieć adres IPv6.
# Wykrywanie hostów § Które urządzenia w sieci są aktywne?
Skan listy § Nie wysyła pakietów; tylko wypisuje cele i ich odwrotne nazwy DNS.
Skan ping § Znajduje aktywne urządzenia bez skanowania portów. Idealny, by zobaczyć, kto jest w twoim Wi-Fi.
Pomiń ping § Pomija wykrywanie, uznaje cel za aktywny i od razu skanuje porty. Dla hostów ignorujących ping.
Ping TCP SYN § Sprawdza, czy host jest aktywny, wysyłając SYN na podane porty.
Ping TCP ACK § Wykrywanie pakietami ACK; przydatne przy zaporach bezstanowych.
Ping UDP § Wykrywanie pakietami UDP.
Ping SCTP INIT § Wykrywanie pakietem SCTP INIT.
Ping ICMP echo § Wykrywanie klasycznym pingiem (echo request).
Ping ICMP timestamp § Wykrywanie żądaniem znacznika czasu ICMP; alternatywa, gdy echo jest blokowane.
Ping ICMP maski adresu § Wykrywanie żądaniem maski adresu ICMP.
Ping protokołu IP § Wykrywanie pakietami ICMP, IGMP i IP-in-IP.
Ping ARP § Najszybsze i najpewniejsze wykrywanie w sieci lokalnej.
Wyłącz ping ARP § Używa innych pingów zamiast ARP nawet w sieci lokalnej.
Bez rozwiązywania DNS § Pomija odwrotne zapytania DNS; przyspiesza skan.
Zawsze odwrotny DNS § Wykonuje odwrotny DNS dla każdego celu, nawet pozornie nieaktywnego.
Własne serwery DNS § Używa podanych serwerów DNS do rozwiązywania nazw.
Systemowy resolver DNS § Używa DNS systemu zamiast własnego resolvera Nmap.
Traceroute § Po skanie pokazuje trasę sieciową (przeskoki) do celu.
# Techniki skanowania § Skany TCP, UDP i specjalnych pakietów
TCP SYN (półotwarty) § Domyślny z rootem. Nie kończy połączenia; szybki i dyskretny.
TCP Connect § Nawiązuje pełne połączenia TCP. Bez roota — domyślny w Termux.
Skan UDP § Znajduje usługi UDP, takie jak DNS, SNMP i DHCP. Jest wolny.
TCP + UDP razem § Skany SYN i UDP w jednym poleceniu z portami dla każdego protokołu.
TCP ACK § Nie mówi otwarty/zamknięty; pokazuje, czy zapora filtruje port.
TCP Window § Jak ACK, ale na niektórych systemach odróżnia otwarte porty po rozmiarze okna TCP.
TCP Maimon § Skan z flagami FIN/ACK; działa na niektórych systemach z rodziny BSD.
TCP Null § Wysyła pakiety bez flag; testuje filtry bezstanowe.
TCP FIN § Wysyła pakiety tylko z flagą FIN.
TCP Xmas § Wysyła pakiety z ustawionymi FIN, PSH i URG.
Własne flagi TCP § Ustawia flagi ręcznie (URG ACK PSH RST SYN FIN).
SCTP INIT § Skanuje usługi SCTP (telekomunikacja, SIGTRAN).
SCTP COOKIE-ECHO § Cichszy skan SCTP; nie odróżnia otwartego od filtrowanego.
Skan protokołów IP § Znajduje protokoły IP (TCP, UDP, ICMP, GRE…) obsługiwane przez cel.
# Wybór portów § Które porty skanować?
Pojedynczy port § Skanuje tylko port 22.
Lista portów § Skanuje porty podane po przecinkach.
Zakres portów § Skanuje wszystkie porty od 1 do 1000.
Wszystkie porty § Skanuje wszystkie porty TCP 1-65535. Może długo trwać.
Porty po nazwie usługi § Wybiera porty po nazwach z pliku nmap-services.
Porty dla protokołów § U: dla portów UDP i T: dla TCP, osobno.
Tryb szybki § Skanuje 100 najpopularniejszych portów zamiast 1000.
Top N portów § Skanuje 20 najczęściej otwartych portów.
Skan sekwencyjny § Skanuje porty po kolei zamiast losowo.
Współczynnik portów § Skanuje porty otwarte w ponad 10% przypadków.
Wyklucz porty § Pomija podane porty.
# Usługa i wersja § Jakie oprogramowanie i wersja działa na porcie?
Wykrywanie wersji § Ustala nazwę i wersję usługi na każdym otwartym porcie.
Intensywność wersji § Intensywność od 0 (lekka) do 9 (wszystkie sondy). Domyślnie 7.
Lekkie wykrywanie wersji § Intensywność 2: szybciej, trochę mniej dokładnie.
Pełne wykrywanie wersji § Intensywność 9: wszystkie sondy; najdokładniej, ale wolno.
Śledzenie wersji § Szczegółowo pokazuje, co dzieje się podczas wykrywania wersji.
Wersja na wszystkich portach § Wykrywa wersje na każdym porcie, także zwykle pomijanym (np. 9100).
# System operacyjny § Rozpoznawanie systemu po odcisku TCP/IP
Wykrywanie systemu § Zgaduje system operacyjny celu na podstawie odcisku TCP/IP.
Ogranicz wykrywanie systemu § Próbuje tylko na celach z co najmniej jednym portem otwartym i jednym zamkniętym.
Agresywne zgadywanie systemu § Pokazuje najbliższe trafienia z procentami, gdy brak dokładnego.
Próby wykrywania systemu § Próbuje wykryć system najwyżej raz; szybciej.
Skan agresywny § Wykrywanie systemu + wersji + domyślne skrypty + traceroute naraz.
# Skrypty NSE § Szczegółowe kontrole z Nmap Script Engine
Skrypty domyślne § To samo co --script=default; uruchamia bezpieczne skrypty zbierające dane.
Skrypty bezpieczne § Wszystkie skrypty z kategorii „safe”, które nie szkodzą celowi.
Skrypty wykrywania § Kategoria „discovery”: zbiera więcej informacji o sieci i usługach.
Kontrola podatności § Skrypty sprawdzające znane luki. Tylko na własnych systemach.
Pobieranie banerów § Łączy się z otwartymi portami i odczytuje powitanie usługi.
Tytuł strony WWW § Pokazuje tytuł strony głównej serwera WWW.
Nagłówki HTTP § Wypisuje nagłówki odpowiedzi HTTP serwera.
Metody HTTP § Pokazuje obsługiwane metody (GET, POST, PUT, DELETE…) i te ryzykowne.
Wykrywanie katalogów WWW § Szuka znanych paneli administracyjnych i katalogów.
robots.txt § Wypisuje ukryte ścieżki z robots.txt.
Certyfikat SSL § Właściciel certyfikatu, daty ważności i podpis.
Szyfry TLS § Obsługiwane wersje TLS i szyfry z ocenami A-F.
Algorytmy SSH § Algorytmy wymiany kluczy i szyfrowania serwera SSH.
Klucz hosta SSH § Pokazuje odciski kluczy publicznych serwera SSH.
Anonimowe FTP § Sprawdza, czy serwer FTP pozwala na logowanie anonimowe.
Informacje SMB § Nazwa komputera, domena i system przez SMB.
Protokoły SMB § Obsługiwane wersje SMB (czy SMBv1 jest włączony?).
Informacje MySQL § Wersja i możliwości serwera MySQL.
Szyfrowanie RDP § Warstwa bezpieczeństwa i poziom szyfrowania Pulpitu zdalnego.
Informacje SNMP § Informacje o urządzeniu przez SNMP (UDP).
Wykrywanie subdomen § Znajduje subdomeny, próbując popularnych nazw.
WHOIS (domena) § Sprawdza dane rejestracyjne domeny.
WHOIS (IP) § Właściciel i dane rejestracyjne bloku IP.
Argumenty skryptu § Przekazuje parametry przez --script-args (np. własny User-Agent).
Pomoc skryptu § Pokazuje, co robi skrypt i jakie ma argumenty.
Śledzenie skryptów § Pokazuje wszystkie dane wysyłane i odbierane przez skrypty.
Aktualizuj bazę skryptów § Odświeża bazę, by nowe skrypty były rozpoznawane.
Lista skryptów (Termux) § Wypisuje skrypty NSE zainstalowane w Termux, filtrowane przez grep.
# Tempo i wydajność § Równowaga między szybkością, cierpliwością i obciążeniem sieci
T0 – Paranoiczny § Czeka 5 minut między sondami. Do testów IDS; bardzo wolny.
T1 – Podstępny § Czeka 15 sekund między sondami.
T2 – Uprzejmy § Zwalnia, by oszczędzać sieć (przerwa 0,4 s).
T3 – Normalny § Domyślne tempo.
T4 – Agresywny § Zalecany dla szybkich, niezawodnych sieci.
T5 – Szalony § Bardzo szybki; może tracić na dokładności.
Limit czasu hosta § Porzuca host po 5 minutach.
Minimalna szybkość § Wysyła co najmniej 300 pakietów na sekundę.
Maksymalna szybkość § Wysyła najwyżej 50 pakietów na sekundę, by oszczędzać sieć.
Ponowienia § Ponawia nieodpowiadające porty najwyżej dwa razy.
Opóźnienie sond § Czeka 1 sekundę między sondami (systemy z limitem).
Równoległa grupa hostów § Skanuje naraz co najmniej 64 hosty.
Równoległe sondy § Wysyła jednocześnie co najmniej 20 sond.
Maks. limit RTT § Czeka najwyżej 300 ms na odpowiedź sondy.
Początkowy RTT § Ustala pierwszy szacowany czas odpowiedzi.
# Test zapory / IDS § Do testowania własnych reguł zapory i IDS
Fragmentacja pakietów § Dzieli nagłówek TCP na 8-bajtowe fragmenty; testuje filtry bez składania.
Własne MTU § Ustala rozmiar fragmentu (wielokrotność 8).
Wabiki (decoy) § Miesza skan z 5 losowymi fałszywymi IP; testuje logowanie IDS.
Ustaw źródłowe IP § Używa innego źródłowego IP; odpowiedzi trafiają na to IP.
Wybierz interfejs sieciowy § Skanuje przez podany interfejs (wlan0, rmnet0…).
Port źródłowy § Wysyła pakiety z portu źródłowego 53 (DNS); ujawnia luźne reguły.
Dodaj losowe dane § Dodaje 25 losowych bajtów do pakietów; testuje wykrywanie po sygnaturach.
TTL IP § Ustawia TTL wychodzących pakietów.
Podszywanie MAC § Używa losowego adresu MAC (ma sens tylko w sieci lokalnej).
Błędna suma kontrolna § Pakiety z błędną sumą; odpowiedź oznacza, że urządzenie pośrednie jej nie sprawdza.
Przez proxy § Łączy się przez proxy SOCKS4/HTTP (tylko skan connect).
Losowa kolejność celów § Skanuje hosty w losowej kolejności.
# Wyniki i raporty § Zapisuj, filtruj i uszczegóławiaj wyniki
Zwykłe wyjście (.txt) § Zapisuje wynik z ekranu do pliku tekstowego.
Wyjście XML § Zapisuje jako XML do importu w innych narzędziach.
Wyjście dla grep § Jedna linia na host; łatwe do obróbki grep/awk.
Wszystkie formaty § Tworzy razem scan.nmap, scan.xml i scan.gnmap.
Szczegółowo (-v) § Pokazuje otwarte porty już w trakcie skanu.
Bardzo szczegółowo (-vv) § Jeszcze więcej informacji o postępie.
Debugowanie § Techniczne dane debugowania (-dd dla więcej).
Powód stanu portu § Pokazuje, dlaczego port uznano za otwarty/zamknięty (syn-ack, reset…).
Tylko otwarte porty § Ukrywa zamknięte i filtrowane porty.
Śledzenie pakietów § Pokazuje każdy wysłany i odebrany pakiet.
Interfejsy i trasy § Wypisuje interfejsy sieciowe i tablicę routingu widziane przez Nmap.
Dopisz do pliku § Dopisuje na końcu pliku zamiast go nadpisywać.
Wznów skan § Kontynuuje przerwany skan z jego wyjścia -oN/-oG.
Raport postępu § Postęp i szacowany pozostały czas co 10 sekund.
XML ze stylem WWW § Dołącza arkusz stylów nmap.org do XML; czytelny w przeglądarce.
Filtruj otwarte porty § Wyciąga linie z otwartymi portami z wyjścia dla grep.
# Ogólne i pomoc § Wersja, pomoc i uprawnienia
Wersja Nmap § Pokazuje zainstalowaną wersję nmap i szczegóły kompilacji.
Pomoc § Pokazuje krótkie podsumowanie wszystkich opcji.
Tryb bez uprawnień § Nie używa surowych gniazd; bezpieczny domyślny dla Termux bez roota.
Tryb uprzywilejowany § Zakłada, że użytkownik ma prawa do surowych gniazd.
Wysyłanie warstwą Ethernet § Wysyła pakiety jako surowe ramki Ethernet.
Wysyłanie warstwą IP § Wysyła pakiety przez surowe gniazda IP.
Katalog danych § Używa własnego folderu na nmap-services, skrypty itp.
# Gotowe scenariusze § Typowe kontrole jednym stuknięciem
⚡ Szybka kontrola § Szybko skanuje 100 najpopularniejszych portów.
📡 Urządzenia w twoim Wi-Fi § Wypisuje wszystkie aktywne urządzenia w sieci.
🛜 Audyt routera § Sprawdza modem/router pod kątem otwartych usług administracyjnych.
🌐 Audyt serwera WWW § Porty WWW, wersja serwera, nagłówki i certyfikat naraz.
🔒 Audyt TLS § Pokazuje certyfikat i szyfry z ocenami.
🔑 Audyt SSH § Algorytmy SSH i klucze hosta.
🧭 Pełne TCP + wersje § Wszystkie 65535 portów i wersje usług. Trochę to trwa.
🛡️ Skan podatności § Sprawdza znane luki. Tylko na własnym serwerze!
📱 Najlepszy skan bez roota § Najpełniejszy wynik możliwy w Termux bez roota.
📝 Skan z raportem § Zapisuje tylko otwarte porty z wersjami do report.txt.
💀 Pełna agresywna analiza § System, wersje, skrypty i traceroute razem.
# Konfiguracja Termux § Co jest potrzebne, by uruchomić nmap na telefonie
Zaktualizuj pakiety § Aktualizuje listę i zainstalowane pakiety Termux. Zrób to najpierw.
Zainstaluj Nmap § Instaluje Nmap i skrypty NSE w Termux.
Sprawdź instalację § Pokazuje wersję, jeśli nmap jest poprawnie zainstalowany.
Zezwól na polecenia zewnętrzne § Potrzebne, aby ta aplikacja mogła wysyłać polecenia do Termux. Wklej to samodzielnie w Termux.
Dostęp do pamięci § Pozwala zapisywać raporty w pamięci telefonu (~/storage).
Skopiuj raport do Pobranych § Kopiuje plik raportu z Termux do folderu Pobrane w telefonie.
Zainstaluj tsu (root) § Zapewnia sudo na zrootowanych telefonach; korzysta z niego tryb root.
Liczba skryptów § Pokazuje, ile skryptów NSE jest zainstalowanych.
`
});
