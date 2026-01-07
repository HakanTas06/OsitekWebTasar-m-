import { Helmet } from "react-helmet";
import { useState, useEffect } from "react";
import Ticker from "../components/Ticker";
function Home() {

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


    const images = [
        "/Kapak.png",
        "/Home-slider2.png",
        "/Slider1.png"
    ];

    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % images.length);
        }, 4000);

        return () => clearInterval(interval);
    }, []);
    const prevSlide = () => {
        setIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    const nextSlide = () => {
        setIndex((prev) => (prev + 1) % images.length);
    };

    const modules = [
        { id: 1, title: "Fırsat", icon: "bi-lightning-fill", desc: "Potansiyel satış fırsatlarını takip edeceğiniz gelişmiş yapı." },
        { id: 2, title: "Müşteri", icon: "bi-people-fill", desc: "Müşteri kayıtları, ilişkiler ve tüm CRM süreçlerinin yönetimi." },
        { id: 3, title: "Yetkili", icon: "bi-person-badge-fill", desc: "Müşteri yetkilileri, iletişim bilgileri ve görev ilişkilerinin yönetimi." },
        { id: 4, title: "Aktivite", icon: "bi-calendar-check-fill", desc: "Görüşme, arama, toplantı ve tüm aktivite süreçlerinin takibi." },
        { id: 5, title: "Numune", icon: "bi-box-seam", desc: "Numune, demo veya test ürünlerinin müşteriye teslim ve dönüş süreci." },

        { id: 6, title: "Teklif", icon: "bi-file-earmark-text-fill", desc: "Teklif hazırlama, izleme ve onay süreçlerinin takibi." },
        { id: 7, title: "Stok", icon: "bi-boxes", desc: "Stok giriş-çıkış, depo hareketleri ve envanter takibi." },

        { id: 8, title: "Sözleşme", icon: "bi-journal-check", desc: "Müşteri sözleşmelerinin yenileme ve bitiş tarihlerinin yönetimi." },
        { id: 9, title: "Proje", icon: "bi-kanban-fill", desc: "Proje yönetimi, görev atama ve süreç kontrolü." },

        { id: 10, title: "Rakip", icon: "bi-bar-chart-fill", desc: "Rakip analizi ve pazar araştırması kayıtları." },
        { id: 11, title: "Kiralama", icon: "bi-repeat", desc: "Ürün kiralama, süre ve teslim süreçlerinin yönetimi." },

        { id: 12, title: "Hedef", icon: "bi-bullseye", desc: "Satış hedefleri, performans ölçümleri ve hedef takibi." },
    ];

    return (
        <div>
            <Helmet>
                <title>Anasayfa - Ositek</title>
            </Helmet>
            <div className="hero slider-wrapper">
                <img
                    src={images[index]}
                    alt="Kapak"
                    className="hero-img fade"
                />

                <button className="slider-arrow left" onClick={prevSlide}>
                    ❮
                </button>

                <button className="slider-arrow right" onClick={nextSlide}>
                    ❯
                </button>
            </div>

            <div className="container my-5">
                {/*<h2 className="text-center mb-4">Hizmetlerimiz</h2>*/}
                <div className="row g-4">
                    <div className="col-md-3">
                        <div className="card service-card featured h-100 shadow-sm p-3">
                            <h5>Hizmetlerimiz</h5>
                            <p>Teknolojiye</p>
                            <p>açılan kapıyı</p>
                            <p>aralayın..</p>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="service-card card h-100 shadow-sm p-4 text-center">
                            <i className="bi bi-cloud-check service-icon"></i>
                            <h5 className="mt-3">Bulut Sunucu</h5>
                            <p>İşletmenizi bilgisayar, tablet ya da telefondan yönetin.</p>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="service-card card h-100 shadow-sm p-4 text-center">
                            <i className="bi bi-diagram-3 service-icon"></i>
                            <h5 className="mt-3">VeribisCRM</h5>
                            <p>Şirketinizin network çözümlerine bizimle ulaşın.</p>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="service-card card h-100 shadow-sm p-4 text-center">
                            <i className="bi bi-shield-lock service-icon"></i>
                            <h5 className="mt-3">Mikro Yazılım</h5>
                            <p>Mikro yazılım ile verilerinizi güvende tutun.</p>
                        </div>
                    </div>

                </div>
            </div>
            <div className="hedef">
                <img
                    src="/Anasayfa.png"
                    alt="Hedef"
                    className="hedef-img"
                />
            </div>
            <div className="NedenMikro">
                <img
                    src="/NedenMikro.png"
                    alt="NedenMikro"
                    className="NedenMikro-img"
                />
            </div>

            <div className="Home-Modullerimiz">
                <p className="modules-title">CRM       MODÜLLERİMİZ</p>

                <div className="modules-grid">
                    {modules.map(m => (
                        <div key={m.id} className="module-card">
                            <div className="module-inner">
                                <div className="module-front">
                                    <i className={`bi ${m.icon} fs-1 text-primary`}></i>
                                    <p className="module-title">{m.title}</p>
                                </div>

                                <div className="module-back">
                                    <p>{m.desc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>


            <button
                className={`scroll-top ${showTopButton ? "show" : ""}`}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
                ↑
            </button>
            <Ticker />
        </div>
    );
}

export default Home;
