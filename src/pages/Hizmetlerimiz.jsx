import { Helmet } from "react-helmet";
import { useState, useEffect } from "react";

function Hizmetlerimiz() {
    const [modalOpen, setModalOpen] = useState(false);
    const [modalData, setModalData] = useState({ baslik: "", aciklama: "" });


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

    useEffect(() => {
        const cards = document.querySelectorAll(".service-card.lazy");

        cards.forEach((card) => card.classList.add("lazy"));

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add("show");
                    }, 200);
                }
            });
        }, { threshold: 0.2 });

        cards.forEach(card => observer.observe(card));

        return () => observer.disconnect();
    }, []);



    return (
        <div className="container my-5">
            <Helmet>
                <title>Hizmetlerimiz - Ositek</title>
            </Helmet>
            <div className="aux-widget-inner text-center my-5">
                <h2 className="aux-modern-heading-primary">Hizmetlerimiz</h2>
                <h3 className="aux-modern-heading-secondary">Yeni Nesil Teknoloji</h3>
                <h3 className="aux-modern-heading-secondary">Çözümleri</h3>
            </div>
            <div className="services-grid container my-5">
                <div className="row g-4">
                    <div className="col-md-3">
                        <div className="service-card card h-100 shadow-sm p-4 text-center">
                            <i className="bi bi-cloud-check service-icon"></i>
                            <h5 className="mt-3">Bulut Sunucu</h5>
                            <button
                                className="service-btn"
                                onClick={() => {
                                    setModalData({
                                        baslik: "Bulut Sunucu",
                                        aciklama: "Verilerinizi güvenli bir şekilde internet üzerinden depolayıp yönetmenizi sağlar."
                                    });
                                    setModalOpen(true);
                                }}
                            >
                                Hizmet Detayı
                            </button>

                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="service-card card h-100 shadow-sm p-4 text-center">
                            <i className="bi bi-diagram-3 service-icon"></i>
                            <h5 className="mt-3">
                                Network<br />Çözümleri
                            </h5>
                            <button
                                className="service-btn"
                                onClick={() => {
                                    setModalData({
                                        baslik: "Network Çözümleri",
                                        aciklama: "Şirket içi ve dışı ağ altyapınızı optimize eder ve güvenliğini sağlar."
                                    });
                                    setModalOpen(true);
                                }}
                            >
                                Hizmet Detayı
                            </button>

                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="service-card card h-100 shadow-sm p-4 text-center">
                            <i aria-hidden="true" className="fas fa-database service-icon"></i>
                            <h5 className="mt-3">Mikro Yazılım</h5>
                            <button
                                className="service-btn"
                                onClick={() => {
                                    setModalData({
                                        baslik: "Mikro Yazılım",
                                        aciklama: "İş süreçlerinizi kolaylaştıran yazılım kurulumu ve destek hizmetleri sunar."
                                    });
                                    setModalOpen(true);
                                }}
                            >
                                Hizmet Detayı
                            </button>

                        </div>
                    </div>


                    <div className="col-md-3">
                        <div className="service-card card h-100 shadow-sm p-4 text-center">
                            <i className="bi bi-box-seam service-icon"></i>
                            <h5 className="mt-3">Stok Takibi</h5>
                            <button
                                className="service-btn"
                                onClick={() => {
                                    setModalData({
                                        baslik: "Stok Takibi",
                                        aciklama: "Depo ve ürün hareketlerini kolayca takip etmenizi sağlar."
                                    });
                                    setModalOpen(true);
                                }}
                            >
                                Hizmet Detayı
                            </button>

                        </div>
                    </div>
                </div>
                <div className="row g-4 mt-4">

                    <div className="col-md-3">
                        <div className="service-card card h-100 shadow-sm p-4 text-start lazy">
                            <i className="fas fa-wallet service-icon"></i>
                            <h5 className="mt-3">Gelir Gider Takibi</h5>
                            <button
                                className="service-btn"
                                onClick={() => {
                                    setModalData({
                                        baslik: "Gelir Gider Takibi",
                                        aciklama: "Finansal hareketlerinizi kolayca kaydedip takip etmenizi sağlar."
                                    });
                                    setModalOpen(true);
                                }}
                            >
                                Hizmet Detayı
                            </button>

                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="service-card card h-100 shadow-sm p-4 text-start lazy">
                            <i className="fas fa-chart-line service-icon"></i>
                            <h5 className="mt-3">Raporlama</h5>
                            <button
                                className="service-btn"
                                onClick={() => {
                                    setModalData({
                                        baslik: "Raporlama",
                                        aciklama: "İş süreçleri ve performans ile ilgili detaylı raporlar sunar."
                                    });
                                    setModalOpen(true);
                                }}
                            >
                                Hizmet Detayı
                            </button>

                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="service-card card h-100 shadow-sm p-4 text-start lazy">
                            <i className="fas fa-sync-alt service-icon"></i>
                            <h5 className="mt-3">E-Dönüşüm</h5>
                            <button
                                className="service-btn"
                                onClick={() => {
                                    setModalData({
                                        baslik: "E-Dönüşüm",
                                        aciklama: "Belgelerinizi dijital ortama aktarmanızı ve yönetmenizi sağlar."
                                    });
                                    setModalOpen(true);
                                }}
                            >
                                Hizmet Detayı
                            </button>

                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="service-card card h-100 shadow-sm p-4 text-start lazy">
                            <i className="fas fa-store-alt service-icon"></i>
                            <h5 className="mt-3">Perakende Takibi</h5>
                            <button
                                className="service-btn"
                                onClick={() => {
                                    setModalData({
                                        baslik: "Perakende Takibi",
                                        aciklama: "Mağaza satış ve stok hareketlerini kolayca takip etmenizi sağlar."
                                    });
                                    setModalOpen(true);
                                }}
                            >
                                Hizmet Detayı
                            </button>

                        </div>
                    </div>

                </div>
            </div>
            <div className="HizmetlerFoto">
                <img
                    src="/Hizmetler2.png"
                    alt="Hizmetler"
                    className="Hizmetler-img"
                />
            </div>

            <button
                className={`scroll-top ${showTopButton ? "show" : ""}`}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
                ↑
            </button>
            {modalOpen && (
                <div className="modal-overlay" onClick={() => setModalOpen(false)}>
                    <div className="modal-box" onClick={(e) => e.stopPropagation()}>
                        <h2>{modalData.baslik}</h2>
                        <p>{modalData.aciklama}</p>

                        <button className="modal-close-btn" onClick={() => setModalOpen(false)}>
                            Kapat
                        </button>
                    </div>
                </div>
            )}

        </div>

    );
}

