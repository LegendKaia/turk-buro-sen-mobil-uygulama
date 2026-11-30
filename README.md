# Türk Büro-Sen Mobil Uygulama

Mobil Programlama dersi için React Native ve JavaScript ile hazırlanmış arayüz demosu.

- **Giriş:** E-posta ve şifre alanları.
- **Kayıt:** Ad soyad, e-posta, şifre ve şifre tekrarı.
- **Form kontrolü:** E-posta biçimi, şifre uzunluğu ve şifre eşleşmesi.
- **Üçüncü parti bileşen:** React Native Paper giriş alanları, düğmeler ve şifreyi gösterme/gizleme simgesi.

Demo gerçek hesap oluşturmaz ve form bilgilerini kaydetmez.

## Android'de çalıştırma

Node.js 22.11 veya üzeri, JDK 17 ve Android Studio gerekir. Android Studio Device Manager üzerinden bir emülatör açın. Proje klasöründe PowerShell ile:

```powershell
npm.cmd ci
npm.cmd run android
```

Android SDK Manager üzerinden **Android SDK Platform 37** ve **Build-Tools 37.0.0** kurulu olmalıdır. İlk derleme Gradle bağımlılıklarını indirebilir.
