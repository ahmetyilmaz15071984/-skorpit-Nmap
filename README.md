# iskorpit Nmap tools

Android için Nmap komut uygulaması: 162 komut ayrı ayrı kartlarda, uygulama içi terminal, komut oluşturucu ve Termux köprüsü. Arka plan: `app/src/main/assets/bg.jpg`.

**Diller:** Türkçe, English, Deutsch, Français, Polski, Italiano. Uygulama telefonun dilini otomatik seçer; üstteki 🌐 butonundan ya da terminalde `lang de` ile değiştirilir. Çeviriler `app/src/main/assets/lang/` klasöründe, her dil tek dosya.

## APK'yı indir

Her yüklemede **Actions → APK Derle** otomatik çalışır (~3-5 dk) ve APK'yı **Releases** bölümüne koyar:
repo ana sayfası → Releases → `iskorpit-nmap-tools-release.apk` → indir → kur
(Android "bilinmeyen kaynaklar" izni isteyebilir).

Bilgisayarda: klasörü Android Studio ile aç → *Build → Build APK(s)*, ya da `./gradlew assembleRelease`.

## Termux bağlantısı

"Çalıştır" butonu komutu Termux'ta yeni bir oturumda açar. Gerekenler:

```
pkg update && pkg upgrade -y
pkg install nmap -y
mkdir -p ~/.termux && echo "allow-external-apps=true" >> ~/.termux/termux.properties && termux-reload-settings
```

Sonra uygulamada **Kurulum → İzin ver**. Android 10+ için Termux'a "Diğer uygulamaların üzerinde göster" izni de ver.
Termux'u F-Droid veya GitHub'dan kur (Play Store sürümü eski).

Root'suz telefonda `-sT` (connect) taramaları çalışır; `-sS`, `-sU`, `-O` gibi ROOT etiketli komutlar root ister.

## Not

- Uygulama internet izni istemez; sadece Termux'a komut gönderir.
- `app/iskorpit.jks` imza anahtarıdır; sabit kaldığı için yeni sürümler eskisinin üzerine kurulur.
  Repo herkese açıksa anahtarı başkası da görebilir — kişisel kullanım için sorun değil.
- Yalnızca sahibi olduğun veya izin aldığın sistemleri tara.
