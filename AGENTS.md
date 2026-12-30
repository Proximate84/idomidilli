# Web geliştirme kuralları

## CENTRAL-PERF-01 | Web yayın standardı

Kullanıcının hatırlatmasını beklemeden bu kontrolü ilk yayında ve sonraki her sürümde uygula. Bu kural kendiliğinden yayın, birleştirme veya erişim izni vermez.

### Yayın öncesi ve sonrası

- Önce üretime hazır derlemede ana sayfayı, değişen sayfa tiplerini ve varsa 3D ürün detayını mobil ve masaüstünde ölç. Herkese açık test adresinde PageSpeed Insights, özel ortamda yerel Lighthouse kullan. Özel adres, oturum, test verisi veya anahtarı dış servise gönderme.
- Yetkili yayından sonra canlı sürümü doğrula. Aynı sayfaları ve cihaz profillerini tekrar ölç. Herkese açık sayfalarda PageSpeed Insights kullan. Korumalı sayfalarda sadece yetkili yerel ölçüm yap.
- Sürüm kaydında tarih, sürüm/commit, sayfa, ortam, cihaz, araç, performans, erişilebilirlik, en iyi uygulamalar, SEO, FCP, LCP, TBT, CLS ve Speed Index için önce/sonra özetini tut. Önceki canlı sürümle de karşılaştır. CrUX ve INP saha verisini laboratuvar ölçümünden ayır. Gizli verileri ve ham raporları Git'e koyma.
- Hedefler her iki cihazda performans ≥95/100, LCP ≤2,5 sn, CLS ≤0,10. Sapmaları aynı koşullarda üç tekrarla ve medyanla doğrula. Kalıcı gerilemeyi ilgili projede izle, düzeltip yeniden ölç. Yapılmayan testi veya henüz gerçekleşmeyen yayın sonrası adımı gerekçesiyle açık bırak, başarılı sayma.

### 3D olan sayfalar

- İlk görünümde sabit oranlı, hafif bir 2D görsel ve erişilebilir **3D İncele** düğmesi kullan. Diğer dillerde aynı işlevi yerelleştir. 3D bulunmayan sayfaya düğme veya bağımlılık ekleme.
- Kullanıcı bu düğmeyi tıklama, dokunma veya klavye ile etkinleştirene kadar model ve görüntüleyici için **0 istek ve 0 bayt (0 KB)** zorunlu. Gömülü geometri, 3D motoru, çözücü, doku, worker, iframe, WebGL başlatma, ön yükleme, ön getirme ve servis çalışanı önbelleğine önceden ekleme yok. Görünürlük, kaydırma, odak, üzerine gelme, bekleme, bağlantı parametresi veya otomatik tıklama yüklemeyi başlatamaz. Salt `loading="lazy"` yeterli değildir. `preload`, `prefetch` ve `modulepreload` ile bu kuralı aşma.
- Yalnız etkinleştirilen modelin görüntüleyicisini ve verisini dinamik yükle. Tek etkin sahne kullan, yinelenen istekleri önle. Studio ve düzenleme araçlarını ziyaretçi paketinden ayır. Görünmezken çizimi durdur, kapatıldığında kaynakları serbest bırak. Hata veya destek eksikliğinde 2D içeriği koru, yeniden denemeyi kullanıcı başlatsın.
- Aktarım hedefleri basit parçada <500 KB, orta ekipmanda <2 MB, karmaşık makinede tercihen <5 MB. Detay seviyesini cihaza uyarla. Etkileşimde mobil ≥30 FPS, masaüstü 60 FPS hedefle.
- Yayından önce soğuk önbellekle ağ kaydı al. Açılış, bekleme, kaydırma, odak ve üzerine gelmede 3D isteği olmadığını, düğmeyle sadece seçili modelin açıldığını, kapatıp açmayı ve hata durumunu test et. İlk etkileşim süresi, aktarım, FPS, bellek ve mümkünse fiziksel cihazdaki ısınmayı ayrıca ölç. PageSpeed puanını veya simülasyonu gerçek GPU testi gibi raporlama.
