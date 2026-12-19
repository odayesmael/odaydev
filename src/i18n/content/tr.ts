import type { LocalizedContent } from "./types";

const tr: LocalizedContent = {
  projects: {
    shustyle:
      "iPhone ve Android için, sahip olduğunuz kıyafetlerden hava durumuna ve etkinliğe uygun kombinler oluşturan, manken üzerinde 360° deneme sunan yapay zekâ stilist uygulaması. Ayrıca 5 dilli web sitesi.",
    "anatolia-press":
      "Otomatik haber platformu: cron görevleri her 10 dakikada bir doğrulanmış kaynaklardan haber çekip OpenAI API ile işliyor; görseller Wikipedia ve Unsplash'ten otomatik alınıyor, editör paneli ve otomatik sosyal medya paylaşımı mevcut.",
    "solechem-europe":
      "Avrupalı bir kimyasal hammadde tedarikçisi için çok dilli B2B platformu — 4.500+ ürünlük aranabilir katalog, sektör sayfaları ve teklif akışları.",
    "jurcom-academy":
      "Hukuk ve uyum eğitimleri için kurs kataloğu, kayıt akışları ve üye alanı olan çevrim içi eğitim platformu.",
    dposphere:
      "Veri koruma ve hizmet olarak DPO sunan bir firma için kurumsal site — net hizmet yapısı ve GDPR odaklı içerik.",
    "akhadia-holding":
      "Birden fazla girişimi tek, sade ve güvenilir bir marka çatısı altında toplayan holding için kurumsal kimlik sitesi.",
    "esg-platform":
      "ESG ve sürdürülebilirlik raporlama portalı — yoğun veri içeren sayfalar net bir yapı ve gezinmeyle anlaşılır hale getirildi.",
    "raja-chaabani":
      "Bir gazeteci ve yazar için, yayımlanmış makale, deneme ve edebi çalışmalarını sergileyen zarif tasarımlı kişisel portfolyo.",
    "amal-glass":
      "Bir cam ve alüminyum üreticisi için B2B talepleri kazanmaya yönelik ürün ve yetenek vitrini.",
    "oday-handmade": "Filistin ve Arap el yapımı ev dekorasyonu ürünleri için e-ticaret mağazası.",
    "maximum-property":
      "Dönüşüm için optimize edilmiş ilan listeleri, arama ve talep akışları olan emlak ajansı sitesi.",
    jurcomgrc:
      "Yönetişim, risk ve uyum danışmanlığı sitesi — yapılandırılmış hizmet sayfaları ve potansiyel müşteri odaklı tasarım.",
    "space-and-place":
      "Bir tasarım ve mimarlık stüdyosu için, görsel çalışmaların sayfaya yön verdiği portfolyo tarzı site.",
    kvkkobi: "KOBİ'ler için rehberlik ve net hizmet paketleri sunan KVKK uyum platformu.",
    "chefs-equipment":
      "Geniş katalog ve ürün filtrelemeye sahip, profesyonel mutfak ekipmanları için WooCommerce mağazası.",
    gronhem:
      "Modern, içerik odaklı tasarıma ve güçlü harekete geçirici mesajlara sahip sade kurumsal site.",
    "sea-boat-marine":
      "Ürün odaklı tasarım ve net iletişim yollarıyla denizcilik hizmetleri ve tekne satış sitesi.",
    "max-gear":
      "İstanbul için alış ve iade noktası araması, araç filosu sayfaları ve rezervasyon odaklı tasarıma sahip araç kiralama sitesi.",
    "ozdilek-hukuk":
      "Çalışma alanı sayfaları ve güven veren profesyonel bir sunumla hukuk bürosu sitesi.",
    "right-hair-clinic":
      "Tedavi sayfaları, öncesi/sonrası galerileri ve danışmanlık akışları olan saç ekimi kliniği sitesi.",
    "solechem-turkiye":
      "SoleChem platformunun Türkiye pazarı sürümü — SoleChem Kimya için yerelleştirilmiş katalog, sertifikalar ve B2B talep akışları.",
    "soul-of-palestine-art":
      "Soul Of Palestine sanat eserleri, ürünleri ve kültürel ürünlerini sergileyen online mağaza.",
  },
  caseStudies: {
    "solechem-europe": {
      tagline: "teklif kazanmak için kurulmuş bir kimyasal katalog.",
      kind: "B2B platformu · Kimya",
      summary:
        "Milano merkezli kimyasal distribütörü ve üreticisi SoleChem S.R.L. için çok dilli bir B2B platformu. Siteyi tasarlayıp geliştirdim: 27 kategori ve 21 sektörde 4.500+ ürünlük aranabilir bir katalog, her ürün için bir sayfa ve gezinmeyi teklif talebine dönüştüren akışlar.",
      meta: [
        { label: "Rol", value: "Tasarım, geliştirme, içerik ve SEO" },
        { label: "Müşteri", value: "SoleChem S.R.L., Milano" },
        { label: "Diller", value: "İngilizce, Almanca, Fransızca, İtalyanca, İspanyolca" },
        { label: "Kardeş site", value: "solechem.com.tr (Türkiye)" },
      ],
      stats: ["Katalogdaki ürün", "Ürün kategorisi", "Sektör sayfası", "Dil"],
      challenge: {
        heading: "Binlerce ürün, tek hedef: bir teklif talebi.",
        body: "Endüstriyel alıcılar pazarlama sayfalarında gezinmez — CAS numarası, formül ya da kategoriyle arar ve fiyat sormadan önce tedarikçiye güvenmek ister. Sitenin 4.500+ ürünü bulunabilir kılması, sertifikaları ve lojistiği öne çıkarması ve teklif talebini her yerden bir adım uzakta tutması gerekiyordu.",
      },
      features: [
        {
          title: "Ad, CAS veya formülle arama",
          body: "Katalog araması, kimyagerlerin ve satın almacıların gerçekte aradığı şekilde çalışır.",
        },
        {
          title: "Kategori ve A–Z gezinme",
          body: "27 kategori ve ürün sayılarıyla A–Z dizini, sayfa başına 100 ürün.",
        },
        {
          title: "Her ürüne bir sayfa",
          body: "Her ürünün CAS numarasına dayalı kendi URL'si var, arama motorlarında bulunmaya hazır.",
        },
        {
          title: "21 sektör sayfası",
          body: "Gıda, ilaç, boya-kaplama, su arıtma ve daha fazlası — her biri o sektörün aldığı ürünlerle.",
        },
        {
          title: "Teklif akışı",
          body: "Teklif talep sayfası ve site genelinde harekete geçirici mesajlar, 24 saat içinde yanıt sözüyle.",
        },
        {
          title: "Önce güven",
          body: "ISO 9001 ve ISO 22000, REACH ve CLP uyumu, müşteri referansları ve teslimat koşulları.",
        },
        {
          title: "Üretim hizmetleri",
          body: "Özel formülasyon, fason üretim ve özel etiket, dört net adımda anlatıldı.",
        },
        {
          title: "Beş dil",
          body: "Almanca, Fransızca, İtalyanca ve İspanyolca için yerelleştirilmiş yollar ve ayrı bir Türkçe site.",
        },
      ],
      gallery: ["Ürün kataloğu", "Ürün sayfası", "Sektör sayfası", "Üretim"],
      deliverables: [
        "4.500+ ürün için bilgi mimarisi",
        "Arayüz tasarımı ve front-end geliştirme",
        "Katalog, ürün, kategori ve sektör şablonları",
        "Teklif talep akışı",
        "Beş dilde çok dilli yapı ve Türkçe site",
        "Ana sayfa, Üretim ve Hakkımızda metinleri",
        "SEO denetimi ve teknik altyapı",
      ],
    },
    "jurcom-academy": {
      tagline: "uyum eğitimleri, çevrim içi.",
      kind: "E-öğrenme platformu",
      summary:
        "Jurcom'un yönetişim, risk ve uyum eğitimleri için Türkçe bir çevrim içi akademi. WordPress ve bir LMS ile geliştirdim: hukuk ve bilişim alanlarında kurs kataloğu, ders ve eğitmen bilgili kurs sayfaları, e-posta veya telefonla giriş yapılan üye hesapları ve kursları tüm ekiplere atamak için kurumsal bir akış.",
      meta: [
        { label: "Rol", value: "Tasarım ve geliştirme" },
        { label: "Müşteri", value: "Jurcom, İstanbul" },
        { label: "Dil", value: "Türkçe" },
        { label: "Hedef kitle", value: "Profesyoneller ve kurumsal ekipler" },
      ],
      challenge: {
        heading: "Eğitim hem ofise hem sahaya ulaşmalı.",
        body: "KVKK, ISO 27001, rekabet hukuku gibi uyum eğitimlerini bireyler de alır, ama çoğunlukla şirketler kurumsal e-postası olmayanlar dahil tüm çalışanlarına uygular. Platformun tekil kurs satması, ekipleri tek seferde kaydetmesi ve herkesin yalnızca telefon numarasıyla giriş yapabilmesi gerekiyordu.",
      },
      features: [
        {
          title: "Kurs kataloğu",
          body: "Hukuk ve Bilişim başlıklarında kurslar; seviye, fiyat ve eğitmen tek bakışta.",
        },
        {
          title: "Kurs sayfaları",
          body: "Her kursta dersler, toplam süre, eğitmen profili, ön izleme ve istek listesi.",
        },
        {
          title: "E-posta veya telefonla giriş",
          body: "Üyeler telefon numarasıyla kayıt olup giriş yapabilir — saha çalışanları için şart.",
        },
        {
          title: "Kurumsal kayıt",
          body: "Şirketler kursları toplu atar; ofis çalışanlarına kurumsal e-postayla, saha çalışanlarına cep numarasıyla.",
        },
        {
          title: "Kurumsal teklifler",
          body: "Şirketlere erken rezervasyon indirimi ve sektöre özel eğitim talebi.",
        },
        {
          title: "Eğitmen başvuruları",
          body: "Platformda eğitim vermek isteyen uzmanlar için özel bir form.",
        },
        {
          title: "Ücretli kurslara hazır",
          body: "Mesafeli satış, iade ve üyelik sözleşmeleri ödeme adımının yanında yayında.",
        },
        {
          title: "Blog, SSS ve bülten",
          body: "Öğrencileri kurslar arasında geri getiren içerik ve kampanyalar.",
        },
      ],
      gallery: ["Kurs kataloğu", "Kurs sayfası", "Hakkımızda", "Üye girişi"],
      deliverables: [
        "Platform tasarımı ve geliştirmesi",
        "LMS kurulumu: kurslar, dersler, eğitmenler",
        "E-posta ve telefonla kimlik doğrulama",
        "Kurumsal toplu kayıt akışı",
        "Ücretli kurslar için hukuki sayfalar",
        "Blog, SSS ve bülten",
      ],
    },
    dposphere: {
      tagline: "uyum ekipleri için bir gizlilik pazaryeri.",
      kind: "Gizlilik platformu · E-ticaret",
      summary:
        "Lahey merkezli gizlilik ve GRC sağlayıcısı DPOsphere için platform ve online mağaza. WordPress ve WooCommerce ile geliştirdim: yetki alanına göre düzenlenmiş DPO ve AB temsilcisi hizmetleri, online satın alınan paketler ve doküman setleri, bir gizlilik pazaryeri ve talep ile dokümanlar için müşteri alanı.",
      meta: [
        { label: "Rol", value: "Tasarım ve geliştirme" },
        { label: "Müşteri", value: "JURCOM GRC Services BV, Lahey" },
        { label: "Pazar", value: "AB, Birleşik Krallık, Türkiye ve ötesi" },
        { label: "Hedef kitle", value: "DPO'lar, gizlilik ekipleri, global şirketler" },
      ],
      challenge: {
        heading: "Uyumu bir ürün gibi satmak.",
        body: "Gizlilik hizmetleri genellikle uzun satış görüşmeleriyle satılır. DPOsphere tam tersini istedi: bir gizlilik ekibinin online karşılaştırıp satın alabileceği ve yönetebileceği hizmetler, doküman setleri ve araçlar — her birinin kendi yasaları olan çok sayıda yetki alanında.",
      },
      features: [
        {
          title: "Yetki alanına göre hizmetler",
          body: "Bir mega menü DPO, AB temsilciliği ve danışmanlık hizmetlerini ülke ve yasaya göre düzenler.",
        },
        {
          title: "Paketler",
          body: "Esnek ya da yıllık DPO, DPR ve Hotline paketleri; her biri içeriğini açıkça listeler.",
        },
        {
          title: "Privacy Market",
          body: "Kategori, stok ve fiyata göre filtrelenebilen gizlilik araçları ve ürünleri mağazası.",
        },
        {
          title: "Doküman Deposu",
          body: "Her düzenleme için hazır doküman setleri: GDPR, UK GDPR, LGPD, CCPA, PIPEDA ve daha fazlası.",
        },
        {
          title: "Müşteri alanı",
          body: "Müşterilerin siparişlerini takip ettiği, talep açtığı ve dokümanlarını indirdiği panel.",
        },
        {
          title: "Mevzuat ve kararlar",
          body: "Her yetki alanı için yasalar ve denetim otoritesi kararlarından oluşan kütüphane.",
        },
        {
          title: "7/24 Hotline",
          body: "Daha kısa yanıt süreleriyle acil destek hizmeti, ayrı bir paket olarak satılır.",
        },
        {
          title: "Hukuki koşullarla ödeme",
          body: "İptal, iade ve mesafeli satış koşullarıyla kartla ödeme.",
        },
      ],
      gallery: ["Paketler", "Privacy Market", "Doküman Deposu", "DPO hizmet sayfası"],
      deliverables: [
        "Platform tasarımı ve geliştirmesi",
        "Yetki alanına göre hizmet mimarisi",
        "WooCommerce mağaza, paketler ve ödeme",
        "Doküman Deposu ve Privacy Market",
        "Müşteri paneli: siparişler, talepler, dokümanlar",
        "Mevzuat kütüphanesi ve kararlar",
      ],
    },
    "space-and-place": {
      tagline: "mimarinin konuştuğu bir portfolyo.",
      kind: "Mimarlık stüdyosu · Riyad",
      summary:
        "Riyad'daki mimari tasarım stüdyosu SPACE & PLACE (فراغ ومكان) için Arapça ve İngilizce iki dilli bir web sitesi. Projelerin öne çıktığı sakin, görsel odaklı bir site tasarlayıp geliştirdim: türe göre filtrelenebilir, her biri konum, yıl, alan ve durum bilgisiyle, render ve tur videolarıyla.",
      meta: [
        { label: "Rol", value: "Tasarım ve geliştirme" },
        { label: "Müşteri", value: "SPACE & PLACE, Riyad" },
        { label: "Diller", value: "Arapça (sağdan sola) ve İngilizce" },
        { label: "Teknoloji", value: "WordPress, Elementor" },
      ],
      stats: ["Proje kategorisi", "Takip edilen proje aşaması", "Dil, önce RTL"],
      challenge: {
        heading: "Bırakın işler konuşsun.",
        body: "Bir mimarlık stüdyosu projeleriyle değerlendirilir. Sitenin geri çekilmesi gerekiyordu: büyük görseller, çok az arayüz ve bir yatırımcının ya da ev sahibinin villa, otel ya da iç mekânları hızla bulabileceği kadar yapı — önce Arapça, yanında İngilizce.",
      },
      features: [
        {
          title: "Kategoriye göre projeler",
          body: "Konut, ticari, konaklama, iç mimari ve kentsel tasarım, her biri tek tıkla.",
        },
        {
          title: "Proje detayları",
          body: "Konum, yıl, m² ve ft² cinsinden alan ve durum: tasarımda, yapım aşamasında ya da tamamlandı.",
        },
        {
          title: "Render ve tur videoları",
          body: "Gömülü videolar tasarımı yalnızca sabit görsellerle değil, hareket halinde gösterir.",
        },
        { title: "Konuma yol tarifi", body: "Her proje Google Haritalar'daki konumuna bağlanır." },
        {
          title: "İki dilli, önce RTL",
          body: "Baştan sona sağdan sola Arapça düzen; gezinme ve proje verileri için İngilizce etiketler.",
        },
        {
          title: "Stüdyo sayfaları",
          body: "Aynı sade üslupla ekip, hizmetler ve hakkımızda sayfaları.",
        },
      ],
      gallery: ["Konut projeleri", "Hizmetler", "Hakkımızda", "Ekip"],
      deliverables: [
        "Görsel tasarım ve sanat yönetimi",
        "İki dilli RTL geliştirme",
        "Proje kategorileri ve proje şablonu",
        "Video ve harita entegrasyonu",
        "Ekip, hizmetler ve hakkımızda sayfaları",
      ],
    },
  },
  shustyle: {
    tagline: "Kendi dolabınızdan, yapay zekâ stilistiniz.",
    summary:
      "Sahip olduğunuz kıyafetleri hava durumuna, etkinliğe ve tarzınıza uygun tam kombinlere dönüştüren, ardından manken üzerinde 360° gösteren bir iOS ve Android uygulaması. Uygulamayı baştan sona tasarlayıp geliştirdim, App Store'da yayınladım ve beş dilli web sitesini kurdum.",
    meta: [
      { label: "Rol", value: "Ürün tasarımı, uygulama geliştirme, web sitesi" },
      { label: "Platformlar", value: "iOS · Android · Web" },
      { label: "Diller", value: "Arapça, İngilizce, Türkçe, Felemenkçe, Fransızca" },
      { label: "Model", value: "Uygulama içi aboneliklerle freemium" },
    ],
    screens: [
      "Bugün nereye gidiyorsun?",
      "Kombindeki her parça",
      "Manken üzerinde, 360°",
      "Hafta, planlandı",
      "Dolap, düzenlendi",
      "Kaydettiğin kombinler",
      "Arkadaşlar kombine oy veriyor",
      "ShuStyle'a her şeyi sor",
    ],
    steps: [
      {
        title: "Kıyafetlerini fotoğrafla",
        body: "Her fotoğrafın arka planı otomatik kaldırılır ve kategoriye göre dijital dolaba eklenir.",
      },
      {
        title: "Nereye gittiğini söyle",
        body: "Bir etkinlik seç — iş, akşam yemeği, düğün — ya da planını kendi cümlelerinle anlat.",
      },
      {
        title: "Kombinini al",
        body: "Kendi parçalarından üç tam kombin; hava durumu ipucu, uygun bir parfüm ve yanına alacakların.",
      },
    ],
    features: [
      {
        title: "Dolabından kombinler",
        body: "Ayakkabı, kemer ve saate kadar tam kombinler — yalnızca sahip olduklarından.",
      },
      {
        title: "360° YZ denemesi",
        body: "Parça düzenlemesi, her yönden çevirebileceğin bir manken üzerinde gerçekçi bir fotoğrafa dönüşür.",
      },
      {
        title: "Hava durumuna duyarlı",
        body: "Her kombin şimdi ve bu gece için tahmini kontrol eder: ekstra bir kat, yağmur için kapalı ayakkabı.",
      },
      {
        title: "Haftalık planlayıcı",
        body: "Hafta için yedi kombin; sabah hatırlatmaları ve önceki akşam ütü uyarısı.",
      },
      {
        title: "Arkadaşlarına sor",
        body: "Bir kombini bağlantıyla paylaş; arkadaşların uygulamayı yüklemeden oy verip yorum yapar.",
      },
      {
        title: "Dolap içgörüleri",
        body: "Hiç giyilmeyen parçaları gösterir ve onları kombinlemek için yeni fikirler önerir.",
      },
      {
        title: "Akıllı alışveriş",
        body: "Mağazada bir parçanın fotoğrafını çek ve almadan önce dolabınla nasıl uyduğunu gör.",
      },
      {
        title: "Kendin kombinle",
        body: "Kendi kombinini oluştur, akıllı alternatiflerle puan al ve manken üzerinde gör.",
      },
      {
        title: "Senin dilini konuşur",
        body: "Sağdan sola Arapça dahil beş dil, yerel hissettiren bir stilist sesiyle.",
      },
    ],
    plans: [
      {
        note: "Kart gerekmez",
        items: [
          "Ayda 5 kombin fikri",
          "Manken üzerinde 2 fotoğraf",
          "2 × 360° görünüm",
          "Hava durumu ipuçları & parfüm",
          "Arkadaş oylaması",
        ],
      },
      {
        note: "veya yılda $69,99",
        items: [
          "Ayda 30 kombin fikri",
          "Manken üzerinde 25 fotoğraf",
          "Ayda 8 × 360° görünüm",
          "Ayda 4 haftalık plan",
          "Kendin kombinle & akıllı alışveriş",
        ],
      },
      {
        note: "veya yılda $134,99",
        items: [
          "Ayda 60 kombin fikri",
          "Manken üzerinde 40 fotoğraf",
          "Ayda 20 × 360° görünüm",
          "Ayda 8 haftalık plan",
        ],
      },
    ],
    website: [
      "Sağdan sola Arapça düzen dahil beş dilli tanıtım sitesi",
      "YZ denemesini gösteren etkileşimli öncesi/sonrası kaydırıcı",
      "Ekran galerisi, özellik turu, planlar ve SSS",
      "App Store akıllı banner'ı ve indirme butonları",
      "Mağaza incelemesi için gizlilik, koşullar ve destek sayfaları",
    ],
    deliverables: [
      "Ürün konsepti, UX akışları ve arayüz tasarımı",
      "iOS ve Android uygulama geliştirme",
      "YZ ile kombin üretimi, deneme ve 360° görünüm",
      "Hava durumu, hatırlatma ve paylaşım akışları",
      "Abonelikler, planlar ve stil puanları",
      "App Store başvurusu ve yayını",
      "Beş dilli web sitesi ve hukuki sayfalar",
    ],
  },
};

export default tr;
