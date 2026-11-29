I18N.add('de', 'Deutsch', {
ui: {
  nav_cmds:'Befehle', nav_term:'Terminal', nav_build:'Builder', nav_setup:'Einrichtung',
  target:'Ziel', target_word:'ZIEL', target_ph:'IP, Domain oder Netzwerk',
  legal_short:'Scanne nur Systeme, die dir gehören oder für die du eine Erlaubnis hast.',
  kicker:'{n} Befehle · {m} Kategorien', search_ph:'Befehle, Flags oder Beschreibungen suchen…',
  all:'Alle', no_results:'Keine Ergebnisse für „{q}“.',
  copy:'Kopieren', term:'Terminal', run:'Ausführen', run_termux:'▶ In Termux ausführen',
  copied:'Kopiert', copy_fail:'Kopieren fehlgeschlagen — bitte manuell markieren',
  web_copied:'Web-Modus: Befehl kopiert → in Termux einfügen', running:'▶ Läuft in Termux…',
  need_perm:'Termux-Berechtigung nötig — bitte erlauben', no_termux:'Termux ist nicht installiert — siehe Tab „Einrichtung“',
  error:'Fehler', perm_denied:'Berechtigung verweigert', open_termux_web:'Im Web-Modus Termux bitte selbst öffnen',
  apk_only:'Nur in der APK verfügbar', install_first:'Zuerst Termux installieren', perm_ok:'Berechtigung bereits erteilt ✓',
  st_ready:'TERMUX ✓', st_ready_s:'TERMUX ✓', st_ready_t:'Termux ist verbunden. „Ausführen“ öffnet den Befehl direkt in Termux.',
  st_noperm:'BERECHTIGUNG NÖTIG', st_noperm_s:'RECHTE?', st_noperm_t:'Termux ist installiert, aber diese App hat noch keine Berechtigung. Tippe auf „Erlauben“.',
  st_missing:'KEIN TERMUX', st_missing_s:'KEIN TERMUX', st_missing_t:'Termux nicht gefunden. Installiere es mit Schritt 1 unten.',
  st_web:'WEB-MODUS', st_web_s:'WEB-MODUS', st_web_t:'Du bist im Browser: „Ausführen“ kopiert den Befehl, du fügst ihn in Termux ein. Direktes Ausführen geht in der APK.',
  builder:'Befehls-Builder', b_target:'Ziel', b_scan:'Scan-Typ', b_ports:'Ports', b_timing:'Timing',
  b_detect:'Erkennung & Discovery', b_output:'Ausgabe', b_script:'NSE-Skript', b_save:'In Datei speichern',
  so_def:'Standard (-sS mit Root, sonst -sT)', so_sT:'TCP Connect (kein Root nötig)', so_sS:'TCP SYN (Root)', so_sU:'UDP (Root)',
  so_sn:'Nur Ping / Geräte finden', so_sA:'TCP ACK (Root)', so_sF:'TCP FIN (Root)', so_sN:'TCP Null (Root)', so_sX:'TCP Xmas (Root)', so_sL:'Listen-Scan',
  po_def:'Standard (Top 1000)', po_F:'Schnell (100 Ports)', po_all:'Alle Ports (65535)', po_custom:'Eigene…', po_ph:'z. B. 22,80,443 oder 1-500',
  tg_sV:'Version', tg_sC:'Skripte', tg_O:'OS', tg_A:'aggressiv', tg_Pn:'kein Ping', tg_n:'kein DNS', tg_6:'IPv6',
  tg_v:'ausführlich', tg_open:'nur offene', tg_reason:'Grund',
  sc_none:'Keins', sc_default:'Standard-Skripte', sc_safe:'sichere Skripte', sc_vuln:'Schwachstellen-Check (eigene Systeme)',
  sc_banner:'Dienst-Banner', sc_dns:'Subdomains',
  out_none:'Nicht speichern', out_txt:'Text', out_xml:'XML', out_grep:'grep', out_all:'alle Formate',
  note_root:'⚠ Root nötig: {f} — ohne Root diese entfernen', note_root_on:'⚠ Root nötig: {f} (Root-Modus an)',
  note_sn:'ℹ Mit -sn wird die Portauswahl ignoriert.',
  setup_conn:'Termux-Verbindung', open_termux:'Termux öffnen', allow:'Erlauben', app_settings:'App-Einstellungen',
  steps:'Einrichtungsschritte',
  s1_h:'Termux installieren', s1_p:'Lade es von der offiziellen GitHub-Seite von Termux — die „universal“-Version läuft auf jedem Handy. Nicht die Play-Store-Version nehmen.',
  s1_btn:'⬇ Termux herunterladen (APK)',
  s2_h:'Pakete aktualisieren', s2_p:'Öffne Termux und füge ein:',
  s3_h:'Nmap installieren',
  s4_h:'Externe Befehle erlauben', s4_p:'Nötig, damit diese App Befehle an Termux senden kann. Selbst in Termux einfügen:',
  s5_h:'Dieser App die Berechtigung geben', s5_p:'Bestätige die Berechtigung „Befehle in der Termux-Umgebung ausführen“.', s5_btn:'Berechtigung anfragen',
  s6_h:'Termux „Über anderen Apps einblenden“ erlauben',
  s6_p:'Android 10+: Einstellungen → Apps → Termux → <b>Über anderen Apps einblenden</b> → Erlauben. Sonst kann Termux nicht aus dem Hintergrund starten.',
  s7_h:'Testen',
  settings:'Einstellungen', language:'Sprache',
  root_mode:'Root-Modus', root_desc:'Setzt <code>sudo</code> vor nmap-Befehle. Braucht ein gerootetes Handy + <code>pkg install tsu</code>. Ohne Root aus lassen — -sT-Scans laufen ohne Root.',
  legal:'Rechtlicher Hinweis',
  legal1:'Nmap ist ein mächtiger Netzwerkscanner. Scanne nur Systeme, die <b>dir gehören</b> oder für die du eine <b>schriftliche Erlaubnis</b> hast. Unerlaubtes Scannen kann rechtliche Folgen haben.',
  legal2:'Zum Üben kannst du <code>scanme.nmap.org</code> nutzen, das vom Nmap-Projekt freigegeben ist — aber nicht intensiv oder dauerhaft scannen.',
  about:'Nmap ist ein Produkt der Nmap Software LLC · diese App ist inoffiziell',
  t_banner2:'{n} Befehle · {m} Kategorien · Termux-Brücke',
  t_banner3:'Tippe {help} zum Start. Gib einen nmap-Befehl ein, ich erkläre jedes Flag, dann kannst du ihn in Termux ausführen.',
  t_runlink:'▶ In Termux ausführen', t_copylink:'⧉ kopieren', t_explain:'? erklären',
  t_notnmap:'Das ist kein nmap-Befehl.', t_analysis:'nmap-Analyse', t_noopts:'(keine Optionen)', t_default:'Standard: die 1000 häufigsten TCP-Ports',
  t_target:'Ziel', t_notarget:'⚠ Kein Ziel.', t_addtarget:'Hänge eine IP oder Domain an — z. B.',
  t_needroot:'⚠ Root nötig:', t_rooton:'(Root-Modus an → sudo wird ergänzt)', t_rootoff:'— ohne Root diese entfernen und -sT als Scan-Typ nehmen',
  t_unknown:'Nicht im Katalog — Schreibweise prüfen', t_ports:'Port(s)', t_script:'NSE-Skript(e)', t_timing:'Timing-/Leistungseinstellung',
  t_tapcat:'Tippe auf eine Kategorie oder gib „ls 3“ ein.', t_nocat:'Keine solche Kategorie:', t_range:'Befehlsnummer muss 1-{n} sein.',
  t_nothing:'Nichts auszuführen. Gib zuerst einen nmap-Befehl ein.', t_sent:'▶ An Termux gesendet:',
  t_webcopied:'Web-Modus: Befehl kopiert → in Termux einfügen.', t_failed:'Senden fehlgeschlagen ({e}). Siehe Tab „Einrichtung“.',
  t_usage:'Verwendung:', t_noresult:'Keine Ergebnisse.', t_more:'… +{n} weitere Ergebnisse',
  t_target_set:'Ziel →', t_target_is:'Ziel:', t_target_hint:'(ändern: target 192.168.1.1)',
  t_root:'Root-Modus:', t_on:'AN (sudo wird vor nmap-Befehle gesetzt)', t_off:'AUS',
  t_notinternal:'„{c}“ ist kein eingebauter Befehl — er kann in der Termux-Shell laufen:',
  h_help:'Diese Hilfe', h_ls:'Kategorien auflisten', h_lsn:'Befehle einer Kategorie', h_show:'Befehlsdetails',
  h_run:'In Termux ausführen · allein: letzter nmap-Befehl', h_nmap:'Erklärt deinen nmap-Befehl Flag für Flag', h_search:'Im Katalog suchen',
  h_target:'Ziel anzeigen / ändern', h_root:'sudo-Modus an/aus', h_lang:'Sprache ändern (tr en de fr pl it)',
  h_setup:'Termux-Einrichtungsbefehle', h_status:'Termux-Verbindungsstatus', h_history:'Befehlsverlauf', h_clear:'Bildschirm leeren',
  h_banner:'Logo anzeigen', h_exit:'Zurück zur Befehlsliste', h_other:'Jeder andere Befehl kann an Termux gehen'
},
data: `
# Zielangabe § Festlegen, was gescannt wird: von einer IP bis zu ganzen Subnetzen
Einzelne IP-Adresse § Scannt eine IP mit Standardeinstellungen (die 1000 häufigsten TCP-Ports).
Domain / Host § Löst die Domain in eine IP auf und scannt sie. Nutzt den Wert im Zielfeld.
Mehrere Ziele § Scannt alle durch Leerzeichen getrennten Ziele auf einmal.
Liste letzter Oktette § Kurzform für .1, .5 und .10 mit Kommas.
IP-Bereich § Scannt alle Adressen von 192.168.1.1 bis .50.
CIDR-Subnetz § Scannt alle 256 Adressen im /24-Subnetz.
Platzhalter § * deckt alle Werte 0-255 des Oktetts ab. In Anführungszeichen, damit die Shell es nicht erweitert.
Ziele aus Datei lesen § Scannt alle Ziele in targets.txt (durch Zeilen oder Leerzeichen getrennt).
Ziel ausschließen § Scannt das Subnetz, überspringt aber die angegebene Adresse.
Ziele aus Datei ausschließen § Lässt die Adressen aus exclude.txt beim Scan weg.
IPv6-Ziel § Aktiviert IPv6-Scans; das Ziel braucht eine IPv6-Adresse.
# Host-Erkennung § Welche Geräte im Netzwerk sind online?
Listen-Scan § Sendet keine Pakete an Ziele; listet sie nur mit ihren Reverse-DNS-Namen auf.
Ping-Scan § Findet erreichbare Geräte ohne Port-Scan. Ideal, um zu sehen, wer im WLAN ist.
Ping überspringen § Überspringt die Host-Erkennung, hält das Ziel für online und scannt direkt die Ports. Für Hosts, die Ping ignorieren.
TCP-SYN-Ping § Prüft per SYN an die angegebenen Ports, ob ein Host online ist.
TCP-ACK-Ping § Erkennung mit ACK-Paketen; nützlich gegen zustandslose Firewalls.
UDP-Ping § Erkennung mit UDP-Paketen.
SCTP-INIT-Ping § Erkennung mit einem SCTP-INIT-Paket.
ICMP-Echo-Ping § Erkennung mit klassischem Ping (Echo Request).
ICMP-Timestamp-Ping § Erkennung per ICMP-Zeitstempel-Anfrage; Alternative, wenn Echo blockiert ist.
ICMP-Adressmasken-Ping § Erkennung per ICMP-Adressmasken-Anfrage.
IP-Protokoll-Ping § Erkennung mit ICMP-, IGMP- und IP-in-IP-Paketen.
ARP-Ping § Die schnellste und zuverlässigste Erkennung im lokalen Netz.
ARP-Ping deaktivieren § Nutzt auch im lokalen Netz andere Ping-Arten statt ARP.
Keine DNS-Auflösung § Überspringt Reverse-DNS; macht den Scan schneller.
Immer Reverse-DNS § Macht Reverse-DNS für jedes Ziel, auch für scheinbar offline.
Eigene DNS-Server § Nutzt die angegebenen DNS-Server zur Namensauflösung.
System-DNS-Resolver § Nutzt das DNS des Betriebssystems statt des Nmap-eigenen Resolvers.
Traceroute § Zeigt nach dem Scan den Netzwerkpfad (Hops) zum Ziel.
# Scan-Techniken § TCP-, UDP- und spezielle Paket-Scans
TCP SYN (halboffen) § Standard mit Root. Baut die Verbindung nie ganz auf; schnell und unauffällig.
TCP Connect § Baut volle TCP-Verbindungen auf. Kein Root nötig — in Termux der Standard.
UDP-Scan § Findet UDP-Dienste wie DNS, SNMP und DHCP. Ist langsam.
TCP + UDP zusammen § SYN- und UDP-Scan in einem Befehl mit protokollspezifischen Ports.
TCP ACK § Sagt nicht offen/geschlossen; zeigt, ob eine Firewall den Port filtert.
TCP Window § Wie ACK, erkennt auf manchen Systemen offene Ports an der TCP-Fenstergröße.
TCP Maimon § Scan mit FIN/ACK-Flags; funktioniert bei manchen BSD-Abkömmlingen.
TCP Null § Sendet Pakete ohne Flags; testet zustandslose Filter.
TCP FIN § Sendet Pakete nur mit FIN-Flag.
TCP Xmas § Sendet Pakete mit gesetzten FIN-, PSH- und URG-Flags.
Eigene TCP-Flags § Setzt die Flags von Hand (URG ACK PSH RST SYN FIN).
SCTP INIT § Scannt SCTP-Dienste (Telekom, SIGTRAN).
SCTP COOKIE-ECHO § Leiserer SCTP-Scan; unterscheidet offen nicht von gefiltert.
IP-Protokoll-Scan § Findet, welche IP-Protokolle (TCP, UDP, ICMP, GRE…) das Ziel unterstützt.
# Port-Auswahl § Welche Ports sollen gescannt werden?
Einzelner Port § Scannt nur Port 22.
Port-Liste § Scannt die durch Kommas getrennten Ports.
Port-Bereich § Scannt alle Ports von 1 bis 1000.
Alle Ports § Scannt alle TCP-Ports 1-65535. Kann lange dauern.
Ports nach Dienstname § Wählt Ports über ihre Namen in der Datei nmap-services.
Protokollspezifische Ports § U: für UDP- und T: für TCP-Ports, getrennt angegeben.
Schnellmodus § Scannt die 100 häufigsten Ports statt 1000.
Top-N-Ports § Scannt die 20 am häufigsten offenen Ports.
Sequenzieller Port-Scan § Scannt Ports der Reihe nach statt zufällig.
Port-Verhältnis § Scannt Ports, die in über 10 % der Fälle offen sind.
Ports ausschließen § Überspringt die angegebenen Ports.
# Dienst & Version § Welche Software in welcher Version läuft auf dem Port?
Versionserkennung § Ermittelt Name und Version des Dienstes auf jedem offenen Port.
Versionsintensität § Intensität von 0 (leicht) bis 9 (alle Proben). Standard ist 7.
Leichte Versionserkennung § Intensität 2: schneller, etwas ungenauer.
Volle Versionserkennung § Intensität 9: alle Proben; am genauesten, aber langsam.
Versions-Trace § Zeigt detailliert, was bei der Versionserkennung passiert.
Version auf allen Ports § Erkennt Versionen auf allen Ports, auch sonst übersprungenen (z. B. 9100).
# Betriebssystem § OS-Erkennung anhand des TCP/IP-Fingerabdrucks
OS-Erkennung § Schätzt das Betriebssystem des Ziels anhand des TCP/IP-Fingerabdrucks.
OS-Erkennung begrenzen § Versucht es nur bei Zielen mit mindestens einem offenen und einem geschlossenen Port.
Aggressive OS-Schätzung § Zeigt die nächsten Treffer mit Prozenten, wenn es keinen exakten gibt.
OS-Erkennungsversuche § Versucht die OS-Erkennung höchstens einmal; schneller.
Aggressiver Scan § OS-Erkennung + Version + Standard-Skripte + Traceroute in einem.
# NSE-Skripte § Detaillierte Prüfungen mit der Nmap Script Engine
Standard-Skripte § Wie --script=default; führt sichere Info-Skripte aus.
Sichere Skripte § Alle Skripte der Kategorie „safe“, die dem Ziel nicht schaden.
Discovery-Skripte § Kategorie „discovery“: sammelt mehr über Netzwerk und Dienste.
Schwachstellen-Check § Skripte, die bekannte Schwachstellen prüfen. Nur auf eigenen Systemen nutzen.
Banner-Grabbing § Verbindet sich mit offenen Ports und liest die Begrüßung des Dienstes.
Webseitentitel § Zeigt den Titel der Startseite des Webservers.
HTTP-Header § Listet die HTTP-Antwort-Header des Servers.
HTTP-Methoden § Zeigt unterstützte Methoden (GET, POST, PUT, DELETE…) und riskante.
Web-Verzeichnissuche § Sucht nach bekannten Admin-Panels und Verzeichnissen.
robots.txt § Listet die versteckten Pfade in robots.txt.
SSL-Zertifikat § Zertifikatsinhaber, Gültigkeit und Signaturdaten.
TLS-Cipher-Suites § Unterstützte TLS-Versionen und Ciphers mit Noten A-F.
SSH-Algorithmen § Schlüsselaustausch- und Verschlüsselungsalgorithmen des SSH-Servers.
SSH-Host-Key § Zeigt die Fingerabdrücke der öffentlichen SSH-Schlüssel.
Anonymes FTP § Prüft, ob der FTP-Server anonyme Anmeldung erlaubt.
SMB-Systeminfo § Rechnername, Domäne und OS über SMB.
SMB-Protokolle § Unterstützte SMB-Versionen (ist SMBv1 an?).
MySQL-Info § Version und Fähigkeiten des MySQL-Servers.
RDP-Verschlüsselung § Sicherheitsschicht und Verschlüsselungsstufe von Remotedesktop.
SNMP-Info § Geräteinfos über SNMP (UDP).
Subdomain-Suche § Findet Subdomains einer Domain durch Probieren gängiger Namen.
WHOIS (Domain) § Fragt die Registrierungsdaten der Domain ab.
WHOIS (IP) § Inhaber und Registrierungsdaten des IP-Blocks.
Skript-Argumente § Übergibt Parameter mit --script-args (z. B. eigener User-Agent).
Skript-Hilfe § Zeigt, was ein Skript tut und welche Argumente es hat.
Skript-Trace § Zeigt alle Daten, die Skripte senden und empfangen.
Skript-Datenbank aktualisieren § Aktualisiert die Datenbank, damit neue Skripte erkannt werden.
Skripte auflisten (Termux) § Listet die in Termux installierten NSE-Skripte, gefiltert mit grep.
# Timing & Leistung § Geschwindigkeit, Geduld und Netzlast abwägen
T0 – Paranoid § Wartet 5 Minuten zwischen Proben. Für IDS-Tests; sehr langsam.
T1 – Hinterhältig § Wartet 15 Sekunden zwischen Proben.
T2 – Höflich § Bremst, um das Netz zu schonen (0,4 s Pause).
T3 – Normal § Das Standard-Timing.
T4 – Aggressiv § Empfohlen für schnelle, zuverlässige Netze.
T5 – Wahnsinnig § Sehr schnell; kann ungenau werden.
Host-Timeout § Gibt einen Host nach 5 Minuten auf.
Mindestrate § Sendet mindestens 300 Pakete pro Sekunde.
Höchstrate § Sendet höchstens 50 Pakete pro Sekunde, um das Netz zu schonen.
Wiederholungen § Wiederholt unbeantwortete Ports höchstens zweimal.
Proben-Verzögerung § Wartet 1 Sekunde zwischen Proben (für ratenbegrenzte Systeme).
Parallele Host-Gruppe § Scannt mindestens 64 Hosts gleichzeitig.
Parallele Proben § Sendet mindestens 20 Proben gleichzeitig.
Max. RTT-Timeout § Wartet höchstens 300 ms auf eine Antwort.
Anfangs-RTT § Legt die erste geschätzte Antwortzeit fest.
# Firewall-/IDS-Test § Zum Testen eigener Firewall- und IDS-Regeln
Paketfragmentierung § Teilt den TCP-Header in 8-Byte-Fragmente; testet Filter ohne Reassemblierung.
Eigene MTU § Legt die Fragmentgröße fest (Vielfaches von 8).
Köder (Decoys) § Mischt den Scan unter 5 zufällige falsche IPs; testet IDS-Protokolle.
Quell-IP setzen § Nutzt eine andere Quell-IP in Paketen; Antworten gehen an diese IP.
Netzwerkschnittstelle wählen § Scannt über die angegebene Schnittstelle (wlan0, rmnet0…).
Quellport § Sendet Pakete von Quellport 53 (DNS); deckt lockere Regeln auf.
Zufallsdaten anhängen § Hängt 25 zufällige Bytes an Pakete; testet signaturbasierte Erkennung.
IP-TTL § Setzt die TTL ausgehender Pakete.
MAC-Spoofing § Nutzt eine zufällige MAC-Adresse (nur im lokalen Netz sinnvoll).
Falsche Prüfsumme § Pakete mit kaputter Prüfsumme; eine Antwort heißt, ein Gerät dazwischen prüft sie nicht.
Über einen Proxy § Verbindet über einen SOCKS4/HTTP-Proxy (nur Connect-Scan).
Zielreihenfolge mischen § Scannt Hosts in zufälliger statt fortlaufender Reihenfolge.
# Ausgabe & Berichte § Ergebnisse speichern, filtern und detaillieren
Normale Ausgabe (.txt) § Speichert das Bildschirmergebnis in einer Textdatei.
XML-Ausgabe § Speichert als XML zum Import in andere Tools.
Grep-fähige Ausgabe § Eine Zeile pro Host; leicht mit grep/awk zu verarbeiten.
Alle Formate § Erzeugt scan.nmap, scan.xml und scan.gnmap zusammen.
Ausführlich (-v) § Zeigt offene Ports schon während des Scans.
Sehr ausführlich (-vv) § Noch mehr Fortschrittsinfos.
Debugging § Technische Debug-Ausgabe (-dd für mehr).
Grund des Port-Status § Zeigt, warum ein Port als offen/geschlossen gilt (syn-ack, reset…).
Nur offene Ports § Blendet geschlossene und gefilterte Ports in der Ausgabe aus.
Paket-Trace § Zeigt jedes gesendete und empfangene Paket.
Schnittstellen- und Routenliste § Listet die Netzwerkschnittstellen und Routingtabelle, die Nmap sieht.
An Datei anhängen § Hängt an die Datei an, statt sie zu überschreiben.
Scan fortsetzen § Setzt einen abgebrochenen Scan aus seiner -oN/-oG-Ausgabe fort.
Fortschrittsbericht § Fortschritt und Restzeit-Schätzung alle 10 Sekunden.
XML mit Web-Stil § Verknüpft das nmap.org-Stylesheet mit dem XML; im Browser gut lesbar.
Offene Ports filtern § Holt Zeilen mit offenen Ports aus der grep-fähigen Ausgabe.
# Allgemein & Hilfe § Version, Hilfe und Rechte-Einstellungen
Nmap-Version § Zeigt die installierte nmap-Version und Build-Details.
Hilfe § Zeigt eine kurze Übersicht aller Optionen.
Unprivilegierter Modus § Nutzt keine Raw-Sockets; der sichere Standard für Termux ohne Root.
Privilegierter Modus § Nimmt an, dass der Nutzer Raw-Socket-Rechte hat.
Über Ethernet-Schicht senden § Sendet Pakete als rohe Ethernet-Frames.
Über IP-Schicht senden § Sendet Pakete mit rohen IP-Sockets.
Datenverzeichnis § Nutzt einen eigenen Ordner für nmap-services, Skripte usw.
# Fertige Szenarien § Häufige Prüfungen mit einem Tipp
⚡ Schnellcheck § Scannt schnell die 100 häufigsten Ports.
📡 Geräte in deinem WLAN § Listet alle erreichbaren Geräte in deinem Netz.
🛜 Router-Check § Prüft Modem/Router auf offene Verwaltungsdienste.
🌐 Webserver-Check § Web-Ports, Server-Version, Header und Zertifikat auf einmal.
🔒 TLS-Check § Zeigt Zertifikat und Cipher-Suites mit Noten.
🔑 SSH-Check § SSH-Algorithmen und Host-Keys.
🧭 Volles TCP + Versionen § Alle 65535 Ports und Dienstversionen. Dauert eine Weile.
🛡️ Schwachstellen-Scan § Prüft auf bekannte Schwachstellen. Nur auf dem eigenen Server!
📱 Bester Scan ohne Root § Das umfassendste Ergebnis, das in Termux ohne Root möglich ist.
📝 Scan mit Bericht § Speichert nur offene Ports mit Versionen in report.txt.
💀 Volle aggressive Analyse § OS, Version, Skripte und Traceroute zusammen.
# Termux-Einrichtung § Was du brauchst, um nmap auf dem Handy zu nutzen
Pakete aktualisieren § Aktualisiert die Paketliste und installierten Pakete von Termux. Zuerst ausführen.
Nmap installieren § Installiert Nmap und die NSE-Skripte in Termux.
Installation prüfen § Zeigt die Version, wenn nmap korrekt installiert ist.
Externe Befehle erlauben § Nötig, damit diese App Befehle an Termux senden kann. Selbst in Termux einfügen.
Speicherberechtigung § Damit du Berichte im Handyspeicher (~/storage) ablegen kannst.
Bericht in Downloads kopieren § Kopiert die Berichtsdatei aus Termux in den Download-Ordner des Handys.
tsu installieren (gerootet) § Stellt sudo auf gerooteten Handys bereit; der Root-Modus nutzt es.
Anzahl der Skripte § Zeigt, wie viele NSE-Skripte installiert sind.
`
});
