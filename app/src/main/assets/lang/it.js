I18N.add('it', 'Italiano', {
ui: {
  nav_cmds:'Comandi', nav_term:'Terminale', nav_build:'Generatore', nav_setup:'Configura',
  target:'Obiettivo', target_word:'OBIETTIVO', target_ph:'IP, dominio o rete',
  legal_short:'Scansiona solo sistemi tuoi o per cui hai un\'autorizzazione.',
  kicker:'{n} comandi · {m} categorie', search_ph:'Cerca comandi, opzioni o descrizioni…',
  all:'Tutti', no_results:'Nessun risultato per «{q}».',
  copy:'Copia', term:'Terminale', run:'Esegui', run_termux:'▶ Esegui in Termux',
  copied:'Copiato', copy_fail:'Impossibile copiare — seleziona a mano',
  web_copied:'Modalità web: comando copiato → incollalo in Termux', running:'▶ In esecuzione in Termux…',
  need_perm:'Serve il permesso di Termux — concedilo', no_termux:'Termux non è installato — vedi la scheda Configura',
  error:'Errore', perm_denied:'Permesso negato', open_termux_web:'In modalità web apri Termux da solo',
  apk_only:'Disponibile solo nell\'APK', install_first:'Prima installa Termux', perm_ok:'Permesso già concesso ✓',
  st_ready:'TERMUX ✓', st_ready_s:'TERMUX ✓', st_ready_t:'Termux è collegato. «Esegui» apre il comando direttamente in Termux.',
  st_noperm:'PERMESSO NECESSARIO', st_noperm_s:'PERMESSO?', st_noperm_t:'Termux è installato ma questa app non ha ancora il permesso. Tocca «Consenti».',
  st_missing:'TERMUX ASSENTE', st_missing_s:'NO TERMUX', st_missing_t:'Termux non trovato. Installalo con il passo 1 qui sotto.',
  st_web:'MODALITÀ WEB', st_web_s:'WEB', st_web_t:'Sei in un browser: «Esegui» copia il comando e tu lo incolli in Termux. L\'esecuzione diretta funziona nell\'APK.',
  builder:'Generatore di comandi', b_target:'Obiettivo', b_scan:'Tipo di scansione', b_ports:'Porte', b_timing:'Tempistica',
  b_detect:'Rilevamento e scoperta', b_output:'Output', b_script:'Script NSE', b_save:'Salva su file',
  so_def:'Predefinito (-sS con root, altrimenti -sT)', so_sT:'TCP Connect (senza root)', so_sS:'TCP SYN (root)', so_sU:'UDP (root)',
  so_sn:'Solo ping / scoperta dispositivi', so_sA:'TCP ACK (root)', so_sF:'TCP FIN (root)', so_sN:'TCP Null (root)', so_sX:'TCP Xmas (root)', so_sL:'Scansione elenco',
  po_def:'Predefinite (top 1000)', po_F:'Veloce (100 porte)', po_all:'Tutte le porte (65535)', po_custom:'Personalizzate…', po_ph:'es. 22,80,443 o 1-500',
  tg_sV:'versione', tg_sC:'script', tg_O:'SO', tg_A:'aggressiva', tg_Pn:'senza ping', tg_n:'senza DNS', tg_6:'IPv6',
  tg_v:'dettagliato', tg_open:'solo aperte', tg_reason:'motivo',
  sc_none:'Nessuno', sc_default:'script predefiniti', sc_safe:'script sicuri', sc_vuln:'vulnerabilità (i tuoi sistemi)',
  sc_banner:'banner del servizio', sc_dns:'sottodomini',
  out_none:'Non salvare', out_txt:'testo', out_xml:'XML', out_grep:'grep', out_all:'tutti i formati',
  note_root:'⚠ Serve root: {f} — senza root rimuovili', note_root_on:'⚠ Serve root: {f} (modalità root attiva)',
  note_sn:'ℹ Con -sn la scelta delle porte viene ignorata.',
  setup_conn:'Connessione a Termux', open_termux:'Apri Termux', allow:'Consenti', app_settings:'Impostazioni app',
  steps:'Passi di configurazione',
  s1_h:'Installa Termux', s1_p:'Scaricalo dalla pagina GitHub ufficiale di Termux — la versione «universal» funziona su ogni telefono. Non usare la versione del Play Store.',
  s1_btn:'⬇ Scarica Termux (APK)',
  s2_h:'Aggiorna i pacchetti', s2_p:'Apri Termux e incolla:',
  s3_h:'Installa Nmap',
  s4_h:'Consenti i comandi esterni', s4_p:'Serve perché questa app possa inviare comandi a Termux. Incollalo tu in Termux:',
  s5_h:'Dai il permesso a questa app', s5_p:'Approva il permesso «Eseguire comandi nell\'ambiente Termux».', s5_btn:'Richiedi permesso',
  s6_h:'Consenti a Termux «sovrapposizione ad altre app»',
  s6_p:'Android 10+: Impostazioni → App → Termux → <b>Mostra sopra altre app</b> → Consenti. Senza, Termux non può aprirsi dallo sfondo.',
  s7_h:'Prova',
  settings:'Impostazioni', language:'Lingua',
  root_mode:'Modalità root', root_desc:'Aggiunge <code>sudo</code> davanti ai comandi nmap. Richiede un telefono con root + <code>pkg install tsu</code>. Senza root lasciala spenta — le scansioni -sT funzionano senza root.',
  legal:'Nota legale',
  legal1:'Nmap è un potente scanner di rete. Scansiona solo sistemi <b>tuoi</b> o per cui hai un\'<b>autorizzazione scritta</b>. Una scansione non autorizzata può avere conseguenze legali.',
  legal2:'Per esercitarti puoi usare <code>scanme.nmap.org</code>, consentito dal progetto Nmap — senza scansionarlo in modo intenso o continuo.',
  about:'Nmap è un prodotto di Nmap Software LLC · questa app non è ufficiale',
  t_banner2:'{n} comandi · {m} categorie · ponte Termux',
  t_banner3:'Scrivi {help} per iniziare. Scrivi un comando nmap e ti spiego ogni opzione, poi puoi eseguirlo in Termux.',
  t_runlink:'▶ Esegui in Termux', t_copylink:'⧉ copia', t_explain:'? spiega',
  t_notnmap:'Questo non è un comando nmap.', t_analysis:'analisi nmap', t_noopts:'(nessuna opzione)', t_default:'Predefinito: le 1000 porte TCP più comuni',
  t_target:'obiettivo', t_notarget:'⚠ Nessun obiettivo.', t_addtarget:'Aggiungi in fondo un IP o un dominio — es.',
  t_needroot:'⚠ Serve root:', t_rooton:'(modalità root attiva → verrà aggiunto sudo)', t_rootoff:'— senza root toglili e usa -sT come tipo di scansione',
  t_unknown:'Non presente nel catalogo — controlla l\'ortografia', t_ports:'Porta/e', t_script:'Script NSE', t_timing:'Impostazione di tempistica / prestazioni',
  t_tapcat:'Tocca una categoria o scrivi «ls 3».', t_nocat:'Categoria inesistente:', t_range:'Il numero del comando deve essere tra 1 e {n}.',
  t_nothing:'Niente da eseguire. Scrivi prima un comando nmap.', t_sent:'▶ Inviato a Termux:',
  t_webcopied:'Modalità web: comando copiato → incollalo in Termux.', t_failed:'Invio non riuscito ({e}). Vedi la scheda Configura.',
  t_usage:'Uso:', t_noresult:'Nessun risultato.', t_more:'… +{n} altri risultati',
  t_target_set:'Obiettivo →', t_target_is:'Obiettivo:', t_target_hint:'(per cambiarlo: target 192.168.1.1)',
  t_root:'Modalità root:', t_on:'ATTIVA (sudo aggiunto ai comandi nmap)', t_off:'DISATTIVATA',
  t_notinternal:'«{c}» non è un comando interno — può essere eseguito nella shell di Termux:',
  h_help:'Questa schermata di aiuto', h_ls:'Elenca le categorie', h_lsn:'Comandi di una categoria', h_show:'Dettagli del comando',
  h_run:'Esegui in Termux · da solo: ultimo comando nmap', h_nmap:'Spiega il tuo comando nmap opzione per opzione', h_search:'Cerca nel catalogo',
  h_target:'Mostra / cambia l\'obiettivo', h_root:'Attiva/disattiva la modalità sudo', h_lang:'Cambia lingua (tr en de fr pl it)',
  h_setup:'Comandi di configurazione Termux', h_status:'Stato della connessione Termux', h_history:'Cronologia comandi', h_clear:'Pulisci lo schermo',
  h_banner:'Mostra il logo', h_exit:'Torna all\'elenco dei comandi', h_other:'Ogni altro comando può essere inviato a Termux'
},
data: `
# Definizione degli obiettivi § Cosa scansionare: da un IP a intere sottoreti
Singolo indirizzo IP § Scansiona un IP con le impostazioni predefinite (le 1000 porte TCP più comuni).
Dominio / host § Risolve il dominio in IP e lo scansiona. Usa il valore del campo obiettivo.
Più obiettivi § Scansiona in una volta tutti gli obiettivi separati da spazi.
Elenco dell'ultimo ottetto § Forma breve per .1, .5 e .10 con le virgole.
Intervallo IP § Scansiona tutti gli indirizzi da 192.168.1.1 a .50.
Sottorete CIDR § Scansiona tutti i 256 indirizzi della sottorete /24.
Carattere jolly § * copre tutti i valori 0-255 dell'ottetto. Tra virgolette perché la shell non lo espanda.
Obiettivi da file § Scansiona tutti gli obiettivi in targets.txt (separati da righe o spazi).
Escludi un obiettivo § Scansiona la sottorete saltando l'indirizzo indicato.
Escludi obiettivi da file § Esclude dalla scansione gli indirizzi in exclude.txt.
Obiettivo IPv6 § Attiva la scansione IPv6; l'obiettivo deve avere un indirizzo IPv6.
# Scoperta degli host § Quali dispositivi della rete sono attivi?
Scansione elenco § Non invia pacchetti; elenca solo gli obiettivi e i loro nomi DNS inversi.
Scansione ping § Trova i dispositivi attivi senza scansionare porte. Ideale per vedere chi è sul tuo Wi-Fi.
Salta il ping § Salta la scoperta, considera l'obiettivo attivo e scansiona subito le porte. Per host che ignorano il ping.
Ping TCP SYN § Verifica se un host è attivo inviando SYN alle porte indicate.
Ping TCP ACK § Scoperta con pacchetti ACK; utile contro firewall senza stato.
Ping UDP § Scoperta con pacchetti UDP.
Ping SCTP INIT § Scoperta con un pacchetto SCTP INIT.
Ping ICMP echo § Scoperta con il classico ping (echo request).
Ping ICMP timestamp § Scoperta con richiesta di timestamp ICMP; alternativa se l'echo è bloccato.
Ping ICMP maschera d'indirizzo § Scoperta con richiesta di maschera d'indirizzo ICMP.
Ping protocollo IP § Scoperta con pacchetti ICMP, IGMP e IP-in-IP.
Ping ARP § La scoperta più rapida e affidabile in una rete locale.
Disattiva il ping ARP § Usa altri tipi di ping invece dell'ARP anche in rete locale.
Nessuna risoluzione DNS § Salta il DNS inverso; rende la scansione più veloce.
Sempre DNS inverso § Fa il DNS inverso per ogni obiettivo, anche quelli che sembrano spenti.
Server DNS personalizzati § Usa i server DNS indicati per risolvere i nomi.
Resolver DNS di sistema § Usa il DNS del sistema invece del resolver di Nmap.
Traceroute § Dopo la scansione mostra il percorso di rete (hop) fino all'obiettivo.
# Tecniche di scansione § Scansioni TCP, UDP e di pacchetti speciali
TCP SYN (semiaperta) § Il predefinito con root. Non completa mai la connessione; veloce e discreta.
TCP Connect § Apre connessioni TCP complete. Senza root — è il predefinito in Termux.
Scansione UDP § Trova servizi UDP come DNS, SNMP e DHCP. È lenta.
TCP + UDP insieme § Scansioni SYN e UDP in un solo comando con porte per protocollo.
TCP ACK § Non dice aperta/chiusa; mostra se un firewall filtra la porta.
TCP Window § Come ACK, ma su alcuni sistemi distingue le porte aperte dalla finestra TCP.
TCP Maimon § Scansione con flag FIN/ACK; funziona su alcuni sistemi derivati da BSD.
TCP Null § Invia pacchetti senza flag; mette alla prova i filtri senza stato.
TCP FIN § Invia pacchetti con il solo flag FIN.
TCP Xmas § Invia pacchetti con FIN, PSH e URG attivi.
Flag TCP personalizzati § Imposta i flag a mano (URG ACK PSH RST SYN FIN).
SCTP INIT § Scansiona i servizi SCTP (telecomunicazioni, SIGTRAN).
SCTP COOKIE-ECHO § Scansione SCTP più silenziosa; non distingue aperta da filtrata.
Scansione dei protocolli IP § Trova quali protocolli IP (TCP, UDP, ICMP, GRE…) supporta l'obiettivo.
# Scelta delle porte § Quali porte scansionare?
Porta singola § Scansiona solo la porta 22.
Elenco di porte § Scansiona le porte separate da virgole.
Intervallo di porte § Scansiona tutte le porte da 1 a 1000.
Tutte le porte § Scansiona tutte le porte TCP 1-65535. Può richiedere molto tempo.
Porte per nome del servizio § Sceglie le porte per nome dal file nmap-services.
Porte per protocollo § U: per le porte UDP e T: per quelle TCP, separatamente.
Modalità veloce § Scansiona le 100 porte più comuni invece di 1000.
Top N porte § Scansiona le 20 porte trovate più spesso aperte.
Scansione sequenziale § Scansiona le porte in ordine invece che a caso.
Rapporto delle porte § Scansiona le porte aperte in più del 10% dei casi.
Escludi porte § Salta le porte indicate.
# Servizio e versione § Quale software e quale versione gira sulla porta?
Rilevamento versione § Trova nome e versione del servizio su ogni porta aperta.
Intensità della versione § Intensità da 0 (leggera) a 9 (tutte le sonde). Predefinita 7.
Rilevamento leggero § Intensità 2: più veloce, un po' meno preciso.
Rilevamento completo § Intensità 9: tutte le sonde; il più preciso ma lento.
Traccia della versione § Mostra in dettaglio cosa succede durante il rilevamento.
Versione su tutte le porte § Rileva le versioni su ogni porta, anche quelle di solito saltate (es. 9100).
# Sistema operativo § Riconoscere il SO dall'impronta TCP/IP
Rilevamento del SO § Indovina il sistema operativo dell'obiettivo dalla sua impronta TCP/IP.
Limita il rilevamento del SO § Prova solo su obiettivi con almeno una porta aperta e una chiusa.
Stima aggressiva del SO § Mostra le ipotesi più vicine con percentuali se non c'è una corrispondenza esatta.
Tentativi di rilevamento del SO § Prova il rilevamento del SO al massimo una volta; più veloce.
Scansione aggressiva § Rilevamento SO + versione + script predefiniti + traceroute insieme.
# Script NSE § Controlli dettagliati con il Nmap Script Engine
Script predefiniti § Come --script=default; esegue script sicuri di raccolta informazioni.
Script sicuri § Tutti gli script della categoria «safe» che non danneggiano l'obiettivo.
Script di scoperta § Categoria «discovery»: raccoglie più informazioni su rete e servizi.
Controllo vulnerabilità § Script che cercano vulnerabilità note. Solo sui tuoi sistemi.
Lettura dei banner § Si collega alle porte aperte e legge il messaggio di benvenuto del servizio.
Titolo della pagina web § Mostra il titolo della home page del server web.
Intestazioni HTTP § Elenca le intestazioni di risposta HTTP del server.
Metodi HTTP § Mostra i metodi supportati (GET, POST, PUT, DELETE…) e quelli rischiosi.
Scoperta directory web § Cerca pannelli di amministrazione e directory noti.
robots.txt § Elenca i percorsi nascosti in robots.txt.
Certificato SSL § Titolare, date di validità e firma del certificato.
Suite di cifratura TLS § Versioni TLS e cifrari supportati con voti A-F.
Algoritmi SSH § Algoritmi di scambio chiavi e cifratura del server SSH.
Chiave host SSH § Mostra le impronte delle chiavi pubbliche del server SSH.
FTP anonimo § Verifica se il server FTP permette l'accesso anonimo.
Info di sistema SMB § Nome del computer, dominio e SO tramite SMB.
Protocolli SMB § Versioni SMB supportate (SMBv1 è attivo?).
Info MySQL § Versione e funzionalità del server MySQL.
Cifratura RDP § Livello di sicurezza e cifratura del Desktop remoto.
Info SNMP § Informazioni sul dispositivo tramite SNMP (UDP).
Scoperta sottodomini § Trova i sottodomini provando nomi comuni.
WHOIS (dominio) § Interroga i dati di registrazione del dominio.
WHOIS (IP) § Titolare e dati di registrazione del blocco IP.
Argomenti degli script § Passa parametri con --script-args (es. uno User-Agent personalizzato).
Aiuto dello script § Mostra cosa fa uno script e i suoi argomenti.
Traccia degli script § Mostra tutti i dati inviati e ricevuti dagli script.
Aggiorna il database degli script § Aggiorna il database perché i nuovi script vengano riconosciuti.
Elenca gli script (Termux) § Elenca gli script NSE installati in Termux, filtrati con grep.
# Tempistica e prestazioni § Equilibrio tra velocità, pazienza e carico di rete
T0 – Paranoico § Aspetta 5 minuti tra le sonde. Per test IDS; lentissimo.
T1 – Furtivo § Aspetta 15 secondi tra le sonde.
T2 – Educato § Rallenta per non affaticare la rete (pausa di 0,4 s).
T3 – Normale § La tempistica predefinita.
T4 – Aggressivo § Consigliato per reti veloci e affidabili.
T5 – Folle § Velocissimo; può perdere precisione.
Timeout per host § Abbandona un host dopo 5 minuti.
Velocità minima § Invia almeno 300 pacchetti al secondo.
Velocità massima § Invia al massimo 50 pacchetti al secondo, per non affaticare la rete.
Ritentativi § Riprova le porte senza risposta al massimo due volte.
Ritardo tra sonde § Aspetta 1 secondo tra le sonde (sistemi con limiti di velocità).
Gruppo di host in parallelo § Scansiona insieme almeno 64 host.
Sonde in parallelo § Invia almeno 20 sonde contemporaneamente.
Timeout RTT massimo § Aspetta al massimo 300 ms la risposta di una sonda.
RTT iniziale § Imposta il primo tempo di risposta stimato.
# Test firewall / IDS § Per testare le regole del tuo firewall e IDS
Frammentazione dei pacchetti § Divide l'intestazione TCP in frammenti da 8 byte; testa i filtri che non riassemblano.
MTU personalizzato § Imposta la dimensione dei frammenti (multiplo di 8).
Esche (decoy) § Mescola la scansione con 5 IP falsi casuali; testa i log dell'IDS.
Imposta l'IP sorgente § Usa un IP sorgente diverso; le risposte vanno a quell'IP.
Scegli l'interfaccia di rete § Scansiona dall'interfaccia indicata (wlan0, rmnet0…).
Porta sorgente § Invia pacchetti dalla porta sorgente 53 (DNS); rivela regole troppo permissive.
Aggiungi dati casuali § Aggiunge 25 byte casuali ai pacchetti; testa il rilevamento basato su firme.
TTL IP § Imposta il TTL dei pacchetti in uscita.
Falsificazione MAC § Usa un indirizzo MAC casuale (ha senso solo in rete locale).
Checksum errato § Pacchetti con checksum errato; una risposta significa che un dispositivo intermedio non lo verifica.
Tramite proxy § Si collega tramite un proxy SOCKS4/HTTP (solo scansione connect).
Ordine casuale degli obiettivi § Scansiona gli host in ordine casuale invece che in sequenza.
# Output e report § Salvare, filtrare e dettagliare i risultati
Output normale (.txt) § Salva il risultato a schermo in un file di testo.
Output XML § Salva in XML per importarlo in altri strumenti.
Output per grep § Una riga per host; facile da elaborare con grep/awk.
Tutti i formati § Crea insieme scan.nmap, scan.xml e scan.gnmap.
Dettagliato (-v) § Mostra le porte aperte man mano che vengono trovate.
Molto dettagliato (-vv) § Ancora più informazioni sull'avanzamento.
Debug § Output tecnico di debug (-dd per averne di più).
Motivo dello stato della porta § Mostra perché una porta risulta aperta/chiusa (syn-ack, reset…).
Solo porte aperte § Nasconde le porte chiuse e filtrate.
Traccia dei pacchetti § Mostra ogni pacchetto inviato e ricevuto.
Interfacce e rotte § Elenca le interfacce di rete e la tabella di routing viste da Nmap.
Aggiungi al file § Aggiunge in fondo al file invece di sovrascriverlo.
Riprendi una scansione § Riprende una scansione interrotta dal suo output -oN/-oG.
Report di avanzamento § Avanzamento e tempo rimanente stimato ogni 10 secondi.
XML con stile web § Collega il foglio di stile di nmap.org all'XML; leggibile nel browser.
Filtra le porte aperte § Estrae le righe con porte aperte dall'output per grep.
# Generale e aiuto § Versione, aiuto e privilegi
Versione di Nmap § Mostra la versione di nmap installata e i dettagli di compilazione.
Aiuto § Mostra un breve riepilogo di tutte le opzioni.
Modalità senza privilegi § Non usa socket raw; il predefinito sicuro per Termux senza root.
Modalità privilegiata § Presume che l'utente abbia i privilegi sui socket raw.
Invio a livello Ethernet § Invia i pacchetti come frame Ethernet raw.
Invio a livello IP § Invia i pacchetti con socket IP raw.
Cartella dati § Usa una cartella personale per nmap-services, script ecc.
# Scenari pronti § Controlli comuni con un tocco
⚡ Controllo rapido § Scansiona velocemente le 100 porte più comuni.
📡 Dispositivi sul tuo Wi-Fi § Elenca tutti i dispositivi attivi nella tua rete.
🛜 Verifica del router § Controlla modem/router alla ricerca di servizi di gestione aperti.
🌐 Verifica del server web § Porte web, versione del server, intestazioni e certificato in una volta.
🔒 Verifica TLS § Mostra il certificato e le suite di cifratura con i voti.
🔑 Verifica SSH § Algoritmi SSH e chiavi host.
🧭 TCP completo + versioni § Tutte le 65535 porte e le versioni dei servizi. Richiede tempo.
🛡️ Scansione vulnerabilità § Cerca vulnerabilità note. Solo sul tuo server!
📱 Miglior scansione senza root § Il risultato più completo possibile in Termux senza root.
📝 Scansione con report § Salva in report.txt solo le porte aperte con le versioni.
💀 Analisi aggressiva completa § SO, versione, script e traceroute insieme.
# Configurazione Termux § Ciò che serve per usare nmap sul telefono
Aggiorna i pacchetti § Aggiorna l'elenco e i pacchetti installati di Termux. Fallo per primo.
Installa Nmap § Installa Nmap e gli script NSE in Termux.
Verifica l'installazione § Mostra la versione se nmap è installato correttamente.
Consenti i comandi esterni § Serve perché questa app possa inviare comandi a Termux. Incollalo tu in Termux.
Permesso di archiviazione § Permette di salvare i report nella memoria del telefono (~/storage).
Copia il report in Download § Copia il file del report da Termux alla cartella Download del telefono.
Installa tsu (telefoni con root) § Fornisce sudo sui telefoni con root; lo usa la modalità root.
Numero di script § Mostra quanti script NSE sono installati.
`
});
