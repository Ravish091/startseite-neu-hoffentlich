// ALAB Professional Website - Optimized Version with All Sections

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 ALAB Website Loading...');
    
    // Load all sections
    loadAllSections();
    
    // Lazy load heavy libraries after page load
    setTimeout(() => {
        initializeCore();
    }, 100);
});

// Load all HTML sections
function loadAllSections() {
    const appContainer = document.getElementById('app-container');
    
    const htmlContent = `
        <!-- Original Header (unchanged) -->
        <header class="site-header" id="header">
            <div class="container header-container">
                <div class="logo-container">
                    <a id="logoHome" href="https://www.alabenergiesysteme.de/" target="_blank" rel="noopener">
                        <img src="https://static.wixstatic.com/media/cac2b9_62e2dd76694e43c3810467fa4e633c6c~mv2.png" alt="ALAB Energiesysteme Logo">
                    </a>
                </div>

                <nav class="main-navigation" aria-label="Hauptnavigation">
                    <ul>
                        <li class="has-megamenu">
                            <a href="#" aria-expanded="false">Photovoltaik-Systeme</a>
                            <div class="mega-menu" role="menu">
                                <a href="https://www.alabenergiesysteme.de/gewerbliche-l%C3%B6sungen" class="menu-item" role="menuitem" target="_blank" rel="noopener">
                                    <img class="menu-thumb" src="https://static.wixstatic.com/media/cac2b9_493bb2e306024e85848ba5ab5a484e4a~mv2.jpeg" alt="PV-Gewerbe" />
                                    <div class="menu-content">
                                        <strong>PV-Gewerbe</strong>
                                        <p>Effiziente Solaranlagen für Ihr Unternehmen.</p>
                                    </div>
                                </a>
                                <a href="https://www.alabenergiesysteme.de/privatehaushalte" class="menu-item" role="menuitem" target="_blank" rel="noopener">
                                    <img class="menu-thumb" src="https://static.wixstatic.com/media/cac2b9_f3dd33c675904fe68c45c728fa9df2dc~mv2.jpeg" alt="PV-Zuhause" />
                                    <div class="menu-content">
                                        <strong>PV-Zuhause</strong>
                                        <p>Ihr Weg zur Energie-Unabhängigkeit.</p>
                                    </div>
                                </a>
                                <a href="https://www.alabenergiesysteme.de/freifl%C3%A4chen" class="menu-item" role="menuitem" target="_blank" rel="noopener">
                                    <img class="menu-thumb" src="https://static.wixstatic.com/media/cac2b9_e895fac57c534346aa59c9bffb9f0513~mv2.jpeg" alt="Freiflächen" />
                                    <div class="menu-content">
                                        <strong>Freiflächen</strong>
                                        <p>Großflächige Projekte für maximale Erträge.</p>
                                    </div>
                                </a>
                            </div>
                        </li>

                        <li class="has-megamenu">
                            <a href="#" aria-expanded="false">Service & Wartung</a>
                            <div class="mega-menu" role="menu">
                                <a href="https://www.alabenergiesysteme.de/montage" class="menu-item" role="menuitem" target="_blank" rel="noopener">
                                    <img class="menu-thumb" src="https://static.wixstatic.com/media/cac2b9_2a11ddecdc084f738eed4bb2225e907d~mv2.jpeg" alt="Montage" />
                                    <div class="menu-content">
                                        <strong>Montage</strong>
                                        <p>Fachgerechte Installation durch Experten.</p>
                                    </div>
                                </a>
                                <a href="https://www.alabenergiesysteme.de/services" class="menu-item" role="menuitem" target="_blank" rel="noopener">
                                    <img class="menu-thumb" src="https://static.wixstatic.com/media/cac2b9_abf62d84161a461b9f4ad63dda96fe79~mv2.jpeg" alt="Servicepakete" />
                                    <div class="menu-content">
                                        <strong>Servicepakete</strong>
                                        <p>Rundum-Sorglos-Pakete für jede Anlage.</p>
                                    </div>
                                </a>
                                <a href="https://www.alabenergiesysteme.de/wartung" class="menu-item" role="menuitem" target="_blank" rel="noopener">
                                    <img class="menu-thumb" src="https://static.wixstatic.com/media/cac2b9_e34f302a6aef43e78346330231afc159~mv2.jpeg" alt="Wartung" />
                                    <div class="menu-content">
                                        <strong>Wartung</strong>
                                        <p>Sichern Sie die Leistung und Langlebigkeit.</p>
                                    </div>
                                </a>
                                <a href="https://www.alabenergiesysteme.de/monitoring" class="menu-item" role="menuitem" target="_blank" rel="noopener">
                                    <img class="menu-thumb" src="https://static.wixstatic.com/media/cac2b9_e7e16d55c83c449987545f0e031c055b~mv2.jpeg" alt="Anlagenmonitoring" />
                                    <div class="menu-content">
                                        <strong>Anlagenmonitoring</strong>
                                        <p>Performance jederzeit im Blick behalten.</p>
                                    </div>
                                </a>
                            </div>
                        </li>

                        <li><a href="https://www.alabenergiesysteme.de/kontakt" target="_blank" rel="noopener">Kontakt</a></li>
                    </ul>
                </nav>

                <div class="header-actions">
                    <a href="https://www.alabenergiesysteme.de/angeboteinholen" class="cta-header" target="_blank" rel="noopener">
                        Angebot einholen →
                    </a>
                </div>
            </div>
        </header>

        <!-- Hero Section with Large Image Cards (like Bild 1) -->
        <section id="hero" class="hero-carousel-section">
            <div class="hero-bg">
                <div class="hero-gradient"></div>
            </div>
            
            <div class="swiper hero-swiper">
                <div class="swiper-wrapper">
                    ${createHeroSlideNew('B2B LÖSUNGEN', 'Photovoltaik-Energielösungen', 'für Unternehmen', 'Von der Planung bis zur Inbetriebnahme alles aus einer Hand.', 'https://www.alabenergiesysteme.de/gewerbliche-l%C3%B6sungen', 'https://static.wixstatic.com/media/cac2b9_493bb2e306024e85848ba5ab5a484e4a~mv2.jpeg')}
                    ${createHeroSlideNew('PRIVAT', 'Photovoltaik-Energielösungen', 'für Privathaushalte', 'Von der Planung bis zur Inbetriebnahme alles aus einer Hand.', 'https://www.alabenergiesysteme.de/privatehaushalte', 'https://static.wixstatic.com/media/cac2b9_f3dd33c675904fe68c45c728fa9df2dc~mv2.jpeg')}
                    ${createHeroSlideNew('FREIFLÄCHEN', 'Photovoltaik-Freiflächenanlagen', 'für Gewerbe & Investoren', 'Von der Planung bis zur Inbetriebnahme alles aus einer Hand.', 'https://www.alabenergiesysteme.de/freifl%C3%A4chen', 'https://static.wixstatic.com/media/cac2b9_e895fac57c534346aa59c9bffb9f0513~mv2.jpeg')}
                    ${createHeroSlideNew('SERVICE', 'Modulare Servicepakete', 'Wartung, Reinigung & Monitoring', 'Von der Planung bis zur Inbetriebnahme alles aus einer Hand.', 'https://www.alabenergiesysteme.de/services', 'https://static.wixstatic.com/media/cac2b9_abf62d84161a461b9f4ad63dda96fe79~mv2.jpeg')}
                </div>
                
                <div class="swiper-button-prev"><i class="fas fa-chevron-left"></i></div>
                <div class="swiper-button-next"><i class="fas fa-chevron-right"></i></div>
                <div class="swiper-pagination"></div>
            </div>
        </section>

        <!-- Section 2: Hero Content (from 2-Abschnitt.html) -->
        <section id="hero-alab" class="alab-hero" role="region">
            <div class="wrap">
                <!-- Left Column: Image with Interactive Overlay -->
                <figure class="glass-card hero-media">
                    <div class="laser" aria-hidden="true"></div>
                    <div class="frame">
                        <img src="https://static.wixstatic.com/media/cac2b9_dc5ea3e6be6e4ed49996f1a861d14d35~mv2.jpeg" 
                             alt="Flachdach-Photovoltaikanlage" loading="lazy">
                        
                        <!-- Interactive Tabs -->
                        <div class="overlay">
                            <div class="tabs">
                                <button class="tab-btn active" data-panel="#p-montage">Montage</button>
                                <button class="tab-btn" data-panel="#p-wartung">Wartung</button>
                                <button class="tab-btn" data-panel="#p-monitoring">Monitoring</button>
                            </div>
                            
                            <div id="p-montage" class="tab-panel show">
                                <h3>Saubere DC/AC-Montage</h3>
                                <p>Industriestandard bei Kabelführung, PA/Blitzschutz und dokumentierter Prüfung.</p>
                                <a class="panel-cta" href="https://www.alabenergiesysteme.de/montage" target="_blank">Mehr zur Montage</a>
                            </div>
                            
                            <div id="p-wartung" class="tab-panel">
                                <h3>Planbare Wartung</h3>
                                <p>Wartungspläne, String-Checks und vorbeugende Instandhaltung.</p>
                                <a class="panel-cta" href="https://www.alabenergiesysteme.de/services" target="_blank">Wartung anfragen</a>
                            </div>
                            
                            <div id="p-monitoring" class="tab-panel">
                                <h3>Monitoring & Analyse</h3>
                                <p>Überwachung mit Soll/Ist-Vergleich, Alarmierung und Fehleranalyse.</p>
                                <a class="panel-cta" href="https://www.alabenergiesysteme.de/monitoring" target="_blank">Monitoring ansehen</a>
                            </div>
                        </div>
                    </div>
                </figure>

                <!-- Right Column: Content -->
                <div class="glass-card hero-content">
                    <div class="laser" aria-hidden="true"></div>
                    <div class="hero-overline">Mehrwert & Planungssicherheit</div>
                    <h1 class="hero-title">Photovoltaik mit Weitblick: Wissen, das überzeugt</h1>
                    
                    <p class="hero-text">
                        ALAB Energiesysteme ist das Ingenieurbüro für maßgeschneiderte Photovoltaik-Lösungen bei komplexen Großprojekten und effizienten Privathaushalten.
                        Von Machbarkeitsanalyse und technischer Auslegung bis zur termingerechten Umsetzung – wir liefern sauber dokumentierte, normkonforme Ergebnisse.
                    </p>
                    
                    <div class="feature-chips">
                        <span class="chip">✓ Wirtschaftlichkeits­analyse</span>
                        <span class="chip">□ 3D-Layout & Verschattung</span>
                        <span class="chip">↔ NA-Schutz & Netzanschluss</span>
                        <span class="chip">📋 Mess- & Prüfprotokolle</span>
                    </div>
                    
                    <div class="cta-row">
                        <a class="hero-cta" href="https://www.alabenergiesysteme.de/angebot-einholen" target="_blank">
                            Angebot einholen →
                        </a>
                        <a class="hero-cta cta-ghost" href="https://www.alabenergiesysteme.de/kontakt" target="_blank">
                            Kostenlose Ersteinschätzung
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Benefits Section with 3D Swiper (like Bild 3) -->
        <section id="benefits" class="benefits-section">
            <div class="container">
                <div class="section-header">
                    <span class="section-badge">BETREUUNG</span>
                    <h2 class="section-title">Betreuung – alles aus einer Hand.</h2>
                </div>
                
                <div class="swiper benefits-swiper">
                    <div class="swiper-wrapper">
                        ${createBenefitSlide('Wirtschaftlichkeit zuerst', 'Transparente Erträge & Amortisation als Entscheidungsgrundlage', '📊', ['Vollständige Lebensdauerkalkulation', 'Realistische Last-/Ertragsannahmen', 'Förder- & Steuer-Hinweise'])}
                        ${createBenefitSlide('Technische Planung', '3D-Dachlayout, String-Plan & Netzanschluss sauber abgestimmt.', '📦', ['Belegungsplan & Verschattungsanalyse', 'Komponenten passend zur Anwendung', 'Dokumentation für Netzbetreiber'])}
                        ${createBenefitSlide('Montage & Sicherheit', 'Saubere Installation nach anerkannten Regeln der Technik.', '🛡️', ['Dachsysteme passend', 'DC-/AC-Schutz & NA-Schutz', 'Mess- & Prüfprotokolle'])}
                        ${createBenefitSlide('Service & Monitoring', 'Im Betrieb behalten wir Erträge & Verfügbarkeit im Blick.', '📈', ['Wartung und Reinigung planbar', 'Monitoring & Störungs-Alarm', 'Erweiterungen nachüstbar'])}
                    </div>
                    <div class="swiper-button-prev"><i class="fas fa-chevron-left"></i></div>
                    <div class="swiper-button-next"><i class="fas fa-chevron-right"></i></div>
                </div>
            </div>
        </section>

        <!-- Reviews Section -->
        <section id="reviews" class="reviews-section">
            <div class="container">
                <div class="section-header">
                    <img src="https://static.wixstatic.com/media/cac2b9_cf45e9ab667543469c80b6ac4202e990~mv2.png" alt="ALAB" style="height: 50px; margin-bottom: 20px;">
                    <h2 class="section-title">Was Kunden über ALAB sagen</h2>
                </div>
                
                <div class="swiper reviews-swiper">
                    <div class="swiper-wrapper">
                        ${createReviewCard('Saubere Planung und zügige Umsetzung. Netzbetreiber-Abnahme ohne Nachforderungen.', 'Unterallgäu')}
                        ${createReviewCard('Monitoring-Alarme haben uns frühzeitig auf Ertragsabweichungen hingewiesen.', 'Allgäu')}
                        ${createReviewCard('Sehr gute Dokumentation. Übergabe war transparent.', 'Ostallgäu')}
                        ${createReviewCard('Termintreu und sauber ausgeführt – genau wie abgestimmt.', 'Mindelheim')}
                    </div>
                    <div class="swiper-pagination"></div>
                </div>
            </div>
        </section>

        <!-- FAQ Section with Puzzle Animation (like Bild 2) -->
        <section id="faq" class="faq-section">
            <div class="container">
                <div class="faq-header">
                    <span class="faq-badge">FAQ</span>
                    <h2 class="section-title">Schnell geklärt – die häufigsten Fragen.</h2>
                </div>
                
                <div class="faq-grid">
                    <div class="faq-puzzle">
                        <div class="puzzle-piece piece-1">?</div>
                        <div class="puzzle-piece piece-2">i</div>
                        <div class="puzzle-piece piece-3">!</div>
                        <div class="puzzle-text">
                            <h3>Wir haben<br>Antworten</h3>
                            <p>Auf alle Ihre Fragen zum<br>Monitoring</p>
                        </div>
                    </div>
                    
                    <div class="faq-accordion">
                        ${createFAQPuzzle('Welche Systeme unterstützt Ihr?', 'SMA, Fronius, Sungrow, Huawei, SolarEdge, Tiere der Funktionen variiert je Portalhardware.')}
                        ${createFAQPuzzle('Ist Modul-Monitoring immer möglich?', 'Bei Optimierern (z.B. SolarEdge) oder Mikrowechselrichtern ja. Bei String-WR nur String-Ebene.')}
                        ${createFAQPuzzle('Gibt es SLAs?', 'Ja, mit definierten Reaktionszeiten je nach Servicepaket (Basic: 48h, Pro: 24h, Premium: 4h).')}
                        ${createFAQPuzzle('Reports als PDF/CSV?', 'Ja, monatliche oder quartalsweise Berichte sind je nach Paket inklusive.')}
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section id="cta-section" class="cta-section">
            <div class="container">
                <h2 class="section-title">Sie haben Interesse oder Fragen?</h2>
                <p class="section-subtitle">Nehmen Sie direkt Kontakt auf – oder fordern Sie Ihr Angebot an.</p>
                
                <div class="cta-cards-grid">
                    <div class="cta-card">
                        <p class="card-text">Sprechen Sie mit unserem Expertenteam von ALAB Energiesysteme.</p>
                        <a class="pill-btn" href="https://www.alabenergiesysteme.de/kontakt" target="_blank">
                            <span>Kontakt</span>
                            <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                    
                    <div class="cta-card">
                        <p class="card-text">Fordern Sie Ihr kostenfreies, maßgeschneidertes Angebot an.</p>
                        <a class="pill-btn" href="https://www.alabenergiesysteme.de/angebot-einholen" target="_blank">
                            <span>Angebot einholen</span>
                            <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
                
                <div class="confidence-bar">
                    <div class="fact-item">
                        <i class="fas fa-clock"></i>
                        <span>Antwort innerhalb von 24h</span>
                    </div>
                    <div class="fact-item">
                        <i class="fas fa-calendar-check"></i>
                        <span>Ø Inbetriebnahme < 6 Wochen</span>
                    </div>
                    <div class="fact-item">
                        <i class="fas fa-check-circle"></i>
                        <span>Kostenlose Ersteinschätzung</span>
                    </div>
                </div>
            </div>
        </section>

        <!-- Partners -->
        <section id="partners" class="partners-section">
            <div class="container">
                <div class="partners-content">
                    <span>Wir verbauen u.a.:</span>
                    <div class="partners-chips">
                        ${['Trina', 'JA Solar', 'Huawei', 'Sungrow', 'SMA', 'BYD', 'K2 Systems'].map(p => 
                            `<span class="partner-chip">${p}</span>`
                        ).join('')}
                    </div>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer id="footer" class="site-footer">
            <div class="container">
                <div class="footer-content">
                    <p>© ${new Date().getFullYear()} ALAB Energiesysteme. Alle Rechte vorbehalten.</p>
                    <div class="footer-links">
                        <a href="https://www.alabenergiesysteme.de/impressum" target="_blank">Impressum</a>
                        <a href="https://www.alabenergiesysteme.de/datenschutz" target="_blank">Datenschutz</a>
                    </div>
                </div>
            </div>
        </footer>
    `;
    
    appContainer.innerHTML = htmlContent;
}

