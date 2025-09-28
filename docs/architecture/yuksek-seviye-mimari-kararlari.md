# Yüksek Seviye Mimari Kararları

**Platform:** Vercel üzerinde Sunucusuz Mimari. Bu platform, projenin başlangıç maliyetlerini düşük tutarken, trafik arttığında otomatik olarak ölçeklenmesini sağlar. Yüksek performans ve güvenlik için modern web standartlarını temel alır.

**Kod Yapısı:** pnpm workspaces ile yönetilen Monorepo. Bu yapı, frontend ve backend kodlarının aynı proje içinde yönetilmesini sağlayarak kod paylaşımını (özellikle paylaşılan tipler ve fonksiyonlar için) kolaylaştırır ve geliştirme süreçlerini birleştirir.

**Veri Yönetimi Stratejisi:** Hibrit Yaklaşım. Veriler, kullanıcı tarafından data/laws/ dizinine manuel olarak yüklenecektir. Bir "içeri aktarma" script'i bu dosyaları okuyarak, sorgulama ve ilişkilendirme için Supabase (PostgreSQL) veritabanına yapısal olarak kaydedecektir.

**Önbellekleme (Caching) Stratejisi:** Statik Ön-Oluşturma (Static Pre-Rendering). Tüm olası versiyon karşılaştırmaları ("diff"ler), yeni bir versiyon eklendiğinde "build-time"da (inşa zamanında) önceden hesaplanacaktır. Bu hesaplamaların sonuçları, statik .json dosyaları olarak bir bulut depolama alanında saklanacak ve kullanıcılara bir CDN (Content Delivery Network) aracılığıyla anında sunulacaktır. Bu, en yüksek hızı ve ölçeklenebilirliği garanti eder.
