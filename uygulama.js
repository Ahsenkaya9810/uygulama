/* BURÇ PUSULASI — çalışma mantığı. Yazılar veri.js'te. */
(function () {
  const $ = (s) => document.querySelector(s), A = AYARLAR, G = GUNLUK;
  $("#uygAd").textContent = A.uygulamaAdi;
  $("#gSembol").textContent = G.sembol; $("#gBurc").textContent = G.burc; $("#gAralik").textContent = G.tarihAraligi;
  $("#gBaslik").textContent = G.baslik; $("#gYorum").textContent = G.yorum;
  const yildiz = (n) => "★".repeat(n) + "☆".repeat(5 - n);
  $("#gPuan").innerHTML = `<span>Aşk ${yildiz(G.ask)}</span><span>Para ${yildiz(G.para)}</span><span>Sağlık ${yildiz(G.saglik)}</span>`;

  let kayit = null;
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").then(() => navigator.serviceWorker.ready).then((r) => { kayit = r; durum(); });

  const kurulu = () => matchMedia("(display-mode: standalone)").matches || matchMedia("(display-mode: fullscreen)").matches;
  function durum() {
    const izin = "Notification" in window ? Notification.permission : "yok";
    $("#d1").innerHTML = kurulu() ? '<span class="ok">✓ Uygulama olarak açıldı</span>'
      : '<span class="yok">✗ Tarayıcıda açık — Chrome ⋮ menüsü › "Uygulamayı yükle" / "Ana ekrana ekle", sonra ana ekrandaki ikondan açın</span>';
    $("#d2").innerHTML = izin === "granted" ? '<span class="ok">✓ Bildirim izni var</span>' : '<span class="yok">✗ Bildirim izni yok — aşağıdan verin</span>';
  }
  const sel = $("#sure");
  A.sureler.forEach((s) => { const o = document.createElement("option"); o.value = s; o.textContent = s + " saniye sonra"; if (s === A.varsayilanSure) o.selected = true; sel.appendChild(o); });

  $("#ayarAc").onclick = () => { $("#panel").hidden = false; durum(); };
  $("#panelKapat").onclick = () => ($("#panel").hidden = true);
  $("#izinVer").onclick = async () => { await Notification.requestPermission(); durum(); };

  async function bildir() {
    const r = kayit || (await navigator.serviceWorker.ready);
    await r.showNotification(A.bildirimBaslik, {
      body: A.bildirimMesaj, icon: "ikon-192.png", badge: "ikon-bildirim.png",
      tag: "gunluk-yorum", renotify: true, vibrate: [200, 100, 200], silent: false,
    });
  }
  let bekleyen = null;
  $("#gonder").onclick = () => {
    if (Notification.permission !== "granted") { $("#bilgi").textContent = "Önce bildirim iznini verin."; return; }
    clearTimeout(bekleyen);
    const s = +sel.value;
    bekleyen = setTimeout(bildir, s * 1000);
    $("#bilgi").textContent = `Bildirim ${s} saniye sonra gelecek. Şimdi telefonu kilitleyin.`;
    $("#panel").hidden = true;
  };
  $("#hemen").onclick = () => { if (Notification.permission === "granted") bildir(); else $("#bilgi").textContent = "Önce bildirim iznini verin."; };
})();
