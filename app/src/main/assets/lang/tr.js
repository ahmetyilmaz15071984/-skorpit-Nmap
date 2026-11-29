I18N.add('tr', 'Türkçe', {
ui: {
  nav_cmds:'Komutlar', nav_term:'Terminal', nav_build:'Oluşturucu', nav_setup:'Kurulum',
  target:'Hedef', target_word:'HEDEF', target_ph:'ip, alan adı veya ağ',
  legal_short:'Yalnızca sahibi olduğun veya izin aldığın sistemleri tara.',
  kicker:'{n} komut · {m} kategori', search_ph:'Komut, bayrak veya açıklama ara…',
  all:'Tümü', no_results:'"{q}" için sonuç yok.',
  copy:'Kopyala', term:'Terminal', run:'Çalıştır', run_termux:'▶ Termux\'ta çalıştır',
  copied:'Kopyalandı', copy_fail:'Kopyalanamadı — elle seç',
  web_copied:'Web modu: komut kopyalandı → Termux\'a yapıştır', running:'▶ Termux\'ta çalışıyor…',
  need_perm:'Termux izni gerekli — izin ver', no_termux:'Termux kurulu değil — Kurulum sekmesine bak',
  error:'Hata', perm_denied:'İzin verilmedi', open_termux_web:'Web modunda Termux\'u kendin aç',
  apk_only:'Sadece APK sürümünde', install_first:'Önce Termux\'u kur', perm_ok:'İzin zaten verilmiş ✓',
  st_ready:'TERMUX ✓', st_ready_s:'TERMUX ✓', st_ready_t:'Termux bağlı. "Çalıştır" dediğin komut doğrudan Termux\'ta açılır.',
  st_noperm:'İZİN GEREKLİ', st_noperm_s:'İZİN?', st_noperm_t:'Termux kurulu ama bu uygulamaya izin verilmemiş. "İzin ver"e bas.',
  st_missing:'TERMUX YOK', st_missing_s:'TERMUX YOK', st_missing_t:'Termux bulunamadı. Aşağıdaki 1. adımdan kur.',
  st_web:'WEB MODU', st_web_s:'WEB MODU', st_web_t:'Tarayıcıda çalışıyorsun: "Çalıştır" komutu kopyalar, sen Termux\'a yapıştırırsın. Doğrudan çalıştırma APK sürümünde.',
  builder:'Komut Oluşturucu', b_target:'Hedef', b_scan:'Tarama tipi', b_ports:'Portlar', b_timing:'Zamanlama',
  b_detect:'Algılama ve keşif', b_output:'Çıktı', b_script:'NSE script', b_save:'Dosyaya kaydet',
  so_def:'Varsayılan (root varsa -sS, yoksa -sT)', so_sT:'TCP Connect (root gerekmez)', so_sS:'TCP SYN (root)', so_sU:'UDP (root)',
  so_sn:'Sadece ping / cihaz keşfi', so_sA:'TCP ACK (root)', so_sF:'TCP FIN (root)', so_sN:'TCP Null (root)', so_sX:'TCP Xmas (root)', so_sL:'Liste taraması',
  po_def:'Varsayılan (en yaygın 1000)', po_F:'Hızlı (100 port)', po_all:'Tüm portlar (65535)', po_custom:'Özel…', po_ph:'ör. 22,80,443 veya 1-500',
  tg_sV:'versiyon', tg_sC:'script', tg_O:'işletim sis.', tg_A:'agresif', tg_Pn:'ping yok', tg_n:'DNS yok', tg_6:'IPv6',
  tg_v:'ayrıntılı', tg_open:'sadece açık', tg_reason:'neden',
  sc_none:'Yok', sc_default:'varsayılan scriptler', sc_safe:'güvenli scriptler', sc_vuln:'zafiyet kontrolü (kendi sistemin)',
  sc_banner:'servis karşılama mesajı', sc_dns:'alt alan adları',
  out_none:'Kaydetme', out_txt:'metin', out_xml:'XML', out_grep:'grep', out_all:'hepsi',
  note_root:'⚠ Root gerekir: {f} — root yoksa bunları kaldır', note_root_on:'⚠ Root gerekir: {f} (Root modu açık)',
  note_sn:'ℹ -sn ile port seçimi yok sayılır.',
  setup_conn:'Termux Bağlantısı', open_termux:'Termux\'u aç', allow:'İzin ver', app_settings:'Uygulama ayarları',
  steps:'Kurulum Adımları',
  s1_h:'Termux\'u kur', s1_p:'Termux\'un resmi GitHub sayfasından indir — "universal" sürüm her telefonda çalışır. Play Store sürümünü kurma.',
  s1_btn:'⬇ Termux\'u indir (APK)',
  s2_h:'Paketleri güncelle', s2_p:'Termux\'u aç ve yapıştır:',
  s3_h:'Nmap\'i kur',
  s4_h:'Dış komut iznini aç', s4_p:'Bu uygulamanın Termux\'a komut gönderebilmesi için gerekli. Termux\'a elle yapıştır:',
  s5_h:'Bu uygulamaya izin ver', s5_p:'"Termux ortamında komut çalıştır" iznini onayla.', s5_btn:'İzin iste',
  s6_h:'Termux\'a "üstte göster" izni',
  s6_p:'Android 10 ve üstü: Ayarlar → Uygulamalar → Termux → <b>Diğer uygulamaların üzerinde göster</b> → İzin ver. Bu olmadan Termux arka plandan açılamaz.',
  s7_h:'Test et',
  settings:'Ayarlar', language:'Dil',
  root_mode:'Root modu', root_desc:'nmap komutlarının başına <code>sudo</code> ekler. Root\'lu cihaz + <code>pkg install tsu</code> gerekir. Root yoksa kapalı bırak; -sT taramaları root\'suz çalışır.',
  legal:'Yasal Uyarı',
  legal1:'Nmap güçlü bir ağ tarama aracıdır. Yalnızca <b>sahibi olduğun</b> ya da <b>yazılı izin aldığın</b> sistemleri tara. İzinsiz tarama yasal sorumluluk doğurabilir.',
  legal2:'Deneme için Nmap projesinin izin verdiği <code>scanme.nmap.org</code> adresini kullanabilirsin; yoğun ya da sürekli tarama yapma.',
  about:'Nmap, Nmap Software LLC\'nin ürünüdür · bu uygulama resmi değildir',
  t_banner2:'{n} komut · {m} kategori · Termux köprüsü',
  t_banner3:'Başlamak için {help} yaz. Bir nmap komutu yazarsan bayrakları tek tek açıklarım, sonra Termux\'ta çalıştırırsın.',
  t_runlink:'▶ Termux\'ta çalıştır', t_copylink:'⧉ kopyala', t_explain:'? açıkla',
  t_notnmap:'Bu bir nmap komutu değil.', t_analysis:'nmap analizi', t_noopts:'(seçenek yok)', t_default:'Varsayılan: en yaygın 1000 TCP portu',
  t_target:'hedef', t_notarget:'⚠ Hedef yok.', t_addtarget:'Sonuna IP veya alan adı ekle — ör.',
  t_needroot:'⚠ Root gerekir:', t_rooton:'(Root modu açık → sudo eklenecek)', t_rootoff:'— root yoksa bunları çıkar, tarama tipi olarak -sT kullan',
  t_unknown:'Katalogda yok — yazımı kontrol et', t_ports:'Port(lar)', t_script:'NSE script(ler)i', t_timing:'Zamanlama / performans ayarı',
  t_tapcat:'Bir kategoriye dokun ya da "ls 3" yaz.', t_nocat:'Kategori yok:', t_range:'Komut no 1-{n} arası olmalı.',
  t_nothing:'Çalıştırılacak komut yok. Önce bir nmap komutu yaz.', t_sent:'▶ Termux\'a gönderildi:',
  t_webcopied:'Web modu: komut panoya kopyalandı → Termux\'a yapıştır.', t_failed:'Gönderilemedi ({e}). Kurulum sekmesine bak.',
  t_usage:'Kullanım:', t_noresult:'Sonuç yok.', t_more:'… +{n} sonuç daha',
  t_target_set:'Hedef →', t_target_is:'Hedef:', t_target_hint:'(değiştirmek için: target 192.168.1.1)',
  t_root:'Root modu:', t_on:'AÇIK (nmap komutlarına sudo eklenir)', t_off:'KAPALI',
  t_notinternal:'"{c}" dahili komut değil — Termux kabuğunda çalıştırılabilir:',
  h_help:'Bu yardım ekranı', h_ls:'Kategorileri listele', h_lsn:'Kategorideki komutlar', h_show:'Komut ayrıntısı',
  h_run:'Termux\'ta çalıştır · tek başına: son nmap komutu', h_nmap:'Yazdığın nmap komutunu bayrak bayrak açıklar', h_search:'Katalogda arama',
  h_target:'Hedefi göster / değiştir', h_root:'sudo modunu aç/kapat', h_lang:'Dili değiştir (tr en de fr pl it)',
  h_setup:'Termux kurulum komutları', h_status:'Termux bağlantı durumu', h_history:'Komut geçmişi', h_clear:'Ekranı temizle',
  h_banner:'Logoyu göster', h_exit:'Komut listesine dön', h_other:'Diğer her komut Termux\'a gönderilebilir'
},
data: `
# Hedef Belirleme § Neyi tarayacağını tanımla: tek IP'den alt ağa
Tek IP adresi § Tek bir IP'yi varsayılan ayarlarla tarar (en yaygın 1000 TCP portu).
Alan adı / host § Alan adını IP'ye çözüp tarar. Hedef kutusundaki değer kullanılır.
Birden fazla hedef § Boşlukla ayrılmış hedeflerin hepsini tek seferde tarar.
Son oktet listesi § Virgülle .1, .5 ve .10 adreslerini kısaca belirtir.
IP aralığı § 192.168.1.1 ile .50 arasındaki tüm adresleri tarar.
CIDR alt ağ § /24 alt ağındaki 256 adresin tamamını tarar.
Joker karakter § * ile oktetin 0-255 tüm değerlerini kapsar. Kabuk genişletmesin diye tırnak içinde.
Dosyadan hedef oku § targets.txt içindeki (satır veya boşlukla ayrılmış) tüm hedefleri tarar.
Hedef hariç tut § Alt ağı tarar ama belirtilen adresi atlar.
Dosyadakileri hariç tut § exclude.txt içindeki adresleri taramadan çıkarır.
IPv6 hedef § IPv6 taramasını açar; hedefin IPv6 adresi olmalı.
# Host Keşfi § Ağda hangi cihazlar ayakta?
Liste taraması § Hedeflere paket göndermez; sadece listeyi ve ters DNS adlarını gösterir.
Ping taraması § Sadece ayakta olan cihazları bulur, port taramaz. Wi-Fi'daki cihazları görmek için ideal.
Ping'i atla § Host keşfini atlar, hedefi açık sayıp doğrudan port tarar. Ping'e cevap vermeyen hedefler için.
TCP SYN ping § Belirtilen portlara SYN göndererek hostun ayakta olup olmadığını anlar.
TCP ACK ping § ACK paketiyle keşif; durum tutmayan güvenlik duvarlarında işe yarar.
UDP ping § UDP paketleriyle keşif yapar.
SCTP INIT ping § SCTP INIT paketiyle keşif.
ICMP echo ping § Klasik ping (echo request) ile keşif.
ICMP timestamp ping § ICMP zaman damgası isteğiyle keşif; echo engelliyse alternatif.
ICMP adres maskesi ping § ICMP adres maskesi isteğiyle keşif.
IP protokol ping § ICMP, IGMP ve IP-in-IP paketleriyle keşif.
ARP ping § Yerel ağda ARP ile en hızlı ve en güvenilir keşif.
ARP ping'i kapat § Yerel ağda bile ARP yerine diğer ping türlerini kullanır.
DNS çözümleme kapalı § Ters DNS sorgusu yapmaz; taramayı hızlandırır.
Her zaman ters DNS § Kapalı görünenler dahil tüm hedefler için ters DNS yapar.
Özel DNS sunucusu § Ad çözümleme için belirtilen DNS sunucularını kullanır.
Sistem DNS çözücüsü § Nmap'in kendi çözücüsü yerine sistemin DNS'ini kullanır.
Traceroute § Taramadan sonra hedefe giden ağ yolunu (hop'ları) gösterir.
# Tarama Teknikleri § TCP, UDP ve özel paket taramaları
TCP SYN (yarı açık) § Root'un varsayılanı. Bağlantıyı tamamlamaz; hızlı ve az iz bırakır.
TCP Connect § Tam TCP bağlantısı kurar. Root gerektirmez — Termux'ta varsayılan budur.
UDP taraması § DNS, SNMP, DHCP gibi UDP servislerini bulur. Yavaştır.
TCP + UDP birlikte § SYN ve UDP taramasını protokole özel portlarla tek komutta yapar.
TCP ACK § Açık/kapalı demez; güvenlik duvarının portu filtreleyip filtrelemediğini gösterir.
TCP Window § ACK gibi çalışır; bazı sistemlerde pencere boyutundan açık portu ayırt eder.
TCP Maimon § FIN/ACK bayraklı tarama; bazı BSD türevlerinde sonuç verir.
TCP Null § Hiç bayrak olmayan paket gönderir; durum tutmayan filtreleri test eder.
TCP FIN § Sadece FIN bayraklı paket gönderir.
TCP Xmas § FIN, PSH ve URG bayrakları açık paket gönderir.
Özel TCP bayrakları § Bayrakları elle belirler (URG ACK PSH RST SYN FIN).
SCTP INIT § SCTP servislerini (telekom, SIGTRAN) tarar.
SCTP COOKIE-ECHO § Daha sessiz SCTP taraması; açık ve filtrelenmiş portu ayıramaz.
IP protokol taraması § Hedefin hangi IP protokollerini (TCP, UDP, ICMP, GRE…) desteklediğini bulur.
# Port Belirleme § Hangi portlar taransın?
Tek port § Sadece 22 numaralı portu tarar.
Port listesi § Virgülle ayrılmış portları tarar.
Port aralığı § 1 ile 1000 arasındaki tüm portları tarar.
Tüm portlar § 1-65535 arası tüm TCP portlarını tarar. Uzun sürebilir.
Servis adıyla port § Portları nmap-services dosyasındaki isimleriyle seçer.
Protokole özel portlar § U: ile UDP, T: ile TCP portlarını ayrı belirtir.
Hızlı mod § Varsayılan 1000 yerine en yaygın 100 portu tarar.
En popüler N port § En sık açık bulunan 20 portu tarar.
Sıralı port taraması § Portları rastgele değil, küçükten büyüğe sırayla tarar.
Port oranı § Açık bulunma oranı %10'dan yüksek olan portları tarar.
Port hariç tut § Belirtilen portları taramaz.
# Servis & Versiyon § Portta hangi yazılım, hangi sürüm çalışıyor?
Versiyon tespiti § Açık portlarda çalışan servisin adını ve sürümünü bulur.
Versiyon yoğunluğu § 0 (hafif) ile 9 (tüm problar) arası yoğunluk seçer. Varsayılan 7.
Hafif versiyon tespiti § Yoğunluk 2: daha hızlı, biraz daha az isabetli.
Tam versiyon tespiti § Yoğunluk 9: tüm problar denenir; en isabetli ama yavaş.
Versiyon izleme § Versiyon tespiti sırasında olanları ayrıntılı gösterir.
Tüm portlarda versiyon § Normalde atlanan portlar (ör. 9100) dahil hepsinde versiyon tespiti yapar.
# İşletim Sistemi § TCP/IP parmak izi ile OS tahmini
OS tespiti § TCP/IP parmak izinden hedefin işletim sistemini tahmin eder.
OS tespitini sınırla § Sadece en az bir açık ve bir kapalı portu olan hedeflerde dener.
Agresif OS tahmini § Kesin eşleşme yoksa en yakın tahminleri yüzdeleriyle gösterir.
OS deneme sayısı § OS tespitini en fazla 1 kez dener; hızlandırır.
Agresif tarama § OS tespiti + versiyon + varsayılan scriptler + traceroute bir arada.
# NSE Scriptleri § Nmap Script Engine ile ayrıntılı denetim
Varsayılan scriptler § --script=default ile aynı; güvenli bilgi toplama scriptlerini çalıştırır.
Güvenli scriptler § Hedefe zarar vermeyecek "safe" kategorisindeki tüm scriptler.
Keşif scriptleri § Ağ ve servisler hakkında ek bilgi toplayan "discovery" kategorisi.
Zafiyet kontrolü § Bilinen açıkları kontrol eden scriptler. Sadece kendi sistemlerinde kullan.
Banner yakalama § Açık portlara bağlanıp servisin karşılama mesajını okur.
Web sayfa başlığı § Web sunucusunun ana sayfa başlığını gösterir.
HTTP başlıkları § Sunucunun döndürdüğü HTTP yanıt başlıklarını listeler.
HTTP metotları § Desteklenen metotları (GET, POST, PUT, DELETE…) ve riskli olanları gösterir.
Web dizin keşfi § Bilinen yönetim panelleri ve dizinleri arar.
robots.txt § robots.txt dosyasındaki gizlenmiş yolları listeler.
SSL sertifikası § Sertifika sahibi, geçerlilik tarihleri ve imza bilgisi.
TLS şifre takımları § Desteklenen TLS sürümleri ve şifreler, A-F notlarıyla.
SSH algoritmaları § SSH sunucusunun desteklediği anahtar değişimi ve şifreleme algoritmaları.
SSH host anahtarı § SSH sunucusunun açık anahtar parmak izlerini gösterir.
Anonim FTP § FTP sunucusunun anonim girişe izin verip vermediğini kontrol eder.
SMB sistem bilgisi § SMB üzerinden bilgisayar adı, etki alanı ve OS bilgisi.
SMB protokolleri § Desteklenen SMB sürümleri (SMBv1 açık mı?).
MySQL bilgisi § MySQL sunucu sürümü ve yetenekleri.
RDP şifreleme § Uzak Masaüstü sunucusunun güvenlik katmanı ve şifreleme seviyesi.
SNMP bilgisi § SNMP üzerinden cihaz bilgisi (UDP).
Alt alan adı keşfi § Yaygın isimleri deneyerek alan adının alt alan adlarını bulur.
WHOIS (alan adı) § Alan adının kayıt bilgilerini sorgular.
WHOIS (IP) § IP bloğunun sahibi ve kayıt bilgileri.
Script argümanı § --script-args ile scriptlere parametre geçirir (ör. özel User-Agent).
Script yardımı § Bir scriptin ne yaptığını ve argümanlarını gösterir.
Script izleme § Scriptlerin gönderip aldığı tüm verileri gösterir.
Script veritabanını güncelle § Yeni eklenen scriptlerin tanınması için veritabanını yeniler.
Scriptleri listele (Termux) § Termux'ta yüklü NSE scriptlerini listeler, grep ile süzer.
# Zamanlama & Performans § Hız, sabır ve ağ yükü dengesi
T0 – Paranoyak § Problar arasında 5 dakika bekler. IDS testleri için; çok yavaş.
T1 – Sinsi § Problar arasında 15 saniye bekler.
T2 – Kibar § Ağı yormamak için yavaşlar (0,4 sn bekleme).
T3 – Normal § Varsayılan zamanlama.
T4 – Agresif § Hızlı ve güvenilir ağlar için önerilir.
T5 – Çılgın § Çok hızlı; isabet kaybı olabilir.
Host zaman aşımı § Bir hedefte 5 dakikadan fazla oyalanmaz.
Minimum hız § Saniyede en az 300 paket gönderir.
Maksimum hız § Saniyede en fazla 50 paket; ağı yormamak için.
Tekrar deneme § Yanıt gelmeyen portları en fazla 2 kez yeniden dener.
Prob gecikmesi § Her prob arasında 1 saniye bekler (hız sınırlı sistemler için).
Paralel host grubu § Aynı anda en az 64 hostu birlikte tarar.
Paralel prob § Aynı anda en az 20 prob gönderir.
Maks. RTT zaman aşımı § Bir prob yanıtı için en fazla 300 ms bekler.
Başlangıç RTT § İlk tahmini yanıt süresini belirler.
# Güvenlik Duvarı / IDS Testi § Kendi güvenlik duvarı ve IDS kurallarını sınamak için
Paket parçalama § TCP başlığını 8 baytlık parçalara böler; parçaları birleştirmeyen filtreleri test eder.
Özel MTU § Parça boyutunu belirler (8'in katı olmalı).
Sahte kaynaklar (decoy) § Taramayı 5 rastgele sahte IP arasına karıştırır; IDS kayıtlarını test eder.
Kaynak IP belirle § Paketlerde farklı kaynak IP kullanır; yanıtlar o IP'ye gider.
Ağ arayüzü seç § Taramayı belirtilen arayüzden (wlan0, rmnet0…) yapar.
Kaynak port § Paketleri 53 (DNS) kaynak portundan gönderir; gevşek kuralları ortaya çıkarır.
Rastgele veri ekle § Paketlere 25 bayt rastgele veri ekler; imza tabanlı tespiti sınar.
IP TTL § Giden paketlerin TTL değerini ayarlar.
MAC sahteleme § Rastgele MAC adresi kullanır (sadece yerel ağda anlamlı).
Hatalı checksum § Bozuk sağlama toplamlı paketler; yanıt gelirse aradaki cihaz paketleri doğrulamıyordur.
Proxy üzerinden § Bağlantıları SOCKS4/HTTP proxy üzerinden yapar (sadece connect taraması).
Hedef sırasını karıştır § Hostları sırayla değil rastgele sırayla tarar.
# Çıktı & Raporlama § Sonuçları kaydet, filtrele, ayrıntılandır
Normal çıktı (.txt) § Ekrandaki sonucu metin dosyasına kaydeder.
XML çıktı § Diğer araçlara aktarmak için XML olarak kaydeder.
Grep'lenebilir çıktı § Her host tek satır; grep/awk ile işlemesi kolay.
Tüm formatlar § scan.nmap, scan.xml ve scan.gnmap dosyalarını birlikte oluşturur.
Ayrıntılı (-v) § Bulunan açık portları tarama sürerken gösterir.
Çok ayrıntılı (-vv) § Daha da fazla ilerleme bilgisi.
Hata ayıklama § Teknik hata ayıklama çıktısı (-dd daha fazlası).
Port durumu nedeni § Bir portun neden açık/kapalı sayıldığını (syn-ack, reset…) yazar.
Sadece açık portlar § Kapalı ve filtrelenmiş portları çıktıda göstermez.
Paket izleme § Gönderilen ve alınan her paketi gösterir.
Arayüz ve rota listesi § Nmap'in gördüğü ağ arayüzlerini ve yönlendirme tablosunu listeler.
Dosyaya ekle § Dosyanın üzerine yazmak yerine sonuna ekler.
Taramaya devam et § Yarıda kalan taramayı -oN/-oG çıktısından kaldığı yerden sürdürür.
İlerleme raporu § Her 10 saniyede bir ilerleme ve kalan süre tahmini.
Web stilli XML § XML'e nmap.org stil sayfasını bağlar; tarayıcıda okunaklı açılır.
Açık portları süz § Grep'lenebilir çıktıdan açık portu olan satırları ayıklar.
# Genel & Yardım § Sürüm, yardım ve yetki ayarları
Nmap sürümü § Yüklü nmap sürümünü ve derleme bilgilerini gösterir.
Yardım § Tüm seçeneklerin kısa özetini gösterir.
Yetkisiz mod § Ham soket kullanmaz; root'suz Termux için güvenli varsayılan.
Yetkili mod § Kullanıcının ham soket yetkisi olduğunu varsayar.
Ethernet katmanından gönder § Paketleri ham ethernet çerçevesi olarak gönderir.
IP katmanından gönder § Paketleri ham IP soketleriyle gönderir.
Veri klasörü § nmap-services, scriptler vb. için özel klasör kullanır.
# Hazır Senaryolar § Tek dokunuşla sık kullanılan denetimler
⚡ Hızlı kontrol § En yaygın 100 portu hızlıca tarar.
📡 Wi-Fi'daki cihazlar § Ağındaki ayakta olan tüm cihazları listeler.
🛜 Modem denetimi § Modem/router üzerinde açık yönetim servislerini kontrol eder.
🌐 Web sunucu denetimi § Web portları, sunucu sürümü, başlıklar ve sertifika tek seferde.
🔒 TLS denetimi § Sertifika ve şifre takımlarını notlarıyla gösterir.
🔑 SSH denetimi § SSH algoritmaları ve host anahtarları.
🧭 Tam TCP + versiyon § 65535 portun tamamı ve servis sürümleri. Uzun sürer.
🛡️ Zafiyet taraması § Bilinen açıkların kontrolü. Sadece kendi sunucunda!
📱 Root'suz en iyi tarama § Termux'ta root olmadan alınabilecek en kapsamlı sonuç.
📝 Raporlu tarama § Sadece açık portları sürümleriyle report.txt dosyasına kaydeder.
💀 Agresif tam analiz § OS, versiyon, script ve traceroute bir arada.
# Termux Kurulum § Telefonda nmap'i çalıştırmak için gerekenler
Paketleri güncelle § Termux paket listesini ve kurulu paketleri günceller. İlk iş bu.
Nmap kur § Nmap'i ve NSE scriptlerini Termux'a kurar.
Kurulumu doğrula § Nmap doğru kurulduysa sürüm bilgisini yazar.
Dış komut iznini aç § Bu uygulamanın Termux'a komut gönderebilmesi için gerekli. Termux'a elle yapıştır.
Depolama izni § Raporları telefon hafızasına (~/storage) kaydedebilmek için.
Raporu İndirilenler'e kopyala § Termux'taki rapor dosyasını telefonun İndirilenler klasörüne kopyalar.
tsu kur (root'lu cihaz) § Root'lu cihazlarda sudo komutunu sağlar; Ayarlar'daki Root modu bunu kullanır.
Script sayısı § Yüklü NSE script sayısını gösterir.
`
});
