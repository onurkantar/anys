# Gereksinimler

## Veri Yönetimi Gereksinimleri
* **FR1:** Sistem, belirli bir klasör yapısı ve format içinde manuel olarak yüklenen kanun metinlerini işleyebilmelidir.
* **FR2:** Her bir kanun metni versiyonu, bir `git commit`'i gibi kendine özgü bir kimliğe (versionId) sahip olacaktır.
* **FR3:** Versiyonlar arasındaki farklar, bu "commit" benzeri yapı üzerinden sistem tarafından hesaplanacaktır.

## Kullanıcı Arayüzü (UI) Gereksinimleri
* **NFR1:** Fark (diff) ekranının tasarımı, teknik olmayan kullanıcıların bile değişiklikleri kolayca anlayabilmesi için olağanüstü derecede net ve okunabilir olmalıdır.
* **NFR2:** Proje, tüm cihazlarda (mobil, tablet, masaüstü) sorunsuz bir kullanıcı deneyimi sunacak şekilde "mobil-öncelikli" ve "duyarlı" (responsive) bir tasarıma sahip olmalıdır.
