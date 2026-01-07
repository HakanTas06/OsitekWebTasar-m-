import { Helmet } from "react-helmet";
import { useState, useEffect } from "react";

function Blog() {

    const [showTopButton, setShowTopButton] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 200) {
                setShowTopButton(true);
            } else {
                setShowTopButton(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className="container my-5">
            <Helmet>
                <title>Blog - Ositek</title>
            </Helmet>

            <div className="row">
                <div className="col-md-8">
                    <div className="blog-left-box">
                        <h3 className="blog-left-title">Mikro Yazılım & Veribis Entegrasyonları</h3>
                        <p className="blog-left-text">
                            Mikro Yazılım, işletmelerin ticari süreçlerini güvenli, hızlı ve verimli
                            bir şekilde yönetmesini sağlayan Türkiye’nin en köklü yazılım çözümlerinden biridir.
                        </p>
                        <p className="blog-left-text">
                            Veribis CRM ise müşteri etkileşimlerini, satış süreçlerini, saha operasyonlarını
                            ve kayıt yönetimini kontrol eden güçlü bir CRM platformudur.
                        </p>
                        <p className="blog-left-text">
                            Ositek olarak Mikro ve Veribis arasında çift yönlü entegrasyon çözümleri geliştiriyor,
                            özel veri eşleştirme ve otomatik aktarım hizmetleri sunuyoruz.
                        </p>
                        <p className="blog-left-text">
                            Yakında burada detaylı teknik yazılar ve SQL ipuçları paylaşılacak.
                        </p>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="blog-sidebar-box mb-4">
                        <h5 className="blog-sidebar-title">TAKVİM</h5>
                        <div className="blog-sidebar-line"></div>
                        <MiniCalendar />
                    </div>
                </div>
                <div className="col-12 mt-4">
                    <FAQ />
                </div>

            </div>

            <button
                className={`scroll-top ${showTopButton ? "show" : ""}`}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
                ↑
            </button>

        </div>
    );
}

