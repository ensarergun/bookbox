# 📚 BookBox - Kitap İnceleme Platformu

BookBox, kullanıcıların okudukları kitapları arayıp bulabildiği, üzerine puanlama ve yorum yapabildiği, profil bilgilerini güncelleyebildiği modern bir **Full-Stack** web uygulamasıdır.

Bu proje, bir bilgisayar programcılığı öğrencisi olarak modern web teknolojilerini (MERN Stack) öğrenme ve uygulama sürecimin bir parçasıdır.

## 🚀 Canlı Önizleme

Uygulamayı buradan inceleyebilirsiniz: **[BookBox'a Git](https://bookbox-six.vercel.app/)**

## 🛠️ Kullanılan Teknolojiler

### Frontend (Arayüz)

- **React.js** (Vite ile oluşturuldu)
- **Axios** (API istekleri için)
- **React Router DOM** (Sayfa yönlendirmeleri)
- **CSS3** (Özel modern cam (glassmorphism) tasarımı)

### Backend (Sunucu)

- **Node.js** & **Express.js**
- **MongoDB & Mongoose** (Veritabanı yönetimi)
- **JSON Web Token (JWT)** (Kullanıcı doğrulama)
- **dotenv** (Güvenli ortam değişkenleri)

### Veri Kaynağı & Entegrasyonlar

- **OpenLibrary API:** Kitap isimlerini ve kapak fotoğraflarını otomatik çekmek için kullanılmıştır.

## ✨ Öne Çıkan Özellikler

- 🔍 **Otomatik Tamamlama:** Kitap adını yazarken OpenLibrary üzerinden anlık arama ve sonuç getirme.
- ⭐ **Puanlama Sistemi:** İnteraktif yıldız puanlama sistemi.
- 👤 **Profil Yönetimi:** Kullanıcı adı, e-posta güncelleme ve profil fotoğrafı yükleme (Base64).
- 📱 **Duyarlı Tasarım:** Mobil ve masaüstü cihazlarla tam uyumlu arayüz.
- 🔐 **Güvenli Veri Saklama:** Şifreler ve API anahtarları `.env` dosyaları ile korunmaktadır.

## 📦 Kurulum (Geliştiriciler İçin)

Projeyi yerel bilgisayarınızda çalıştırıp kodları incelemek isterseniz:

1. Depoyu klonlayın:

   ```bash
   git clone [https://github.com/ensarergun/bookbox.git](https://github.com/ensarergun/bookbox.git)

   ```

2. Backend'i kurun:
   cd backend
   npm install

# .env dosyasını oluşturun ve MONGO_URI, PORT bilgilerini girin

npm start

3. Frontend'i kurun:
   cd ../frontend
   npm install

# .env dosyasını oluşturun ve VITE_API_URL bilgisini girin

npm run dev

👨‍💻 Geliştirici
Ensar Ergün | Computer Programming Student

Bu proje eğitim amaçlı geliştirilmiştir.
