Full-Stack Mimari Belgesi: Anayasa Değişim İzleyici
1. Yüksek Seviye Mimari Kararları
Platform: Vercel üzerinde Sunucusuz Mimari. Bu platform, projenin başlangıç maliyetlerini düşük tutarken, trafik arttığında otomatik olarak ölçeklenmesini sağlar. Yüksek performans ve güvenlik için modern web standartlarını temel alır.

Kod Yapısı: pnpm workspaces ile yönetilen Monorepo. Bu yapı, frontend ve backend kodlarının aynı proje içinde yönetilmesini sağlayarak kod paylaşımını (özellikle paylaşılan tipler ve fonksiyonlar için) kolaylaştırır ve geliştirme süreçlerini birleştirir.

Veri Yönetimi Stratejisi: Hibrit Yaklaşım. Veriler, kullanıcı tarafından data/laws/ dizinine manuel olarak yüklenecektir. Bir "içeri aktarma" script'i bu dosyaları okuyarak, sorgulama ve ilişkilendirme için Supabase (PostgreSQL) veritabanına yapısal olarak kaydedecektir.

Önbellekleme (Caching) Stratejisi: Statik Ön-Oluşturma (Static Pre-Rendering). Tüm olası versiyon karşılaştırmaları ("diff"ler), yeni bir versiyon eklendiğinde "build-time"da (inşa zamanında) önceden hesaplanacaktır. Bu hesaplamaların sonuçları, statik .json dosyaları olarak bir bulut depolama alanında saklanacak ve kullanıcılara bir CDN (Content Delivery Network) aracılığıyla anında sunulacaktır. Bu, en yüksek hızı ve ölçeklenebilirliği garanti eder.

2. Teknoloji Yığını (Tech Stack)
Kategori

Teknoloji / Kütüphane

Gerekçe

Frontend Framework

Next.js (React)

Vercel ile mükemmel uyum, yüksek performans ve SEO avantajları sunar.

UI Kütüphanesi

Tailwind CSS + shadcn/ui

Modern, minimalist ve okunabilirlik odaklı tasarım hedefine tam olarak uyar.

Backend

Next.js API Routes

"Build" süreci ve veri aktarma script'leri gibi arka plan işlemleri için kullanılır.

Dil

TypeScript

Uçtan uca tip güvenliği sağlar, kod kalitesini artırır ve hataları erken yakalar.

Veritabanı

Supabase (PostgreSQL)

Verilerin yapısal olarak saklanması ve "build" sürecinde sorgulanması için kullanılır.

Test

Jest + RTL & Playwright

Kapsamlı birim, entegrasyon ve uçtan uca (E2E) testler için endüstri standardı.

Monorepo Yönetimi

pnpm workspaces

Performanslı ve verimli paket yönetimi sağlar.

3. Veri Modeli (TypeScript)
Bu tipler, packages/shared/src/types klasöründe yer alacak ve hem frontend hem de backend tarafından tutarlı bir veri yapısı için kullanılacaktır.

// packages/shared/src/types/legal.ts
export interface LegalDocument {
  id: string; // Örn: 'anayasa', 'medeni-kanun'
  title: string; // Örn: 'Türkiye Cumhuriyeti Anayasası'
  versions: DocumentVersion[];
}

export interface DocumentVersion {
  versionId: string; // Benzersiz kimlik (örn: bir git commit hash'i gibi)
  date: string; // ISO 8601 formatında tarih (örn: '2010-09-12')
  description: string; // Örn: '2010 Referandumu Sonrası Metin'
  content: string; // Kanunun tam metni
}

4. API Mimarisi ve Statik Veri Yapısı
Dinamik API (Build Süreci İçin):

POST /api/trigger-build: Sadece yetkili bir istek ile tetiklenebilecek bu uç nokta, data dizinindeki değişiklikleri algılayıp yeni diff dosyalarını oluşturan "pre-rendering" script'ini çalıştırır.

Statik Veri Erişimi (Kullanıcı İçin):

Frontend uygulaması, dinamik bir API çağırmak yerine, doğrudan https://[CDN_ADRESI]/diffs/diff_anayasa_v1-vs-v2.json gibi önceden oluşturulmuş statik JSON dosyalarına istek atacaktır. Bu, anlık veri sunumu sağlar.

5. Monorepo Proje Yapısı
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

6. Paket Yönetimi Kuralları
pnpm workspaces kullanılarak tüm paket yönetimi işlemleri gerçekleştirilmelidir. Bu, projenin tutarlı bir geliştirme ortamı sağlar ve paket bağımlılıklarının yönetimini kolaylaştırır.