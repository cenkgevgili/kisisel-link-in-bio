<div align="center">

# 🔗 Link-in-Bio

**Sosyal medya profilleri için mobil uyumlu, modern ve şık bir kişisel link sayfası.**

<br>

<img src="screenshots/desktop.png" alt="Masaüstü Görünümü" width="720">

<br>

</div>

---

## 📱 Önizleme

<div align="center">
<table>
<tr>
<td align="center"><strong>🖥️ Masaüstü</strong></td>
<td align="center"><strong>📱 Mobil</strong></td>
</tr>
<tr>
<td><img src="screenshots/desktop.png" alt="Masaüstü" width="500"></td>
<td><img src="screenshots/mobile.png" alt="Mobil" width="220"></td>
</tr>
</table>
</div>

---

## ✨ Özellikler

| Özellik                      | Açıklama                                                       |
| ---------------------------- | -------------------------------------------------------------- |
| 🎨 **Animated Gradient**     | Sürekli hareket eden, canlı renkli arka plan                   |
| 🔮 **Glassmorphism Kart**    | Bulanık cam efektli modern kart tasarımı                       |
| 🌐 **Yüzen Işık Küreleri**   | Fare/dokunmatik hareketlerine tepki veren parallax küreler     |
| 👤 **Profil Alanı**          | Yuvarlak fotoğraf, animasyonlu gradient çerçeve                |
| 🔘 **5 Sosyal Medya Butonu** | YouTube, Instagram, TikTok, X (Twitter), Web Sitesi            |
| 💫 **Mikro Animasyonlar**    | Hover efektleri, ripple tıklama, staggered giriş animasyonları |
| 📱 **Tam Mobil Uyum**        | Tüm ekran boyutlarına responsive tasarım                       |
| ♿ **Erişilebilirlik**       | `prefers-reduced-motion` desteği, klavye navigasyonu           |

---

## 🛠️ Teknolojiler

- **HTML5** — Semantik yapı
- **CSS3** — Animasyonlar, glassmorphism, CSS variables
- **Vanilla JS** — Parallax efekt, ripple animasyonu
- **Google Fonts** — [Outfit](https://fonts.google.com/specimen/Outfit) & [Playfair Display](https://fonts.google.com/specimen/Playfair+Display)

> ⚡ Sıfır bağımlılık — Framework gerektirmez, herhangi bir statik sunucuda çalışır.

---

## 🚀 Kurulum & Kullanım

### 1. Klonlayın

```bash
git clone https://github.com/cenkgevgili/kisisel-link-in-bio.git
cd kisisel-link-in-bio
```

### 2. Tarayıcıda açın

`index.html` dosyasını çift tıklayarak doğrudan tarayıcınızda açabilirsiniz.

Veya bir yerel sunucu ile:

```bash
# Python ile
python3 -m http.server 8080

# Node.js ile
npx serve .
```

### 3. Kişiselleştirin

| Dosya         | Ne yapılır?                                           |
| ------------- | ----------------------------------------------------- |
| `index.html`  | İsim, biyografi ve sosyal medya linklerini düzenleyin |
| `profile.png` | Kendi profil fotoğrafınızla değiştirin                |
| `style.css`   | Renkleri `:root` değişkenlerinden özelleştirin        |

---

## 🎨 Renk Özelleştirme

`style.css` dosyasındaki `:root` bloğundan tüm renkleri kolayca değiştirebilirsiniz:

```css
:root {
  --clr-accent-1: #e040fb; /* Magenta */
  --clr-accent-2: #7c4dff; /* Mor */
  --clr-accent-3: #00e5ff; /* Cyan */
  --clr-accent-4: #ff6d00; /* Turuncu */
}
```

---

## 📂 Dosya Yapısı

```
kisisel-link-in-bio/
├── index.html          # Ana sayfa
├── style.css           # Stiller & animasyonlar
├── script.js           # Etkileşim efektleri
├── profile.png         # Profil fotoğrafı
├── screenshots/        # Proje görselleri
│   ├── desktop.png
│   └── mobile.png
└── README.md
```

---

## 📄 Lisans

Bu proje açık kaynaklıdır. Kişisel kullanım için serbestçe düzenleyebilirsiniz.

---

<div align="center">

Sevgiyle yapıldı ❤️

</div>