// Helper function for Hero Slides (Large Image, Small Text)
function createHeroSlideNew(badge, title, subtitle, desc, link, image) {
    return `
        <div class="swiper-slide">
            <div class="hero-slide-new">
                <div class="hero-image-large">
                    <img src="${image}" alt="${title}">
                    <div class="image-overlay-text">
                        <span class="badge-small">${badge}</span>
                        <h3>${title} <span>${subtitle}</span></h3>
                        <p>${desc}</p>
                    </div>
                </div>
                <a href="${link}" class="hero-link" target="_blank">Start →</a>
            </div>
        </div>
    `;
}

// Helper function for Benefit Slides (3D Swiper)
function createBenefitSlide(title, desc, icon, features) {
    return `
        <div class="swiper-slide">
            <div class="benefit-card">
                <div class="card-icon">${icon}</div>
                <h3>${title}</h3>
                <p>${desc}</p>
                <ul>
                    ${features.map(f => `<li>✓ ${f}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;
}

// Helper for Review Cards
function createReviewCard(text, region) {
    return `
        <div class="swiper-slide">
            <div class="review-card">
                <div class="stars">★★★★★</div>
                <p>"${text}"</p>
                <div class="author">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>Region: ${region}</span>
                </div>
            </div>
        </div>
    `;
}