function MiniCalendar() {
    const [current, setCurrent] = useState(new Date());

    const monthNames = [
        "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
        "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
    ];

    const daysShort = ["P", "S", "Ç", "P", "C", "C", "P"];

    const year = current.getFullYear();
    const month = current.getMonth();

    const getDaysInMonth = (y, m) => new Date(y, m + 1, 0).getDate();
    const daysCount = getDaysInMonth(year, month);

    const firstWeekDay = new Date(year, month, 1).getDay();
    const offset = firstWeekDay === 0 ? 6 : firstWeekDay - 1;

    const today = new Date();

    return (
        <div className="mini-calendar">
            <div className="mini-cal-header">
                <span onClick={() => setCurrent(new Date(year, month - 1, 1))} className="cal-arrow">«</span>
                <span className="cal-month">{monthNames[month]} {year}</span>
                <span onClick={() => setCurrent(new Date(year, month + 1, 1))} className="cal-arrow">»</span>
            </div>

            <div className="mini-cal-grid">
                {daysShort.map((d, i) => <div key={i} className="week-name">{d}</div>)}

                {Array(offset).fill(null).map((_, i) => <div key={"e" + i}></div>)}

                {Array(daysCount).fill(null).map((_, i) => {
                    const day = i + 1;
                    const isToday =
                        day === today.getDate() &&
                        month === today.getMonth() &&
                        year === today.getFullYear();

                    return (
                        <div
                            key={day}
                            className={`day ${isToday ? "today" : ""}`}
                        >
                            {day}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function FAQ() {

    const [openId, setOpenId] = useState(null);

    const toggleFAQ = (id) => {
        setOpenId(openId === id ? null : id);
    };

    const faqs = [
        { id: 1, q: "CRM Nedir?", a: "CRM müşteri ilişkileri yönetim sistemidir.Üniversitede eğitmenlerimizin ilk sözü “İşletmenin Amacı Kardır” idi.Evet, bir işletme sahibi veya çalışanıysanız unutmayın ki, o işletme kar üzerine kuruludur; değilse, orası bir Dernek veya Vakıf olabilir. İşletmenizin kazanç merkeziyse müşterilerinizdir. Müşterisiz bir işletme olabilir mi? İşte Veribis sizin müşterileriniz ile oaln süreçlerinize odaklanmış bir firma ve yazılım platformudur" },
        { id: 2, q: "Mikro Nedir?", a: "Mikro yazılım küçük, orta, büyük ölçekli işletmelerin kurumsal ve her türlü yazılımsal işlemlerini karşılayarak sağlamasıdır." },

        { id: 3, q: "Veribis'in Amacı Nedir?", a: "Veribis’in temel amacı, işletmelerin satış, müşteri yönetimi ve operasyon süreçlerini daha verimli, ölçülebilir ve kontrol edilebilir hâle getirmektir. Tek bir platform üzerinden müşteri takibi, satış fırsatları, görev yönetimi, teklif süreçleri ve satış sonrası hizmetler kolayca yönetilir." },

        { id: 4, q: "Yazılımı Nasıl Seçersiniz?", a: "Yazılım seçiminde ihtiyaç analizi, modüler yapı, ölçeklenebilirlik, sektörel uyumluluk, raporlama kabiliyeti ve destek kalitesi en önemli kriterlerdir. İşletmenizin büyüme hedeflerine uygun, güvenilir ve sürekli güncellenen bir çözüm tercih edilmelidir." },

        { id: 5, q: "Satış Modeli Nedir?", a: "Satış modeli, bir işletmenin ürün veya hizmetlerini müşteriye hangi yöntemle sunduğunu belirleyen stratejik yapıdır. Doğrudan satış, bayi modeli, abonelik modeli veya dijital satış gibi seçenekler işletmenin sektörüne ve hedef kitlesine göre şekillenir." },

        { id: 6, q: "Nerede Çalışmaktadır?", a: "Veribis, tamamen bulut tabanlı bir mimaride çalışır. İnternet bağlantısı olan her cihazdan, her konumdan erişilebilir. Böylece saha ekibi, ofis çalışanları ve yöneticiler aynı veriler üzerinde eşzamanlı olarak çalışabilir." },

        {
            id: 7, q: "Firmaya uygun yazılımı nasıl seçersiniz, nelere dikkat etmelisiniz?",
            a: "Bir yazılım seçerken öncelikle firmanızın ihtiyaçlarını net şekilde belirlemeniz gerekir. Operasyonel süreçleriniz, çalışan sayınız, sektör gereklilikleriniz ve büyüme hedefleriniz analiz edilmelidir. Yazılımın modüler yapısı, ölçeklenebilirliği, veri güvenliği, kullanım kolaylığı, entegrasyon kabiliyeti ve teknik destek kalitesi değerlendirilmelidir. Ayrıca demo kullanımını deneyimlemek, referansları incelemek ve toplam sahip olma maliyetini doğru hesaplamak doğru seçim yapmanıza yardımcı olur."
        }
    ];

    return (
        <div className="faq-box">
            <h3 className="faq-title">Sıkça Sorulan Sorular</h3>
            <p className="faq-subtitle">Yıllardır bizlere sorulan soruları burada topladık.</p>

            <div className="faq-list">
                {faqs.map(item => (
                    <div key={item.id} className={`faq-item ${openId === item.id ? "aktif" : ""}`}>

                        <div className="faq-question" onClick={() => toggleFAQ(item.id)}>
                            <span>{item.id} - {item.q}</span>
                            <span className={`faq-arrow ${openId === item.id ? "open" : ""}`}>▾</span>
                        </div>

                        <div className={`faq-answer ${openId === item.id ? "show" : ""}`}>
                            {item.a}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Blog;




/*import { Helmet } from "react-helmet";
import { useState, useEffect } from "react";

function Blog() {

    const [showTopButton, setShowTopButton] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 200) {
                setShowTopButton(true);
            } else {
                setShowTopButton(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className="container my-5">
            <Helmet>
                <title>Blog - Ositek</title>
            </Helmet>
            <h1 className="text-center mb-4">Blog</h1>
            <p>Teknoloji ve yazılım üzerine blog yazıları yakında burada.</p>

            <button
                className={`scroll-top ${showTopButton ? "show" : ""}`}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
                ↑
            </button>
        </div>
    );
}

export default Blog;*/
