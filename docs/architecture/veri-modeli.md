# Veri Modeli (TypeScript)

Bu tipler, packages/shared/src/types klasöründe yer alacak ve hem frontend hem de backend tarafından tutarlı bir veri yapısı için kullanılacaktır.

```typescript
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
```