// Helper for FAQ Puzzle Items
function createFAQPuzzle(question, answer) {
    return `
        <div class="faq-item-puzzle">
            <div class="faq-question-puzzle">
                <h3>${question}</h3>
                <span class="faq-toggle">▼</span>
            </div>
            <div class="faq-answer-puzzle">
                <p>${answer}</p>
            </div>
        </div>
    `;
}

// Core initialization (optimized)
function initializeCore() {
    // Initialize Swipers
    new Swiper('.hero-swiper', {
        effect: 'coverflow',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        coverflowEffect: {
            rotate: 30,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
        },
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });
    
    // Benefits Swiper
    new Swiper('.benefits-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
        },
    });
    
    // Reviews Swiper
    new Swiper('.reviews-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
        },
    });
    
    // Initialize Section 2 Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('show'));
            
            btn.classList.add('active');
            const panel = document.querySelector(btn.dataset.panel);
            if (panel) panel.classList.add('show');
        });
    });
    
    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item-puzzle');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question-puzzle');
        const answer = item.querySelector('.faq-answer-puzzle');
        const toggle = item.querySelector('.faq-toggle');
        
        question.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');
            
            // Close all
            faqItems.forEach(faq => {
                faq.classList.remove('active');
                faq.querySelector('.faq-answer-puzzle').style.maxHeight = '0';
                faq.querySelector('.faq-toggle').textContent = '▼';
            });
            
            // Open clicked
            if (!isOpen) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
                toggle.textContent = '▲';
            }
        });
    });
    
    // Header scroll
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.site-header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Lazy load AOS if needed
if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 800,
        once: true
    });
}
