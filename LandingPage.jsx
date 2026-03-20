import React, { useEffect, useMemo, useState } from "react";
import logo from "./assets/logo.png";

export default function LandingPage() {
    const cfg = useMemo(
        () => ({
            brand: "Em-Del.Relaxx",
            city: "Алматы",
            phoneE164: "+77473641396",
            whatsappDigits: "77473641396", // Для WhatsApp лучше без плюса в ссылке
            address: "Алматы, Скрябина ул. 28к2",
            schedule: "Ежедневно: 11:00 — 22:00",
            prices: {
                s36: "420000₸",
                c7: "85000₸",
                c10: "120000₸",
                o10: "100000₸",
                o20: "250000₸",
                o30: "400000₸",
            },
        }),
        []
    );

    useEffect(() => {
        const scriptId = '2gis-widget-script';

        const initWidget = () => {
            if (window.DGWidgetLoader && document.getElementById('map-container')) {
                new window.DGWidgetLoader({
                    width: "100%",
                    height: "400",
                    container: "map-container",
                    pos: { lat: 43.2615186493896, lon: 76.89545631408693, zoom: 14 },
                    opt: { city: "almaty" },
                    org: [{ id: "70000001094543090" }]
                });
            }
        };

        if (!document.getElementById(scriptId)) {
            const script = document.createElement('script');
            script.id = scriptId;
            script.src = 'https://widgets.2gis.com/js/DGWidgetLoader.js';
            script.charset = 'utf-8';
            script.async = true;
            script.onload = initWidget;
            document.body.appendChild(script);
        } else {
            initWidget();
        }
    }, []);

    const [form, setForm] = useState({
        name: "",
        phone: "",
        goal: "Антистресс",
        msg: "",
    });

    const onSubmit = (e) => {
        e.preventDefault();
        const text =
            `Здравствуйте! Хочу записаться на массаж.\n` +
            `Имя: ${form.name}\n` +
            `Телефон: ${form.phone}\n` +
            `Запрос: ${form.goal}\n` +
            `Комментарий: ${form.msg || "-"}`;
        window.open(`https://wa.me/${cfg.whatsappDigits}?text=${encodeURIComponent(text)}`, "_blank");
    };

    return (
        <div className="page" id="top">
            <header className="header">
                <div className="container nav">
                    <a className="brand" href="#top">
                        <img className="brandLogo" src={logo} alt="logo" />
                        <div className="brandText">
                            <div className="brandName">{cfg.brand}</div>
                        </div>
                    </a>
                    <nav className="menu">
                        <a href="#services">Услуги</a>
                        <a href="#courses">Курсы</a>
                        <a href="#prices">Цены</a>
                        <a href="#contacts">Контакты</a>
                    </nav>
                </div>
            </header>

            <main className="container">
                {/* HERO */}
                <section className="hero">
                    <div className="heroGrid">
                        <div className="heroCard">
                            <div className="kicker">
                                <span className="kDot" />
                                {cfg.city} · премиум-стиль · спокойствие
                            </div>
                            <h1>Лечебный массаж, который <span className="gold">реально помогает</span></h1>
                            <p className="muted">Индивидуальная работа с болью, зажимами и стрессом.</p>
                            <div className="actions">
                                <button className="btn btnPrimary" onClick={onSubmit}>Записаться в WhatsApp</button>
                                <a className="btn btnGhost" href={`tel:${cfg.phoneE164}`}>Позвонить</a>
                            </div>
                        </div>
                        <aside className="card sideCard">
                            <div className="sideBox">
                                <div className="sideTitle">Подходит если</div>
                                <ul className="list">
                                    <li>боль в шее, спине, пояснице</li>
                                    <li>усталость и стресс</li>
                                    <li>сидячая работа</li>
                                </ul>
                            </div>
                        </aside>
                    </div>
                </section>

                {/* SERVICES */}
                <section id="services" className="section">
                    <div className="sectionHead"><h2>Услуги</h2></div>
                    <div className="grid3">
                        <ServiceCard title="Антистресс" badge="Релакс" items={["усталость", "плохой сон", "зажимы"]} />
                        <ServiceCard title="Восстановление" badge="Отдых" items={["остеохондроз", "сутулость", "боли"]} />
                        <ServiceCard title="Курсовое лечение" badge="Результат" items={["грыжи", "протрузии", "хроника"]} />
                    </div>
                </section>

                {/* COURSES & PRICES */}
                <section id="courses" className="section">
                    <div className="sectionHead"><h2>Курсы и Обучение</h2></div>
                    <div className="grid3">
                        <CourseCard title="Курс 10 сеансов" price={cfg.prices.c10} note="Длительный эффект" featured />
                        <PriceCard title="Обучение: Базовый" price={cfg.prices.o10} />
                        <PriceCard title="Обучение: Профи" price={cfg.prices.o20} />
                    </div>
                </section>

                {/* FORM */}
                <section id="signup" className="section">
                    <div className="card formCard">
                        <h3>Записаться</h3>
                        <form className="form" onSubmit={onSubmit}>
                            <input placeholder="Имя" required onChange={(e)=>setForm({...form, name:e.target.value})}/>
                            <input placeholder="WhatsApp" required onChange={(e)=>setForm({...form, phone:e.target.value})}/>
                            <select value={form.goal} onChange={(e)=>setForm({...form, goal:e.target.value})}>
                                <option>Антистресс</option>
                                <option>Восстановление</option>
                                <option>Курс 10 сеансов</option>
                                <option>Обучение</option>
                            </select>
                            <textarea placeholder="Что беспокоит?" onChange={(e)=>setForm({...form, msg:e.target.value})}/>
                            <button className="btn btnPrimary" type="submit">Отправить</button>
                        </form>
                    </div>
                </section>

                {/* CONTACTS */}
                <section id="contacts" className="section">
                    <div className="sectionHead"><h2>Контакты</h2></div>
                    <div className="grid2">
                        <div className="card item">
                            <h3>{cfg.brand}</h3>
                            <p>{cfg.address}</p>
                            <p>🕒 {cfg.schedule}</p>
                            <p>📞 {cfg.phoneE164}</p>
                        </div>
                        <div className="card item">
                        <h3 style={{marginTop:0}}>Карта</h3>
                        {/* Используем iframe - это 100% не сломает остальную страницу */}
                        <div style={{ width: '100%', height: '400px', overflow: 'hidden', borderRadius: '14px', border: '1px solid var(--strokeGold)' }}>
                            <iframe
                                src="https://widgets.2gis.com/widget?type=firmsonmap&options=%7B%22pos%22%3A%7B%22lat%22%3A43.261519%2C%22lon%22%3A76.895456%2C%22zoom%22%3A16%7D%2C%22opt%22%3A%7B%22city%22%3A%22almaty%22%7D%2C%22org%22%3A%5B%7B%22id%22%3A%2270000001094543090%22%7D%5D%7D"                                width="100%"
                                height="400"
                                frameBorder="0"
                                style={{ border: 'none' }}
                                title="2GIS Map"
                            ></iframe>
                        </div>
                    </div>
                    </div>
                </section>
            </main>
        </div>
    );
}

// Вспомогательные компоненты
function ServiceCard({ title, badge, items }) {
    return (
        <div className="card item">
            <div className="badge">{badge}</div>
            <h3>{title}</h3>
            <ul className="list">{items.map((it, i) => <li key={i}>{it}</li>)}</ul>
        </div>
    );
}

function CourseCard({ title, price, note, featured }) {
    return (
        <div className={`card item ${featured ? "featured" : ""}`}>
            <div className="badge">Курс</div>
            <h3>{title}</h3>
            <div className="price">{price}</div>
            <p className="muted">{note}</p>
        </div>
    );
}

function PriceCard({ title, price }) {
    return (
        <div className="card item">
            <div className="badge">Обучение</div>
            <h3>{title}</h3>
            <div className="price">{price}</div>
        </div>
    );
}