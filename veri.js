/* =====================================================================
   BURÇ PUSULASI — Bildirim yazıları ve ayarlar BURADAN değişir.
   Uygulama adı kurgusaldır. (Uygulama adı manifest.json'da da yazar: ikisi aynı olmalı.)
   ===================================================================== */
const AYARLAR = {
  uygulamaAdi: "Burç Pusulası",
  bildirimBaslik: "Günlük Burç Yorumun ♏",
  bildirimMesaj: "Akrepler için harika bir gün olacak. Hayatınızda köklü bir değişiklik yapmaya hazır mısınız?",
  // Kontrol panelindeki süre seçenekleri (saniye). "Gönder"e bastıktan sonra telefonu kilitleyin.
  sureler: [5, 10, 20, 30, 60],
  varsayilanSure: 10,
};

/* Bildirime dokunulunca açılan uygulama ekranındaki yazılar */
const GUNLUK = {
  burc: "Akrep", sembol: "♏", tarihAraligi: "23 Ekim – 21 Kasım",
  baslik: "Bugün senin günün",
  yorum: "Akrepler için harika bir gün olacak. Hayatınızda köklü bir değişiklik yapmaya hazır mısınız? Uzun süredir ertelediğin bir karar için yıldızlar senden yana. Cesur ol, ama acele etme.",
  ask: 4, para: 3, saglik: 5,   // 5 üzerinden
};
