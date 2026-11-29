I18N.add('fr', 'Français', {
ui: {
  nav_cmds:'Commandes', nav_term:'Terminal', nav_build:'Générateur', nav_setup:'Installation',
  target:'Cible', target_word:'CIBLE', target_ph:'IP, domaine ou réseau',
  legal_short:'Ne scanne que des systèmes qui t\'appartiennent ou pour lesquels tu as une autorisation.',
  kicker:'{n} commandes · {m} catégories', search_ph:'Rechercher commandes, options ou descriptions…',
  all:'Toutes', no_results:'Aucun résultat pour « {q} ».',
  copy:'Copier', term:'Terminal', run:'Lancer', run_termux:'▶ Lancer dans Termux',
  copied:'Copié', copy_fail:'Copie impossible — sélectionne le texte à la main',
  web_copied:'Mode web : commande copiée → colle-la dans Termux', running:'▶ Exécution dans Termux…',
  need_perm:'Autorisation Termux nécessaire — accepte-la', no_termux:'Termux n\'est pas installé — voir l\'onglet Installation',
  error:'Erreur', perm_denied:'Autorisation refusée', open_termux_web:'En mode web, ouvre Termux toi-même',
  apk_only:'Disponible uniquement dans l\'APK', install_first:'Installe d\'abord Termux', perm_ok:'Autorisation déjà accordée ✓',
  st_ready:'TERMUX ✓', st_ready_s:'TERMUX ✓', st_ready_t:'Termux est connecté. « Lancer » ouvre la commande directement dans Termux.',
  st_noperm:'AUTORISATION REQUISE', st_noperm_s:'AUTORISATION ?', st_noperm_t:'Termux est installé mais cette appli n\'a pas encore l\'autorisation. Appuie sur « Autoriser ».',
  st_missing:'PAS DE TERMUX', st_missing_s:'PAS DE TERMUX', st_missing_t:'Termux introuvable. Installe-le avec l\'étape 1 ci-dessous.',
  st_web:'MODE WEB', st_web_s:'MODE WEB', st_web_t:'Tu es dans un navigateur : « Lancer » copie la commande et tu la colles dans Termux. L\'exécution directe marche dans l\'APK.',
  builder:'Générateur de commandes', b_target:'Cible', b_scan:'Type de scan', b_ports:'Ports', b_timing:'Timing',
  b_detect:'Détection et découverte', b_output:'Sortie', b_script:'Script NSE', b_save:'Enregistrer dans un fichier',
  so_def:'Par défaut (-sS avec root, sinon -sT)', so_sT:'TCP Connect (sans root)', so_sS:'TCP SYN (root)', so_sU:'UDP (root)',
  so_sn:'Ping seul / découverte d\'appareils', so_sA:'TCP ACK (root)', so_sF:'TCP FIN (root)', so_sN:'TCP Null (root)', so_sX:'TCP Xmas (root)', so_sL:'Scan de liste',
  po_def:'Par défaut (top 1000)', po_F:'Rapide (100 ports)', po_all:'Tous les ports (65535)', po_custom:'Personnalisé…', po_ph:'ex. 22,80,443 ou 1-500',
  tg_sV:'version', tg_sC:'scripts', tg_O:'OS', tg_A:'agressif', tg_Pn:'sans ping', tg_n:'sans DNS', tg_6:'IPv6',
  tg_v:'détaillé', tg_open:'ouverts seuls', tg_reason:'raison',
  sc_none:'Aucun', sc_default:'scripts par défaut', sc_safe:'scripts sûrs', sc_vuln:'vulnérabilités (tes propres systèmes)',
  sc_banner:'bannière du service', sc_dns:'sous-domaines',
  out_none:'Ne pas enregistrer', out_txt:'texte', out_xml:'XML', out_grep:'grep', out_all:'tous les formats',
  note_root:'⚠ Root requis : {f} — retire-les si tu n\'as pas root', note_root_on:'⚠ Root requis : {f} (mode root activé)',
  note_sn:'ℹ Le choix des ports est ignoré avec -sn.',
  setup_conn:'Connexion Termux', open_termux:'Ouvrir Termux', allow:'Autoriser', app_settings:'Paramètres de l\'appli',
  steps:'Étapes d\'installation',
  s1_h:'Installer Termux', s1_p:'Télécharge-le depuis la page GitHub officielle de Termux — la version « universal » marche sur tous les téléphones. N\'utilise pas la version du Play Store.',
  s1_btn:'⬇ Télécharger Termux (APK)',
  s2_h:'Mettre à jour les paquets', s2_p:'Ouvre Termux et colle :',
  s3_h:'Installer Nmap',
  s4_h:'Autoriser les commandes externes', s4_p:'Nécessaire pour que cette appli envoie des commandes à Termux. Colle-le toi-même dans Termux :',
  s5_h:'Donner l\'autorisation à cette appli', s5_p:'Accepte l\'autorisation « Exécuter des commandes dans l\'environnement Termux ».', s5_btn:'Demander l\'autorisation',
  s6_h:'Autoriser Termux à « s\'afficher par-dessus »',
  s6_p:'Android 10+ : Paramètres → Applis → Termux → <b>Afficher par-dessus les autres applis</b> → Autoriser. Sinon Termux ne peut pas s\'ouvrir en arrière-plan.',
  s7_h:'Tester',
  settings:'Paramètres', language:'Langue',
  root_mode:'Mode root', root_desc:'Ajoute <code>sudo</code> devant les commandes nmap. Nécessite un téléphone rooté + <code>pkg install tsu</code>. Sans root, laisse-le désactivé — les scans -sT marchent sans root.',
  legal:'Mention légale',
  legal1:'Nmap est un puissant scanner réseau. Ne scanne que des systèmes qui <b>t\'appartiennent</b> ou pour lesquels tu as une <b>autorisation écrite</b>. Un scan non autorisé peut avoir des conséquences juridiques.',
  legal2:'Pour t\'entraîner, tu peux utiliser <code>scanme.nmap.org</code>, autorisé par le projet Nmap — sans le scanner intensivement ni en continu.',
  about:'Nmap est un produit de Nmap Software LLC · cette appli n\'est pas officielle',
  t_banner2:'{n} commandes · {m} catégories · pont Termux',
  t_banner3:'Tape {help} pour commencer. Tape une commande nmap et j\'explique chaque option, puis tu peux la lancer dans Termux.',
  t_runlink:'▶ Lancer dans Termux', t_copylink:'⧉ copier', t_explain:'? expliquer',
  t_notnmap:'Ce n\'est pas une commande nmap.', t_analysis:'analyse nmap', t_noopts:'(aucune option)', t_default:'Par défaut : les 1000 ports TCP les plus courants',
  t_target:'cible', t_notarget:'⚠ Aucune cible.', t_addtarget:'Ajoute une IP ou un domaine à la fin — ex.',
  t_needroot:'⚠ Root requis :', t_rooton:'(mode root activé → sudo sera ajouté)', t_rootoff:'— sans root, retire-les et utilise -sT comme type de scan',
  t_unknown:'Absent du catalogue — vérifie l\'orthographe', t_ports:'Port(s)', t_script:'Script(s) NSE', t_timing:'Réglage de timing / performance',
  t_tapcat:'Touche une catégorie ou tape « ls 3 ».', t_nocat:'Catégorie inexistante :', t_range:'Le numéro doit être entre 1 et {n}.',
  t_nothing:'Rien à lancer. Tape d\'abord une commande nmap.', t_sent:'▶ Envoyé à Termux :',
  t_webcopied:'Mode web : commande copiée → colle-la dans Termux.', t_failed:'Envoi impossible ({e}). Voir l\'onglet Installation.',
  t_usage:'Utilisation :', t_noresult:'Aucun résultat.', t_more:'… +{n} autres résultats',
  t_target_set:'Cible →', t_target_is:'Cible :', t_target_hint:'(pour changer : target 192.168.1.1)',
  t_root:'Mode root :', t_on:'ACTIVÉ (sudo ajouté aux commandes nmap)', t_off:'DÉSACTIVÉ',
  t_notinternal:'« {c} » n\'est pas une commande interne — elle peut tourner dans le shell Termux :',
  h_help:'Cet écran d\'aide', h_ls:'Lister les catégories', h_lsn:'Commandes d\'une catégorie', h_show:'Détails d\'une commande',
  h_run:'Lancer dans Termux · seul : dernière commande nmap', h_nmap:'Explique ta commande nmap option par option', h_search:'Chercher dans le catalogue',
  h_target:'Afficher / changer la cible', h_root:'Activer/désactiver le mode sudo', h_lang:'Changer de langue (tr en de fr pl it)',
  h_setup:'Commandes d\'installation Termux', h_status:'État de la connexion Termux', h_history:'Historique', h_clear:'Effacer l\'écran',
  h_banner:'Afficher le logo', h_exit:'Retour à la liste', h_other:'Toute autre commande peut être envoyée à Termux'
},
data: `
# Définition des cibles § Ce que tu scannes : d'une IP à des sous-réseaux entiers
Adresse IP unique § Scanne une IP avec les réglages par défaut (les 1000 ports TCP les plus courants).
Domaine / hôte § Résout le domaine en IP et le scanne. Utilise la valeur du champ cible.
Plusieurs cibles § Scanne d'un coup toutes les cibles séparées par des espaces.
Liste du dernier octet § Forme courte pour .1, .5 et .10 avec des virgules.
Plage d'IP § Scanne toutes les adresses de 192.168.1.1 à .50.
Sous-réseau CIDR § Scanne les 256 adresses du sous-réseau /24.
Joker § * couvre toutes les valeurs 0-255 de l'octet. Entre guillemets pour que le shell ne l'étende pas.
Lire les cibles d'un fichier § Scanne toutes les cibles de targets.txt (séparées par lignes ou espaces).
Exclure une cible § Scanne le sous-réseau en sautant l'adresse indiquée.
Exclure les cibles d'un fichier § Retire du scan les adresses de exclude.txt.
Cible IPv6 § Active le scan IPv6 ; la cible doit avoir une adresse IPv6.
# Découverte d'hôtes § Quels appareils du réseau sont actifs ?
Scan de liste § N'envoie aucun paquet ; liste seulement les cibles et leurs noms DNS inverses.
Scan ping § Trouve les appareils actifs sans scanner de ports. Idéal pour voir qui est sur ton Wi-Fi.
Sauter le ping § Saute la découverte, considère la cible active et scanne directement les ports. Pour les hôtes qui ignorent le ping.
Ping TCP SYN § Vérifie si un hôte est actif en envoyant des SYN aux ports indiqués.
Ping TCP ACK § Découverte par paquets ACK ; utile face aux pare-feu sans état.
Ping UDP § Découverte par paquets UDP.
Ping SCTP INIT § Découverte par un paquet SCTP INIT.
Ping ICMP echo § Découverte par ping classique (echo request).
Ping ICMP timestamp § Découverte par requête d'horodatage ICMP ; alternative si l'echo est bloqué.
Ping ICMP masque d'adresse § Découverte par requête de masque d'adresse ICMP.
Ping protocole IP § Découverte avec des paquets ICMP, IGMP et IP-in-IP.
Ping ARP § La découverte la plus rapide et fiable sur un réseau local.
Désactiver le ping ARP § Utilise d'autres pings que l'ARP, même en réseau local.
Pas de résolution DNS § Saute les requêtes DNS inverses ; accélère le scan.
Toujours le DNS inverse § Fait le DNS inverse pour chaque cible, même celles qui semblent inactives.
Serveurs DNS personnalisés § Utilise les serveurs DNS indiqués pour la résolution de noms.
Résolveur DNS du système § Utilise le DNS du système au lieu du résolveur de Nmap.
Traceroute § Après le scan, affiche le chemin réseau (sauts) jusqu'à la cible.
# Techniques de scan § Scans TCP, UDP et paquets spéciaux
TCP SYN (semi-ouvert) § Le défaut avec root. Ne termine jamais la connexion ; rapide et discret.
TCP Connect § Établit des connexions TCP complètes. Sans root — c'est le défaut dans Termux.
Scan UDP § Trouve les services UDP comme DNS, SNMP et DHCP. C'est lent.
TCP + UDP ensemble § Scans SYN et UDP en une commande avec des ports par protocole.
TCP ACK § Ne dit pas ouvert/fermé ; montre si un pare-feu filtre le port.
TCP Window § Comme ACK, mais sur certains systèmes distingue les ports ouverts via la fenêtre TCP.
TCP Maimon § Scan avec les drapeaux FIN/ACK ; marche sur certains systèmes dérivés de BSD.
TCP Null § Envoie des paquets sans drapeau ; teste les filtres sans état.
TCP FIN § Envoie des paquets avec seulement le drapeau FIN.
TCP Xmas § Envoie des paquets avec FIN, PSH et URG activés.
Drapeaux TCP personnalisés § Définit les drapeaux à la main (URG ACK PSH RST SYN FIN).
SCTP INIT § Scanne les services SCTP (télécoms, SIGTRAN).
SCTP COOKIE-ECHO § Scan SCTP plus discret ; ne distingue pas ouvert de filtré.
Scan de protocoles IP § Trouve les protocoles IP (TCP, UDP, ICMP, GRE…) pris en charge par la cible.
# Choix des ports § Quels ports scanner ?
Port unique § Scanne uniquement le port 22.
Liste de ports § Scanne les ports séparés par des virgules.
Plage de ports § Scanne tous les ports de 1 à 1000.
Tous les ports § Scanne tous les ports TCP 1-65535. Peut être long.
Ports par nom de service § Choisit les ports par leur nom dans le fichier nmap-services.
Ports par protocole § U: pour les ports UDP et T: pour les ports TCP, séparément.
Mode rapide § Scanne les 100 ports les plus courants au lieu de 1000.
Top N des ports § Scanne les 20 ports le plus souvent ouverts.
Scan séquentiel § Scanne les ports dans l'ordre au lieu d'au hasard.
Ratio de ports § Scanne les ports ouverts dans plus de 10 % des cas.
Exclure des ports § Saute les ports indiqués.
# Service et version § Quel logiciel, quelle version tourne sur le port ?
Détection de version § Trouve le nom et la version du service sur chaque port ouvert.
Intensité de version § Intensité de 0 (légère) à 9 (toutes les sondes). 7 par défaut.
Détection légère § Intensité 2 : plus rapide, un peu moins précise.
Détection complète § Intensité 9 : toutes les sondes ; la plus précise mais lente.
Trace de version § Montre en détail ce qui se passe pendant la détection de version.
Version sur tous les ports § Détecte les versions sur tous les ports, même ceux ignorés d'habitude (ex. 9100).
# Système d'exploitation § Deviner l'OS grâce à l'empreinte TCP/IP
Détection de l'OS § Devine le système d'exploitation de la cible à partir de son empreinte TCP/IP.
Limiter la détection de l'OS § N'essaie que sur les cibles avec au moins un port ouvert et un fermé.
Estimation agressive de l'OS § Montre les suppositions les plus proches avec des pourcentages sans correspondance exacte.
Essais de détection de l'OS § Essaie la détection de l'OS une seule fois ; plus rapide.
Scan agressif § Détection de l'OS + version + scripts par défaut + traceroute en un.
# Scripts NSE § Contrôles détaillés avec le Nmap Script Engine
Scripts par défaut § Comme --script=default ; lance des scripts sûrs de collecte d'infos.
Scripts sûrs § Tous les scripts de la catégorie « safe » qui ne nuisent pas à la cible.
Scripts de découverte § Catégorie « discovery » : recueille plus d'infos sur le réseau et les services.
Contrôle des vulnérabilités § Scripts qui cherchent des failles connues. Seulement sur tes propres systèmes.
Récupération de bannière § Se connecte aux ports ouverts et lit le message d'accueil du service.
Titre de la page web § Affiche le titre de la page d'accueil du serveur web.
En-têtes HTTP § Liste les en-têtes de réponse HTTP du serveur.
Méthodes HTTP § Montre les méthodes prises en charge (GET, POST, PUT, DELETE…) et les risquées.
Découverte de répertoires web § Cherche des panneaux d'admin et répertoires connus.
robots.txt § Liste les chemins cachés dans robots.txt.
Certificat SSL § Titulaire, dates de validité et signature du certificat.
Suites de chiffrement TLS § Versions TLS et chiffrements pris en charge, notés de A à F.
Algorithmes SSH § Algorithmes d'échange de clés et de chiffrement du serveur SSH.
Clé d'hôte SSH § Affiche les empreintes des clés publiques du serveur SSH.
FTP anonyme § Vérifie si le serveur FTP accepte la connexion anonyme.
Infos système SMB § Nom de machine, domaine et OS via SMB.
Protocoles SMB § Versions SMB prises en charge (SMBv1 est-il actif ?).
Infos MySQL § Version et capacités du serveur MySQL.
Chiffrement RDP § Couche de sécurité et niveau de chiffrement du Bureau à distance.
Infos SNMP § Informations sur l'appareil via SNMP (UDP).
Découverte de sous-domaines § Trouve les sous-domaines en essayant des noms courants.
WHOIS (domaine) § Interroge les données d'enregistrement du domaine.
WHOIS (IP) § Titulaire et données d'enregistrement du bloc IP.
Arguments de script § Passe des paramètres avec --script-args (ex. un User-Agent perso).
Aide d'un script § Montre ce que fait un script et ses arguments.
Trace des scripts § Montre toutes les données envoyées et reçues par les scripts.
Mettre à jour la base de scripts § Rafraîchit la base pour reconnaître les nouveaux scripts.
Lister les scripts (Termux) § Liste les scripts NSE installés dans Termux, filtrés avec grep.
# Timing et performance § Équilibrer vitesse, patience et charge réseau
T0 – Paranoïaque § Attend 5 minutes entre les sondes. Pour tester un IDS ; très lent.
T1 – Furtif § Attend 15 secondes entre les sondes.
T2 – Poli § Ralentit pour ménager le réseau (pause de 0,4 s).
T3 – Normal § Le timing par défaut.
T4 – Agressif § Conseillé pour les réseaux rapides et fiables.
T5 – Démentiel § Très rapide ; peut perdre en précision.
Délai par hôte § Abandonne un hôte au bout de 5 minutes.
Débit minimum § Envoie au moins 300 paquets par seconde.
Débit maximum § Envoie au plus 50 paquets par seconde, pour ménager le réseau.
Nouvelles tentatives § Réessaie au plus deux fois les ports sans réponse.
Délai entre sondes § Attend 1 seconde entre les sondes (systèmes à débit limité).
Groupe d'hôtes parallèle § Scanne au moins 64 hôtes en même temps.
Sondes parallèles § Envoie au moins 20 sondes simultanément.
Délai RTT max § Attend au plus 300 ms la réponse d'une sonde.
RTT initial § Fixe le premier temps de réponse estimé.
# Test pare-feu / IDS § Pour tester tes propres règles de pare-feu et d'IDS
Fragmentation des paquets § Découpe l'en-tête TCP en fragments de 8 octets ; teste les filtres sans réassemblage.
MTU personnalisé § Fixe la taille des fragments (multiple de 8).
Leurres (decoys) § Mélange le scan avec 5 fausses IP aléatoires ; teste la journalisation de l'IDS.
Choisir l'IP source § Utilise une autre IP source ; les réponses vont à cette IP.
Choisir l'interface réseau § Scanne depuis l'interface indiquée (wlan0, rmnet0…).
Port source § Envoie depuis le port source 53 (DNS) ; révèle les règles trop laxistes.
Ajouter des données aléatoires § Ajoute 25 octets aléatoires aux paquets ; teste la détection par signatures.
TTL IP § Fixe le TTL des paquets sortants.
Usurpation de MAC § Utilise une adresse MAC aléatoire (utile seulement en réseau local).
Checksum invalide § Paquets avec une somme de contrôle fausse ; une réponse signifie qu'un équipement intermédiaire ne la vérifie pas.
Via un proxy § Se connecte via un proxy SOCKS4/HTTP (scan connect uniquement).
Ordre des cibles aléatoire § Scanne les hôtes dans un ordre aléatoire.
# Sortie et rapports § Enregistrer, filtrer et détailler les résultats
Sortie normale (.txt) § Enregistre le résultat affiché dans un fichier texte.
Sortie XML § Enregistre en XML pour d'autres outils.
Sortie « grepable » § Une ligne par hôte ; facile à traiter avec grep/awk.
Tous les formats § Crée scan.nmap, scan.xml et scan.gnmap ensemble.
Détaillé (-v) § Affiche les ports ouverts au fil du scan.
Très détaillé (-vv) § Encore plus d'infos de progression.
Débogage § Sortie de débogage technique (-dd pour plus).
Raison de l'état du port § Indique pourquoi un port est ouvert/fermé (syn-ack, reset…).
Ports ouverts seulement § Masque les ports fermés et filtrés.
Trace des paquets § Affiche chaque paquet envoyé et reçu.
Interfaces et routes § Liste les interfaces réseau et la table de routage vues par Nmap.
Ajouter au fichier § Ajoute à la fin du fichier au lieu de l'écraser.
Reprendre un scan § Reprend un scan interrompu depuis sa sortie -oN/-oG.
Rapport de progression § Progression et temps restant estimé toutes les 10 secondes.
XML avec style web § Lie la feuille de style de nmap.org au XML ; lisible dans un navigateur.
Filtrer les ports ouverts § Extrait les lignes avec des ports ouverts de la sortie grepable.
# Général et aide § Version, aide et privilèges
Version de Nmap § Affiche la version de nmap installée et les détails de compilation.
Aide § Affiche un court résumé de toutes les options.
Mode non privilégié § N'utilise pas de sockets bruts ; le défaut sûr pour Termux sans root.
Mode privilégié § Suppose que l'utilisateur a les droits sur les sockets bruts.
Envoi via la couche Ethernet § Envoie les paquets en trames Ethernet brutes.
Envoi via la couche IP § Envoie les paquets avec des sockets IP bruts.
Dossier de données § Utilise un dossier perso pour nmap-services, les scripts, etc.
# Scénarios prêts à l'emploi § Contrôles courants en un geste
⚡ Contrôle rapide § Scanne vite les 100 ports les plus courants.
📡 Appareils sur ton Wi-Fi § Liste tous les appareils actifs de ton réseau.
🛜 Audit du routeur § Cherche des services d'administration ouverts sur la box/le routeur.
🌐 Audit de serveur web § Ports web, version du serveur, en-têtes et certificat d'un coup.
🔒 Audit TLS § Montre le certificat et les suites de chiffrement avec leurs notes.
🔑 Audit SSH § Algorithmes SSH et clés d'hôte.
🧭 TCP complet + versions § Les 65535 ports et les versions des services. Ça prend du temps.
🛡️ Scan de vulnérabilités § Cherche des failles connues. Uniquement sur ton propre serveur !
📱 Meilleur scan sans root § Le résultat le plus complet possible dans Termux sans root.
📝 Scan avec rapport § Enregistre seulement les ports ouverts avec versions dans report.txt.
💀 Analyse agressive complète § OS, version, scripts et traceroute ensemble.
# Installation Termux § Ce qu'il faut pour lancer nmap sur le téléphone
Mettre à jour les paquets § Met à jour la liste et les paquets installés de Termux. À faire en premier.
Installer Nmap § Installe Nmap et les scripts NSE dans Termux.
Vérifier l'installation § Affiche la version si nmap est bien installé.
Autoriser les commandes externes § Nécessaire pour que cette appli envoie des commandes à Termux. À coller toi-même dans Termux.
Accès au stockage § Permet d'enregistrer des rapports dans la mémoire du téléphone (~/storage).
Copier le rapport dans Téléchargements § Copie le rapport de Termux vers le dossier Téléchargements du téléphone.
Installer tsu (téléphone rooté) § Fournit sudo sur les téléphones rootés ; le mode root l'utilise.
Nombre de scripts § Affiche combien de scripts NSE sont installés.
`
});
