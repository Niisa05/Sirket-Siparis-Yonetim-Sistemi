// 1. Ürün Listesi (Objeler arası virgüllere ve noktalara dikkat!)
let urunler = [
    { id: 1, ad: "Laptop", fiyat: 25000, aktif: true },
    { id: 2, ad: "Telefon", fiyat: 15000, aktif: true },
    { id: 3, ad: "Kulaklık", fiyat: 5000, aktif: true },
    { id: 4, ad: "Klavye", fiyat: 1000, aktif: true }
];

let siparisler = [];

// 2. Ürünleri Listeleme Fonksiyonu
function urunleriListele() {
    console.log("--- ÜRÜN LİSTESİ ---");
    let mesaj = "MEVCUT ÜRÜNLER:\n\n";

    for (let i = 0; i < urunler.length; i++) {
        let urunBilgi = urunler[i].id + " - " + urunler[i].ad + " - " + urunler[i].fiyat + " TL";
        console.log(urunBilgi);
        mesaj += urunBilgi + "\n";
    }
    alert(mesaj); // Ekranda liste görmeni sağlar
}

// 3. Sipariş Ekleme Fonksiyonu
function siparisEkle() {
    let urunID = Number(prompt("Eklemek istediğiniz ürünün ID numarasını girin:"));
    let bulundu = false;

    for (let i = 0; i < urunler.length; i++) {
        if (urunler[i].id === urunID && urunler[i].aktif) {
            siparisler.push(urunler[i]);
            alert(urunler[i].ad + " sepete eklendi!");
            bulundu = true;
            break;
        }
    }

    if (!bulundu) {
        alert("Ürün bulunamadı veya aktif değil.");
    }
}

// 4. Siparişleri Gösterme Fonksiyonu
function siparisleriGoster() {
    if (siparisler.length === 0) {
        alert("Sepetiniz şu an boş.");
        return;
    }

    let sepetMesaj = "SEPETİNİZDEKİ ÜRÜNLER:\n\n";
    for (let siparis of siparisler) {
        sepetMesaj += "- " + siparis.ad + " (" + siparis.fiyat + " TL)\n";
    }
    alert(sepetMesaj);
}
function toplamHesapla() {
    if (siparisler.length === 0) {
        alert("Sepetiniz boş olduğu için toplam tutar 0 TL'dir.");
        return;
    }

    let toplam = 0;
    for (let i = 0; i < siparisler.length; i++) {
        toplam += siparisler[i].fiyat;
    }
    
    alert("Toplam Sipariş Tutarı: " + toplam + " TL");
}
function pahaliUrunleriGoster() {
    // 1. Bir fiyat sınırı belirliyoruz (Örneğin 10.000 TL)
    const limit = 10000;
    
    // 2. filter metodu ile fiyatı limitin üstünde olanları yeni bir listeye alıyoruz
    let pahaliOlanlar = urunler.filter(urun => urun.fiyat > limit);

    // 3. Kullanıcıya göstereceğimiz mesajı hazırlıyoruz
    if (pahaliOlanlar.length === 0) {
        alert(limit + " TL üzerinde herhangi bir ürün bulunamadı.");
    } else {
        let mesaj = limit + " TL Üzerindeki Lüks Ürünler:\n\n";
        
        for (let i = 0; i < pahaliOlanlar.length; i++) {
            mesaj += "🔥 " + pahaliOlanlar[i].ad + " - " + pahaliOlanlar[i].fiyat + " TL\n";
        }
        
        alert(mesaj);
    }
}
function menu() {
    // Kullanıcıdan bir işlem seçmesini istiyoruz
    let secim = prompt(
        "--- SİPARİŞ YÖNETİM MENÜSÜ ---\n" +
        "1- Tüm Ürünleri Listele\n" +
        "2- Yeni Sipariş Ekle\n" +
        "3- Sepeti Görüntüle\n" +
        "4- Toplam Tutarı Hesapla\n" +
        "5- Pahalı Ürünleri Filtrele\n" +
        "6- Çıkış\n\n" +
        "Yapmak istediğiniz işlemin numarasını giriniz:"
    );

    // Kullanıcının seçimine göre ilgili fonksiyonu çağırıyoruz
    switch (secim) {
        case "1":
            urunleriListele();
            break;
        case "2":
            siparisEkle();
            break;
        case "3":
            siparisleriGoster();
            break;
        case "4":
            toplamHesapla();
            break;
        case "5":
            pahaliUrunleriGoster();
            break;
        case "6":
            alert("Sistemden çıkış yapıldı. İyi günler!");
            break;
        case null: // İptal butonuna basılırsa
            break;
        default:
            alert("Geçersiz bir seçim yaptınız, lütfen 1-6 arası bir rakam girin.");
            // Hatalı seçimde menüyü tekrar açmak istersen: menu();
            break;
    }
}