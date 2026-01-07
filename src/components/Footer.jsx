import { useState, useEffect } from "react";

function Footer() {

    const [showFooter, setShowFooter] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200) {
                setShowFooter(true);
            } else {
                setShowFooter(false);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <footer className={`footer ${showFooter ? "show-footer" : ""}`}>
            <div className="footer-container">

                <div className="footer-col">
                    <img src="/footerMikro.png" className="mikro-logo" alt="Mikro" />
                    <p className="footer-text">
                        Şirketimiz mikro yazılım iş ortaklığı ile çalışmaktadır. Mikro yazılım ürünleri desteği ve hakkında daha fazla bilgi almak için bize ulaşabilirsiniz.
                    </p>
                </div>

                <div className="footer-col">
                    <h3 className="footer-title">Hızlı Erişim</h3>
                    <div className="footer-line"></div>
                    <ul className="footer-links">
                        <li><a href="/">Anasayfa</a></li>
                        <li><a href="/Biz-Kimiz">Biz Kimiz?</a></li>
                        <li><a href="/Hizmetlerimiz">Hizmetlerimiz</a></li>
                        <li><a href="/Blog">Blog</a></li>
                        <li><a href="/Iletisim">İletişim</a></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h3 className="footer-title">Bize Ulaşın</h3>
                    <div className="footer-line"></div>
                    <p className="footer-text">Elmalı, Keser Cd. No:6/B, 34825 Beykoz/İstanbul</p>
                    <p className="footer-mail">info@ositek.com.tr</p>
                    <p className="footer-phone">(0216) 440 38 52</p>
                </div>

                <div className="footer-col">
                    <h3 className="footer-title">E-bülten</h3>
                    <div className="footer-line"></div>
                    <p className="footer-text">
                        E-posta aboneliği yaparak firmamız hakkında güncel bilgiler alın.
                    </p>

                    <div className={`social-icons ${showFooter ? "show-icons" : ""}`}>
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                            <i className="fab fa-facebook-f"></i>
                        </a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                            <i className="fab fa-twitter"></i>
                        </a>
                        <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer">
                            <i className="fab fa-pinterest-p"></i>
                        </a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                            <i className="fab fa-instagram"></i>
                        </a>
                    </div>
                </div>

            </div>
        </footer>

    );
}

export default Footer;
