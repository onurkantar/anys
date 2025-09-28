# API Mimarisi ve Statik Veri Yapısı

## Dinamik API (Build Süreci İçin)

**POST /api/trigger-build:** Sadece yetkili bir istek ile tetiklenebilecek bu uç nokta, data dizinindeki değişiklikleri algılayıp yeni diff dosyalarını oluşturan "pre-rendering" script'ini çalıştırır.

## Statik Veri Erişimi (Kullanıcı İçin)

Frontend uygulaması, dinamik bir API çağırmak yerine, doğrudan https://[CDN_ADRESI]/diffs/diff_anayasa_v1-vs-v2.json gibi önceden oluşturulmuş statik JSON dosyalarına istek atacaktır. Bu, anlık veri sunumu sağlar.
