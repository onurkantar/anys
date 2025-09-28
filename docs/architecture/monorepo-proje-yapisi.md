# Monorepo Proje Yapısı

```
/anayasa-izleyici/
|-- /apps/
|   |-- /web/                   # Next.js Frontend ve API uygulaması
|       |-- /src/
|           |-- /pages/
|               |-- /index.tsx  # Ana Sayfa (Versiyon Seçim Ekranı)
|               |-- /diff.tsx   # Farkların Gösterildiği Ekran
|           |-- /components/  # React bileşenleri (UI)
|-- /packages/
|   |-- /shared/                # Frontend ve Backend arasında paylaşılan kodlar
|       |-- /src/
|           |-- /types/         # Paylaşılan TypeScript tipleri (legal.ts)
|   |-- /ui/                    # Paylaşılan UI bileşenleri (shadcn/ui)
|-- /data/
|   |-- /laws/                  # Kanun metinlerinin yükleneceği dizin
|       |-- /anayasa/
|           |-- 2010-09-12.md   # Örnek versiyon dosyası
|           |-- 1982-11-07.md   # Örnek versiyon dosyası
|-- /scripts/
|   |-- /importer.ts            # Dosyaları okuyup DB'ye yazan script
|   |-- /pre-renderer.ts        # Diff'leri hesaplayıp JSON oluşturan script
|-- package.json                # Proje ana yapılandırma dosyası
```