export default Hizmetlerimiz;


/*import { Helmet } from "react-helmet";
import { useState, useEffect } from "react";

function Hizmetlerimiz() {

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
                <title>Hizmetlerimiz - Ositek</title>
            </Helmet>
            <div className="aux-widget-inner text-center my-5">
                <h2 className="aux-modern-heading-primary">Hizmetlerimiz</h2>
                <h3 className="aux-modern-heading-secondary">Yeni Nesil Teknoloji</h3>
                <h3 className="aux-modern-heading-secondary">Çözümleri</h3>
            </div>
            <div className="services-grid container my-5">
                <div className="row g-4">
                    <div className="col-md-3">
                        <div className="service-card card h-100 shadow-sm p-4 text-center">
                            <i className="bi bi-cloud-check service-icon"></i>
                            <h5 className="mt-3">Bulut Sunucu</h5>
                            <button className="service-btn">Hizmet Detayı</button>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="service-card card h-100 shadow-sm p-4 text-center">
                            <i className="bi bi-diagram-3 service-icon"></i>
                            <h5 className="mt-3">
                                Network<br />Çözümleri
                            </h5>
                            <button className="service-btn">Hizmet Detayı</button>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="service-card card h-100 shadow-sm p-4 text-center">
                            <i aria-hidden="true" className="fas fa-database service-icon"></i>
                            <h5 className="mt-3">Mikro Yazılım</h5>
                            <button className="service-btn">Hizmet Detayı</button>
                        </div>
                    </div>


                    <div className="col-md-3">
                        <div className="service-card card h-100 shadow-sm p-4 text-center">
                            <i className="bi bi-box-seam service-icon"></i>
                            <h5 className="mt-3">Stok Takibi</h5>
                            <button className="service-btn">Hizmet Detayı</button>
                        </div>
                    </div>
                </div>
                <div className="row g-4 mt-4">

                    <div className="col-md-3">
                        <div className="service-card card h-100 shadow-sm p-4 text-start">
                            <i className="fas fa-wallet service-icon"></i>
                            <h5 className="mt-3">Gelir Gider Takibi</h5>
                            <button className="service-btn">Hizmet Detayı</button>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="service-card card h-100 shadow-sm p-4 text-start">
                            <i className="fas fa-chart-line service-icon"></i>
                            <h5 className="mt-3">Raporlama</h5>
                            <button className="service-btn">Hizmet Detayı</button>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="service-card card h-100 shadow-sm p-4 text-start">
                            <i className="fas fa-sync-alt service-icon"></i>
                            <h5 className="mt-3">E-Dönüşüm</h5>
                            <button className="service-btn">Hizmet Detayı</button>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="service-card card h-100 shadow-sm p-4 text-start">
                            <i className="fas fa-store-alt service-icon"></i>
                            <h5 className="mt-3">Perakende Takibi</h5>
                            <button className="service-btn">Hizmet Detayı</button>
                        </div>
                    </div>

                </div>
            </div>
            <div className="HizmetlerFoto">
                <img
                    src="/Hizmetler2.png"
                    alt="Hizmetler"
                    className="Hizmetler-img"
                />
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

export default Hizmetlerimiz;*/
