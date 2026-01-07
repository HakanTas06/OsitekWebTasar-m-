import { Helmet } from "react-helmet";
import { useState, useEffect } from "react";

function BizKimiz() {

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
        <div className="biz-kimiz-container my-5">
            <Helmet>
                <title>BizKimiz? - Ositek</title>
            </Helmet>
            <div className="biz-kimiz">
                <div className="biz-text">
                    <h2 class="aux-modern-heading-primary">Neden Bizi Seçmelisiniz?</h2>
                    <h3 class="aux-modern-heading-secondary"><span class="aux-head-before">Büyük Şirketler İçin <br />Teknolojik Çözümler <br />Sunuyoruz</span></h3>
                    <p>
                        Ositek uzun yıllardır birçok şirket için teknolojik çözümler sundu.
                        Bulut sunucu <br />hizmetleri, hosting kurulum ve yönetim hizmeti ve mikro
                        yazılım çözümleri.
                    </p>

                    <div className="biz-features">
                        <div className="feature">
                            <i className="bi bi-cloud-check service-icon"></i>
                            <div>
                                <h4>Bulut Sunucu</h4>
                                <p>İşletmenizi bilgisayar, tablet ya da telefondan yönetin.</p>
                            </div>
                        </div>

                        <div className="feature">
                            <i className="bi bi-diagram-3 service-icon"></i>
                            <div>
                                <h4>Network Çözümleri</h4>
                                <p>Şirketinizin network çözümlerine bizimle ulaşın.</p>
                            </div>
                        </div>

                        <div className="feature">
                            <i className="bi bi-database service-icon"></i>
                            <div>
                                <h4>Mikro Yazılım</h4>
                                <p>Mikro yazılım ile verilerinizi güvende tutun.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="biz-image">
                    <img src="/BizKimiz.png" alt="Biz Kimiz" />
                </div>
            </div>
            <div className="bizkimiz-resimler">
                <img
                    src="/BizKimizTeklifAl.png"
                    alt="TeklifAl"
                    className="bizkimizresimler-img"
                />
                <img
                    src="/BizKimizTeklifAl2.png"
                    alt="TeklifAl"
                    className="bizkimizresimler-img"
                />
            </div>
            <div className="bizkimiz-iletisim">
                <img
                    src="/BizKimiz3.png"
                    alt="TeklifAl"
                    className="bizkimizresimler3-img"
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

export default BizKimiz;
