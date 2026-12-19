# Hocaly

Telefondan kullanılan ders takip uygulaması: öğrenci kaydı, takvim, ders konusu ve yorumu, erteleme/iptal, alacaklar, ödeme geçmişi ve aylık grafikler.

Tek dosya (`index.html`), GitHub Pages ile yayınlanır. Kayıtlar Supabase veritabanında (`ders_state` tablosu) tutulur. Her kullanıcı yalnızca kendi satırını okuyup yazabilir (satır düzeyinde güvenlik kuralı).

## Kullanım
1. Uygulamayı aç, e-posta ve şifreyle "Hesap oluştur"a bas, sonra giriş yap.
2. Giriş sonrası kayıtlar otomatik veritabanına yazılır. Telefonda ve bilgisayarda aynı hesapla aynı veriyi görürsün.

`apps-script/` klasörü, kayıtları Google Tablosu'nda tutan eski yöntemin kodudur. Artık kullanılmıyor.


## Arka uç (Firebase)

Giriş ve veri Firebase'de (proje `fentek10-z0cf78`): Authentication (e-posta/şifre) ve Firestore `ders_state/{uid}` belgesi. Kurallar `firestore.rules` dosyasında. Supabase kodu yedek olarak duruyor, `index.html` içindeki `FB` ayarı doluyken Firebase kullanılır.

Yedek: uygulamada menüden **Yedek al** ve **Yedekten yükle**.
