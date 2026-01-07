import { Helmet } from "react-helmet";
import { useState, useEffect } from "react";

function Iletisim() {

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
                <title>İletişim - Ositek</title>
            </Helmet>
            <div className="row mb-5 d-flex align-items-start">
                <div className="col-md-6">
                    <h2
                        style={{
                            background: "linear-gradient(90deg, #ff0054, #c80040)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            fontWeight: "800",
                            fontSize: "40px",
                            marginTop: "30px"
                        }}
                    >
                        Aklınıza Takılan<br />Sorular İçin Bizimle<br />İletişime Geçin
                    </h2>

                    <p style={{ fontSize: "18px", color: "#555", marginTop: "20px" }}>
                        Bizimle iletişime geçerek merak ettiğiniz soruları sorabilir
                        ve destek alabilirsiniz.
                    </p>
                </div>

                <div className="col-md-6">
                    <form className="p-4 shadow rounded-3 bg-white">

                        <label className="fw-bold">Adınız</label>
                        <input type="text" className="form-control mb-3" placeholder="Adınız" />

                        <label className="fw-bold">E-posta adresiniz</label>
                        <input type="email" className="form-control mb-3" placeholder="E-posta adresiniz" />

                        <label className="fw-bold">Konu</label>
                        <input type="text" className="form-control mb-3" placeholder="Konu" />

                        <label className="fw-bold">İletiniz (tercihe bağlı)</label>
                        <textarea className="form-control mb-3" rows="4" placeholder="Mesajınız"></textarea>

                        <button
                            type="submit"
                            className="btn w-100 text-white fw-bold"
                            style={{
                                background: "linear-gradient(90deg, #ff0054, #c80040)",
                                borderRadius: "30px",
                                padding: "12px",
                                fontSize: "18px",
                                border: "none"
                            }}
                        >
                            Gönder
                        </button>
                    </form>
                </div>
            </div>
            <h1
                className="text-center mb-4"
                style={{
                    fontWeight: "700",
                    background: "linear-gradient(90deg, #ff0054, #c80040)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    letterSpacing: "5px",
                    marginTop: "50px"
                }}
            >
                İLETİŞİM
            </h1>

            <div className="mb-5">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3009.5308207666727!2d29.0860461764829!3d41.12374927134156!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cac787a0a24f01%3A0x9f462b77f70df3bc!2sKeser%20Cd.%206%2FB%2C%20Elmal%C4%B1%2C%2034825%20Beykoz%2F%C4%B0stanbul!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str"
                    width="100%"
                    height="350"
                    style={{ border: 0, borderRadius: "10px" }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </div>

            <div className="row g-4">

                <div className="col-md-3">
                    <div className="card shadow-sm p-4 h-100 text-center iletisim-card">
                        <i className="bi bi-geo-alt-fill fs-1 icon-geo"></i>
                        <h5>ADRES</h5>
                        <p>
                            Elmalı, Keser Cd. No:6/B <br />
                            34825 Beykoz / İstanbul
                        </p>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card shadow-sm p-4 h-100 text-center iletisim-card">
                        <i className="bi bi-envelope-fill fs-1 icon-mail"></i>
                        <h5>MAİL</h5>
                        <p>info@ositek.com.tr</p>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card shadow-sm p-4 h-100 text-center iletisim-card">
                        <i className="bi bi-clock-fill fs-1 text-warning"></i>
                        <h5>ÇALIŞMA SAATLERİ</h5>
                        <p>
                            Pazartesi - Cuma <br />
                            09.00 - 20.00
                        </p>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card shadow-sm p-4 h-100 text-center iletisim-card">
                        <i className="bi bi-telephone-fill fs-1 text-success"></i>
                        <h5>TELEFON</h5>
                        <p>
                            <span className="phone-badge">(0216) 440 38 52</span>
                        </p>
                    </div>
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

export default Iletisim;
