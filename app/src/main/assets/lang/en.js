I18N.add('en', 'English', {
ui: {
  nav_cmds:'Commands', nav_term:'Terminal', nav_build:'Builder', nav_setup:'Setup',
  target:'Target', target_word:'TARGET', target_ph:'ip, domain or network',
  legal_short:'Only scan systems you own or have permission to test.',
  kicker:'{n} commands · {m} categories', search_ph:'Search commands, flags or descriptions…',
  all:'All', no_results:'No results for "{q}".',
  copy:'Copy', term:'Terminal', run:'Run', run_termux:'▶ Run in Termux',
  copied:'Copied', copy_fail:'Couldn\'t copy — select it manually',
  web_copied:'Web mode: command copied → paste it into Termux', running:'▶ Running in Termux…',
  need_perm:'Termux permission needed — allow it', no_termux:'Termux isn\'t installed — see the Setup tab',
  error:'Error', perm_denied:'Permission denied', open_termux_web:'In web mode, open Termux yourself',
  apk_only:'Only available in the APK', install_first:'Install Termux first', perm_ok:'Permission already granted ✓',
  st_ready:'TERMUX ✓', st_ready_s:'TERMUX ✓', st_ready_t:'Termux is connected. "Run" opens the command directly in Termux.',
  st_noperm:'PERMISSION NEEDED', st_noperm_s:'PERMISSION?', st_noperm_t:'Termux is installed but this app has no permission yet. Tap "Allow".',
  st_missing:'NO TERMUX', st_missing_s:'NO TERMUX', st_missing_t:'Termux not found. Install it with step 1 below.',
  st_web:'WEB MODE', st_web_s:'WEB MODE', st_web_t:'You\'re in a browser: "Run" copies the command and you paste it into Termux. Direct running works in the APK.',
  builder:'Command Builder', b_target:'Target', b_scan:'Scan type', b_ports:'Ports', b_timing:'Timing',
  b_detect:'Detection & discovery', b_output:'Output', b_script:'NSE script', b_save:'Save to file',
  so_def:'Default (-sS with root, otherwise -sT)', so_sT:'TCP Connect (no root needed)', so_sS:'TCP SYN (root)', so_sU:'UDP (root)',
  so_sn:'Ping only / device discovery', so_sA:'TCP ACK (root)', so_sF:'TCP FIN (root)', so_sN:'TCP Null (root)', so_sX:'TCP Xmas (root)', so_sL:'List scan',
  po_def:'Default (top 1000)', po_F:'Fast (100 ports)', po_all:'All ports (65535)', po_custom:'Custom…', po_ph:'e.g. 22,80,443 or 1-500',
  tg_sV:'version', tg_sC:'scripts', tg_O:'OS', tg_A:'aggressive', tg_Pn:'no ping', tg_n:'no DNS', tg_6:'IPv6',
  tg_v:'verbose', tg_open:'open only', tg_reason:'reason',
  sc_none:'None', sc_default:'default scripts', sc_safe:'safe scripts', sc_vuln:'vulnerability checks (your own systems)',
  sc_banner:'service banner', sc_dns:'subdomains',
  out_none:'Don\'t save', out_txt:'text', out_xml:'XML', out_grep:'grep', out_all:'all formats',
  note_root:'⚠ Needs root: {f} — remove these if you don\'t have root', note_root_on:'⚠ Needs root: {f} (Root mode on)',
  note_sn:'ℹ Port selection is ignored with -sn.',
  setup_conn:'Termux Connection', open_termux:'Open Termux', allow:'Allow', app_settings:'App settings',
  steps:'Setup Steps',
  s1_h:'Install Termux', s1_p:'Download it from Termux\'s official GitHub page — the "universal" build works on every phone. Don\'t use the Play Store version.',
  s1_btn:'⬇ Download Termux (APK)',
  s2_h:'Update packages', s2_p:'Open Termux and paste:',
  s3_h:'Install Nmap',
  s4_h:'Allow external commands', s4_p:'Needed so this app can send commands to Termux. Paste it into Termux yourself:',
  s5_h:'Grant permission to this app', s5_p:'Approve the "Run commands in Termux environment" permission.', s5_btn:'Request permission',
  s6_h:'Let Termux "display over other apps"',
  s6_p:'Android 10+: Settings → Apps → Termux → <b>Display over other apps</b> → Allow. Without it Termux can\'t open from the background.',
  s7_h:'Test it',
  settings:'Settings', language:'Language',
  root_mode:'Root mode', root_desc:'Adds <code>sudo</code> in front of nmap commands. Needs a rooted phone + <code>pkg install tsu</code>. Leave it off without root — -sT scans work without root.',
  legal:'Legal Notice',
  legal1:'Nmap is a powerful network scanner. Only scan systems you <b>own</b> or have <b>written permission</b> to test. Unauthorized scanning can have legal consequences.',
  legal2:'For practice you can use <code>scanme.nmap.org</code>, which the Nmap project allows — don\'t scan it heavily or continuously.',
  about:'Nmap is a product of Nmap Software LLC · this app is unofficial',
  t_banner2:'{n} commands · {m} categories · Termux bridge',
  t_banner3:'Type {help} to start. Type an nmap command and I\'ll explain every flag, then you can run it in Termux.',
  t_runlink:'▶ Run in Termux', t_copylink:'⧉ copy', t_explain:'? explain',
  t_notnmap:'This isn\'t an nmap command.', t_analysis:'nmap analysis', t_noopts:'(no options)', t_default:'Default: top 1000 TCP ports',
  t_target:'target', t_notarget:'⚠ No target.', t_addtarget:'Add an IP or domain at the end — e.g.',
  t_needroot:'⚠ Needs root:', t_rooton:'(Root mode on → sudo will be added)', t_rootoff:'— without root remove these and use -sT as the scan type',
  t_unknown:'Not in the catalogue — check the spelling', t_ports:'Port(s)', t_script:'NSE script(s)', t_timing:'Timing / performance setting',
  t_tapcat:'Tap a category or type "ls 3".', t_nocat:'No such category:', t_range:'Command number must be 1-{n}.',
  t_nothing:'Nothing to run. Type an nmap command first.', t_sent:'▶ Sent to Termux:',
  t_webcopied:'Web mode: command copied → paste it into Termux.', t_failed:'Couldn\'t send ({e}). Check the Setup tab.',
  t_usage:'Usage:', t_noresult:'No results.', t_more:'… +{n} more results',
  t_target_set:'Target →', t_target_is:'Target:', t_target_hint:'(to change: target 192.168.1.1)',
  t_root:'Root mode:', t_on:'ON (sudo is added to nmap commands)', t_off:'OFF',
  t_notinternal:'"{c}" isn\'t a built-in command — it can run in the Termux shell:',
  h_help:'This help screen', h_ls:'List categories', h_lsn:'Commands in a category', h_show:'Command details',
  h_run:'Run in Termux · alone: last nmap command', h_nmap:'Explains your nmap command flag by flag', h_search:'Search the catalogue',
  h_target:'Show / change the target', h_root:'Turn sudo mode on/off', h_lang:'Change language (tr en de fr pl it)',
  h_setup:'Termux setup commands', h_status:'Termux connection status', h_history:'Command history', h_clear:'Clear the screen',
  h_banner:'Show the logo', h_exit:'Back to the command list', h_other:'Any other command can be sent to Termux'
},
data: `
# Target Specification § Define what to scan: from one IP to whole subnets
Single IP address § Scans one IP with default settings (the 1000 most common TCP ports).
Domain / host § Resolves the domain to an IP and scans it. Uses the value in the target box.
Multiple targets § Scans all space-separated targets in one go.
Last-octet list § Short form for .1, .5 and .10 using commas.
IP range § Scans every address from 192.168.1.1 to .50.
CIDR subnet § Scans all 256 addresses in the /24 subnet.
Wildcard § * covers every value 0-255 of the octet. Quoted so the shell doesn't expand it.
Read targets from a file § Scans every target in targets.txt (separated by lines or spaces).
Exclude a target § Scans the subnet but skips the given address.
Exclude targets from a file § Leaves the addresses in exclude.txt out of the scan.
IPv6 target § Enables IPv6 scanning; the target needs an IPv6 address.
# Host Discovery § Which devices on the network are up?
List scan § Sends no packets to targets; only lists them and their reverse-DNS names.
Ping scan § Finds devices that are up without scanning ports. Ideal for seeing who is on your Wi-Fi.
Skip ping § Skips host discovery, treats the target as up and scans ports directly. For hosts that ignore ping.
TCP SYN ping § Checks if a host is up by sending SYN to the given ports.
TCP ACK ping § Discovery with ACK packets; useful against stateless firewalls.
UDP ping § Discovery with UDP packets.
SCTP INIT ping § Discovery with an SCTP INIT packet.
ICMP echo ping § Discovery with a classic ping (echo request).
ICMP timestamp ping § Discovery with an ICMP timestamp request; an alternative when echo is blocked.
ICMP address-mask ping § Discovery with an ICMP address-mask request.
IP protocol ping § Discovery with ICMP, IGMP and IP-in-IP packets.
ARP ping § The fastest and most reliable discovery on a local network.
Disable ARP ping § Uses other ping types instead of ARP even on the local network.
No DNS resolution § Skips reverse-DNS lookups; makes the scan faster.
Always reverse DNS § Does reverse DNS for every target, even ones that seem down.
Custom DNS servers § Uses the given DNS servers for name resolution.
System DNS resolver § Uses the operating system's DNS instead of Nmap's own resolver.
Traceroute § After the scan, shows the network path (hops) to the target.
# Scan Techniques § TCP, UDP and special packet scans
TCP SYN (half-open) § The default with root. Never completes the connection; fast and quiet.
TCP Connect § Makes full TCP connections. No root needed — this is the default in Termux.
UDP scan § Finds UDP services like DNS, SNMP and DHCP. It is slow.
TCP + UDP together § SYN and UDP scans in one command with protocol-specific ports.
TCP ACK § Doesn't tell open/closed; shows whether a firewall filters the port.
TCP Window § Like ACK, but on some systems tells open ports from the TCP window size.
TCP Maimon § Scan with FIN/ACK flags; works on some BSD-derived systems.
TCP Null § Sends packets with no flags; tests stateless filters.
TCP FIN § Sends packets with only the FIN flag.
TCP Xmas § Sends packets with FIN, PSH and URG set.
Custom TCP flags § Sets the flags by hand (URG ACK PSH RST SYN FIN).
SCTP INIT § Scans SCTP services (telecom, SIGTRAN).
SCTP COOKIE-ECHO § A quieter SCTP scan; can't tell open from filtered.
IP protocol scan § Finds which IP protocols (TCP, UDP, ICMP, GRE…) the target supports.
# Port Selection § Which ports should be scanned?
Single port § Scans only port 22.
Port list § Scans the comma-separated ports.
Port range § Scans every port from 1 to 1000.
All ports § Scans all TCP ports 1-65535. Can take a long time.
Ports by service name § Picks ports by their names in the nmap-services file.
Protocol-specific ports § U: for UDP and T: for TCP ports, set separately.
Fast mode § Scans the 100 most common ports instead of 1000.
Top N ports § Scans the 20 ports most often found open.
Sequential port scan § Scans ports in order instead of randomly.
Port ratio § Scans ports that are open more than 10% of the time.
Exclude ports § Skips the given ports.
# Service & Version § Which software and version runs on the port?
Version detection § Finds the name and version of the service on each open port.
Version intensity § Sets intensity from 0 (light) to 9 (all probes). Default is 7.
Light version detection § Intensity 2: faster, slightly less accurate.
Full version detection § Intensity 9: tries every probe; most accurate but slow.
Version trace § Shows in detail what happens during version detection.
Version on all ports § Detects versions on every port, including normally skipped ones (e.g. 9100).
# Operating System § OS guess from the TCP/IP fingerprint
OS detection § Guesses the target's operating system from its TCP/IP fingerprint.
Limit OS detection § Only tries targets with at least one open and one closed port.
Aggressive OS guess § Shows the closest guesses with percentages when there is no exact match.
OS detection tries § Tries OS detection at most once; makes it faster.
Aggressive scan § OS detection + version + default scripts + traceroute in one.
# NSE Scripts § Detailed checks with the Nmap Script Engine
Default scripts § Same as --script=default; runs safe information-gathering scripts.
Safe scripts § Every script in the "safe" category that won't harm the target.
Discovery scripts § The "discovery" category that gathers more about the network and services.
Vulnerability check § Scripts that check for known vulnerabilities. Use only on your own systems.
Banner grabbing § Connects to open ports and reads the service's greeting.
Web page title § Shows the title of the web server's home page.
HTTP headers § Lists the HTTP response headers the server returns.
HTTP methods § Shows the supported methods (GET, POST, PUT, DELETE…) and the risky ones.
Web directory discovery § Looks for known admin panels and directories.
robots.txt § Lists the hidden paths in robots.txt.
SSL certificate § Certificate owner, validity dates and signature info.
TLS cipher suites § Supported TLS versions and ciphers with A-F grades.
SSH algorithms § The key-exchange and encryption algorithms the SSH server supports.
SSH host key § Shows the SSH server's public key fingerprints.
Anonymous FTP § Checks whether the FTP server allows anonymous login.
SMB system info § Computer name, domain and OS over SMB.
SMB protocols § Supported SMB versions (is SMBv1 enabled?).
MySQL info § MySQL server version and capabilities.
RDP encryption § Remote Desktop security layer and encryption level.
SNMP info § Device information over SNMP (UDP).
Subdomain discovery § Finds a domain's subdomains by trying common names.
WHOIS (domain) § Looks up the domain's registration details.
WHOIS (IP) § Owner and registration details of the IP block.
Script arguments § Passes parameters to scripts with --script-args (e.g. a custom User-Agent).
Script help § Shows what a script does and its arguments.
Script trace § Shows all data the scripts send and receive.
Update script database § Refreshes the database so newly added scripts are recognised.
List scripts (Termux) § Lists the NSE scripts installed in Termux, filtered with grep.
# Timing & Performance § Balance speed, patience and network load
T0 – Paranoid § Waits 5 minutes between probes. For IDS tests; very slow.
T1 – Sneaky § Waits 15 seconds between probes.
T2 – Polite § Slows down to spare the network (0.4 s wait).
T3 – Normal § The default timing.
T4 – Aggressive § Recommended for fast, reliable networks.
T5 – Insane § Very fast; may lose accuracy.
Host timeout § Gives up on a host after 5 minutes.
Minimum rate § Sends at least 300 packets per second.
Maximum rate § Sends at most 50 packets per second, to spare the network.
Retries § Retries unanswered ports at most twice.
Probe delay § Waits 1 second between probes (for rate-limited systems).
Parallel host group § Scans at least 64 hosts together at once.
Parallel probes § Sends at least 20 probes at the same time.
Max RTT timeout § Waits at most 300 ms for a probe reply.
Initial RTT § Sets the first estimated reply time.
# Firewall / IDS Testing § For testing your own firewall and IDS rules
Packet fragmentation § Splits the TCP header into 8-byte fragments; tests filters that don't reassemble.
Custom MTU § Sets the fragment size (must be a multiple of 8).
Decoys § Mixes the scan among 5 random fake IPs; tests IDS logging.
Set source IP § Uses a different source IP in packets; replies go to that IP.
Choose network interface § Scans from the given interface (wlan0, rmnet0…).
Source port § Sends packets from source port 53 (DNS); reveals loose rules.
Append random data § Adds 25 random bytes to packets; tests signature-based detection.
IP TTL § Sets the TTL of outgoing packets.
MAC spoofing § Uses a random MAC address (only meaningful on a local network).
Bad checksum § Packets with broken checksums; a reply means a device in between doesn't validate them.
Through a proxy § Connects through a SOCKS4/HTTP proxy (connect scan only).
Randomise target order § Scans hosts in random order instead of sequentially.
# Output & Reports § Save, filter and detail the results
Normal output (.txt) § Saves the on-screen result to a text file.
XML output § Saves as XML for importing into other tools.
Grepable output § One line per host; easy to process with grep/awk.
All formats § Creates scan.nmap, scan.xml and scan.gnmap together.
Verbose (-v) § Shows open ports as they are found during the scan.
Very verbose (-vv) § Even more progress information.
Debugging § Technical debug output (-dd for more).
Port state reason § Shows why a port is considered open/closed (syn-ack, reset…).
Open ports only § Hides closed and filtered ports from the output.
Packet trace § Shows every packet sent and received.
Interface and route list § Lists the network interfaces and routing table Nmap sees.
Append to file § Appends to the file instead of overwriting it.
Resume a scan § Continues an interrupted scan from its -oN/-oG output.
Progress report § Progress and remaining-time estimate every 10 seconds.
XML with web style § Links the nmap.org stylesheet to the XML; opens readable in a browser.
Filter open ports § Extracts lines with open ports from the grepable output.
# General & Help § Version, help and privilege settings
Nmap version § Shows the installed nmap version and build details.
Help § Shows a short summary of all options.
Unprivileged mode § Doesn't use raw sockets; the safe default for Termux without root.
Privileged mode § Assumes the user has raw-socket privileges.
Send via Ethernet layer § Sends packets as raw Ethernet frames.
Send via IP layer § Sends packets with raw IP sockets.
Data directory § Uses a custom folder for nmap-services, scripts etc.
# Ready-made Scenarios § Common audits with one tap
⚡ Quick check § Quickly scans the 100 most common ports.
📡 Devices on your Wi-Fi § Lists every device that is up on your network.
🛜 Router audit § Checks the modem/router for open management services.
🌐 Web server audit § Web ports, server version, headers and certificate in one go.
🔒 TLS audit § Shows the certificate and cipher suites with grades.
🔑 SSH audit § SSH algorithms and host keys.
🧭 Full TCP + versions § All 65535 ports and service versions. Takes a while.
🛡️ Vulnerability scan § Checks for known vulnerabilities. Only on your own server!
📱 Best scan without root § The most complete result you can get in Termux without root.
📝 Scan with report § Saves only open ports with versions to report.txt.
💀 Full aggressive analysis § OS, version, scripts and traceroute together.
# Termux Setup § What you need to run nmap on the phone
Update packages § Updates Termux's package list and installed packages. Do this first.
Install Nmap § Installs Nmap and the NSE scripts in Termux.
Verify the install § Prints the version if nmap is installed correctly.
Allow external commands § Needed so this app can send commands to Termux. Paste it into Termux yourself.
Storage permission § Lets you save reports to phone storage (~/storage).
Copy the report to Downloads § Copies the report file from Termux to the phone's Downloads folder.
Install tsu (rooted phones) § Provides the sudo command on rooted phones; Root mode in Settings uses it.
Script count § Shows how many NSE scripts are installed.
`
});
