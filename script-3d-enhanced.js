// ALAB 3D Enhanced JavaScript - SEO Optimized & Performance Focused

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 ALAB Photovoltaik Mindelheim - Website Loading...');
    
    // SEO-friendly content loading
    loadSEOOptimizedContent();
    
    // Initialize after DOM ready
    setTimeout(() => {
        initializeEnhanced3D();
        startContinuousReviews();
    }, 100);
});

// Load SEO-optimized content
function loadSEOOptimizedContent() {
    const appContainer = document.getElementById('app-container');
    
    const htmlContent = `
        <!-- Header with SEO-optimized navigation -->
        <header class="site-header" id="header" role="banner">
            <div class="header-container">
                <div class="logo-container">
                    <a href="/" aria-label="ALAB Energiesysteme Startseite">
                        <img src="https://static.wixstatic.com/media/cac2b9_62e2dd76694e43c3810467fa4e633c6c~mv2.png" 
                             alt="ALAB Energiesysteme Logo - Photovoltaik Mindelheim" 
                             width="180" height="45">
                    </a>
                </div>

                <nav class="main-navigation" role="navigation" aria-label="Hauptnavigation">
                    <ul>
                        <li class="has-megamenu">
                            <a href="#photovoltaik" aria-haspopup="true">Photovoltaik-Systeme</a>
                            <div class="mega-menu" role="menu" aria-label="Photovoltaik Untermenü">
                                ${createMenuItem('PV-Gewerbe Mindelheim', 'Photovoltaik für Unternehmen im Raum Mindelheim', 
                                    'https://static.wixstatic.com/media/cac2b9_493bb2e306024e85848ba5ab5a484e4a~mv2.jpeg',
                                    'https://www.alabenergiesysteme.de/gewerbliche-loesungen')}
                                ${createMenuItem('PV-Privat Unterallgäu', 'Solaranlagen für Privathaushalte in Mindelheim', 
                                    'https://static.wixstatic.com/media/cac2b9_f3dd33c675904fe68c45c728fa9df2dc~mv2.jpeg',
                                    'https://www.alabenergiesysteme.de/privatehaushalte')}
                                ${createMenuItem('Freiflächen Bayern', 'PV-Freiflächenanlagen im Allgäu', 
                                    'https://static.wixstatic.com/media/cac2b9_e895fac57c534346aa59c9bffb9f0513~mv2.jpeg',
                                    'https://www.alabenergiesysteme.de/freiflaechen')}
                            </div>
                        </li>
                        <li class="has-megamenu">
                            <a href="#service" aria-haspopup="true">Service & Wartung</a>
                            <div class="mega-menu" role="menu">
                                ${createMenuItem('Montage', 'Professionelle PV-Montage in Mindelheim', 
                                    'https://static.wixstatic.com/media/cac2b9_2a11ddecdc084f738eed4bb2225e907d~mv2.jpeg',
                                    'https://www.alabenergiesysteme.de/montage')}
                                ${createMenuItem('Wartung', 'PV-Wartung & Instandhaltung', 
                                    'https://static.wixstatic.com/media/cac2b9_e34f302a6aef43e78346330231afc159~mv2.jpeg',
                                    'https://www.alabenergiesysteme.de/wartung')}
                            </div>
                        </li>
                        <li><a href="https://www.alabenergiesysteme.de/kontakt">Kontakt Mindelheim</a></li>
                    </ul>
                </nav>

                <div class="header-actions">
                    <a href="tel:+498261XXXXX" class="cta-phone" aria-label="Anrufen">
                        <i class="fas fa-phone"></i>
                        <span>08261-XXX</span>
                    </a>
                    <a href="https://www.alabenergiesysteme.de/angebot" class="cta-header">
                        Angebot einholen →
                    </a>
                </div>
            </div>
        </header>

        <main id="main-content" role="main">
            <!-- Hero Section - Enhanced 3D -->
            <section class="hero-3d-section" aria-label="Photovoltaik Lösungen">
                <div class="hero-3d-bg">
                    ${create3DElements()}
                </div>
                
                <div class="container">
                    <h1 class="seo-h1">Photovoltaik Mindelheim - ALAB Energiesysteme Ingenieurbüro</h1>
                    
                    <div class="swiper hero-3d-swiper">
                        <div class="swiper-wrapper">
                            ${createHero3DCard('B2B PHOTOVOLTAIK', 'Gewerbliche Solaranlagen', 'in Mindelheim & Unterallgäu',
                                'Maßgeschneiderte Photovoltaik-Lösungen für Unternehmen in Mindelheim. Reduzieren Sie Energiekosten um bis zu 70%.',
                                'https://static.wixstatic.com/media/cac2b9_493bb2e306024e85848ba5ab5a484e4a~mv2.jpeg')}
                            ${createHero3DCard('PRIVAT PV-ANLAGEN', 'Solarstrom für Ihr Zuhause', 'Eigenheim-Lösungen',
                                'Werden Sie unabhängig mit Photovoltaik. Komplettlösungen für Privathaushalte im Raum Mindelheim.',
                                'https://static.wixstatic.com/media/cac2b9_f3dd33c675904fe68c45c728fa9df2dc~mv2.jpeg')}
                            ${createHero3DCard('FREIFLÄCHEN-PV', 'Solarparks & Großanlagen', 'für Investoren',
                                'Professionelle Planung und Umsetzung von PV-Freiflächenanlagen im Allgäu und ganz Bayern.',
                                'https://static.wixstatic.com/media/cac2b9_e895fac57c534346aa59c9bffb9f0513~mv2.jpeg')}
                        </div>
                        <div class="swiper-button-prev"><i class="fas fa-chevron-left"></i></div>
                        <div class="swiper-button-next"><i class="fas fa-chevron-right"></i></div>
                        <div class="swiper-pagination"></div>
                    </div>
                </div>
            </section>

            <!-- Section 2 - Redesigned -->
            <section class="hero-content-section" aria-label="Über ALAB Energiesysteme">
                <div class="hero-content-grid">
                    <div class="media-showcase-3d">
                        <div class="showcase-frame">
                            <img src="https://static.wixstatic.com/media/cac2b9_dc5ea3e6be6e4ed49996f1a861d14d35~mv2.jpeg" 
                                 alt="Photovoltaikanlage Installation Mindelheim" 
                                 class="showcase-image"
                                 loading="lazy">
                            <div class="showcase-overlay">
                                <h3>Photovoltaik-Expertise seit 1994</h3>
                                <p>Über 3.000 realisierte Projekte im Raum Mindelheim</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="content-elegant">
                        <span class="content-badge">INGENIEURBÜRO</span>
                        <h2 class="content-title">Photovoltaik mit <span>Weitblick</span></h2>
                        <p class="content-description">
                            Als führendes Ingenieurbüro für Photovoltaik in Mindelheim und dem Unterallgäu 
                            bieten wir maßgeschneiderte Solarlösungen für jeden Bedarf. Von der Planung bis 
                            zur Inbetriebnahme – alles aus einer Hand.
                        </p>
                        
                        <div class="feature-grid">
                            ${createFeature3D('chart-line', 'Wirtschaftlichkeit', 'ROI in 6-8 Jahren')}
                            ${createFeature3D('shield-alt', 'Sicherheit', 'TÜV-zertifiziert')}
                            ${createFeature3D('leaf', 'Nachhaltigkeit', 'CO₂-neutral')}
                            ${createFeature3D('tools', 'Full-Service', 'Wartung inklusive')}
                        </div>
                        
                        <div class="cta-row">
                            <a href="https://www.alabenergiesysteme.de/beratung" class="btn-3d primary">
                                Kostenlose Beratung →
                            </a>
                            <a href="tel:+498261XXXXX" class="btn-3d secondary">
                                <i class="fas fa-phone"></i> Direkt anrufen
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Benefits - True 3D Swiper Cards -->
            <section class="benefits-3d-section" aria-label="Unsere Leistungen">
                <div class="container">
                    <div class="section-header">
                        <span class="section-badge">LEISTUNGEN</span>
                        <h2 class="section-title">Alles aus einer Hand - Ihr Photovoltaik-Partner in Mindelheim</h2>
                    </div>
                    
                    <div class="swiper benefits-3d-swiper">
                        <div class="swiper-wrapper">
                            ${createBenefit3DCard('📊', 'Wirtschaftlichkeitsberechnung', 
                                'Detaillierte Analyse Ihrer PV-Investition mit garantierter Renditeberechnung',
                                ['ROI-Kalkulation', 'Förderberatung', 'Finanzierungsoptionen', 'Steuervorteile'])}
                            ${createBenefit3DCard('🏗️', 'Technische Planung', 
                                '3D-Simulation und professionelle Auslegung Ihrer Photovoltaikanlage',
                                ['3D-Dachlayout', 'Verschattungsanalyse', 'String-Planung', 'Ertragsprognose'])}
                            ${createBenefit3DCard('⚡', 'Montage & Installation', 
                                'Fachgerechte Installation durch zertifizierte Elektromeister aus Mindelheim',
                                ['DC/AC-Installation', 'Netzanschluss', 'Blitzschutz', 'Inbetriebnahme'])}
                            ${createBenefit3DCard('🔧', 'Service & Wartung', 
                                'Langfristige Betreuung Ihrer PV-Anlage für maximale Erträge',
                                ['24/7 Monitoring', 'Wartungsverträge', 'Störungsbehebung', 'Reinigung'])}
                        </div>
                        <div class="swiper-button-prev"><i class="fas fa-chevron-left"></i></div>
                        <div class="swiper-button-next"><i class="fas fa-chevron-right"></i></div>
                    </div>
                </div>
            </section>

            <!-- Reviews - Continuous Loop -->
            <section class="reviews-continuous" aria-label="Kundenbewertungen">
                <div class="container">
                    <h2 class="section-title">Was unsere Kunden in Mindelheim sagen</h2>
                    <div class="reviews-marquee">
                        <div class="reviews-track" id="reviews-track">
                            <!-- Reviews will be duplicated for continuous loop -->
                        </div>
                    </div>
                </div>
            </section>

            <!-- FAQ Section -->
            <section class="faq-enhanced" id="faq" aria-label="Häufige Fragen">
                <div class="faq-container">
                    <h2 class="faq-title">Häufige Fragen zu Photovoltaik in Mindelheim</h2>
                    
                    <div class="faq-puzzle-container">
                        <div class="puzzle-3d">
                            <div class="puzzle-wrapper">
                                <div class="puzzle-piece-3d">?</div>
                                <div class="puzzle-piece-3d">i</div>
                                <div class="puzzle-piece-3d">!</div>
                            </div>
                            <div class="puzzle-info">
                                <h3>Wir haben Antworten</h3>
                                <p>Auf alle Ihre Fragen zu Photovoltaik</p>
                            </div>
                        </div>
                        
                        <div class="faq-items-3d">
                            ${createFAQ3D('Wie lange dauert die Installation einer PV-Anlage in Mindelheim?',
                                'Die Installation dauert in der Regel 1-3 Tage für Privathaushalte und 1-2 Wochen für gewerbliche Anlagen. Als lokales Unternehmen in Mindelheim garantieren wir kurze Anfahrtswege und schnelle Umsetzung.')}
                            ${createFAQ3D('Welche Förderungen gibt es für Photovoltaik in Bayern?',
                                'Bayern bietet verschiedene Förderprogramme: KfW-Kredite, BAFA-Zuschüsse und das 10.000-Häuser-Programm. Wir beraten Sie gerne zu allen verfügbaren Förderungen im Raum Mindelheim.')}
                            ${createFAQ3D('Lohnt sich Photovoltaik in Mindelheim?',
                                'Ja! Mit durchschnittlich 1.700 Sonnenstunden pro Jahr ist Mindelheim ideal für Photovoltaik. Die Amortisation erfolgt meist nach 6-8 Jahren.')}
                            ${createFAQ3D('Bietet ALAB auch Stromspeicher an?',
                                'Selbstverständlich! Wir installieren moderne Batteriespeicher von BYD, Sonnen und Tesla. So nutzen Sie Ihren Solarstrom auch nachts.')}
                        </div>
                    </div>
                </div>
            </section>

            <!-- CTA Section -->
            <section class="cta-modern" aria-label="Kontakt aufnehmen">
                <div class="container">
                    <h2 class="cta-title">Bereit für Ihre eigene Photovoltaikanlage?</h2>
                    <p class="cta-subtitle">Kontaktieren Sie uns für eine kostenlose Beratung in Mindelheim</p>
                    
                    <div class="cta-buttons">
                        <a href="https://www.alabenergiesysteme.de/angebot" class="cta-btn-3d">
                            <i class="fas fa-solar-panel"></i>
                            Kostenloses Angebot
                        </a>
                        <a href="tel:+498261XXXXX" class="cta-btn-3d secondary">
                            <i class="fas fa-phone"></i>
                            08261-XXXXX
                        </a>
                    </div>
                    
                    <div class="trust-badges">
                        <span>✓ TÜV-zertifiziert</span>
                        <span>✓ 30 Jahre Erfahrung</span>
                        <span>✓ Über 3.000 Anlagen</span>
                        <span>✓ Lokaler Partner</span>
                    </div>
                </div>
            </section>
        </main>

        <!-- Footer with Local SEO -->
        <footer class="site-footer" role="contentinfo">
            <div class="footer-grid">
                <div class="footer-brand">
                    <h3>ALAB Energiesysteme GmbH</h3>
                    <p>Ihr Photovoltaik-Spezialist in Mindelheim</p>
                    <address>
                        87719 Mindelheim, Bayern<br>
                        Tel: 08261-XXXXX<br>
                        E-Mail: info@alabenergiesysteme.de
                    </address>
                </div>
                
                <div class="footer-column">
                    <h4>Photovoltaik</h4>
                    <ul>
                        <li><a href="/gewerbe">PV für Gewerbe</a></li>
                        <li><a href="/privat">PV für Privat</a></li>
                        <li><a href="/freiflaechen">Freiflächenanlagen</a></li>
                    </ul>
                </div>
                
                <div class="footer-column">
                    <h4>Service-Gebiete</h4>
                    <ul>
                        <li><a href="/mindelheim">Mindelheim</a></li>
                        <li><a href="/unterallgaeu">Unterallgäu</a></li>
                        <li><a href="/memmingen">Memmingen</a></li>
                        <li><a href="/kaufbeuren">Kaufbeuren</a></li>
                    </ul>
                </div>
                
                <div class="footer-column">
                    <h4>Rechtliches</h4>
                    <ul>
                        <li><a href="/impressum">Impressum</a></li>
                        <li><a href="/datenschutz">Datenschutz</a></li>
                        <li><a href="/agb">AGB</a></li>
                    </ul>
                </div>
            </div>
            
            <div class="footer-bottom">
                <p>© 2024 ALAB Energiesysteme GmbH - Photovoltaik Mindelheim | Alle Rechte vorbehalten</p>
            </div>
        </footer>
    `;
    
    appContainer.innerHTML = htmlContent;
}

// Helper Functions
function createMenuItem(title, desc, img, link) {
    return `
        <a href="${link}" class="menu-item" role="menuitem">
            <img class="menu-thumb" src="${img}" alt="${title}" loading="lazy">
            <div class="menu-content">
                <strong>${title}</strong>
                <p>${desc}</p>
            </div>
        </a>
    `;
}

function create3DElements() {
    return `
        <div class="floating-3d-element">
            <div class="cube-3d">
                <div class="cube-face front"><i class="fas fa-solar-panel"></i></div>
                <div class="cube-face back"><i class="fas fa-sun"></i></div>
                <div class="cube-face right"><i class="fas fa-bolt"></i></div>
                <div class="cube-face left"><i class="fas fa-leaf"></i></div>
                <div class="cube-face top"><i class="fas fa-chart-line"></i></div>
                <div class="cube-face bottom"><i class="fas fa-euro-sign"></i></div>
            </div>
        </div>
        <div class="floating-3d-element">
            <div class="cube-3d">
                <div class="cube-face front">PV</div>
                <div class="cube-face back">87719</div>
                <div class="cube-face right">ALAB</div>
                <div class="cube-face left">Solar</div>
                <div class="cube-face top">Energie</div>
                <div class="cube-face bottom">Bayern</div>
            </div>
        </div>
    `;
}

function createHero3DCard(badge, title, subtitle, desc, img) {
    return `
        <div class="swiper-slide">
            <div class="hero-card-3d">
                <div class="card-3d-front">
                    <div class="card-3d-image">
                        <img src="${img}" alt="${title}" loading="lazy">
                    </div>
                    <div class="card-3d-content">
                        <span class="card-badge-3d">${badge}</span>
                        <h3 class="card-title-3d">${title}</h3>
                        <p class="card-subtitle-3d">${subtitle}</p>
                        <p class="card-description-3d">${desc}</p>
                    </div>
                    <a href="#kontakt" class="card-cta-3d">Jetzt anfragen →</a>
                </div>
            </div>
        </div>
    `;
}

function createFeature3D(icon, title, text) {
    return `
        <div class="feature-item-3d">
            <div class="feature-icon">
                <i class="fas fa-${icon}"></i>
            </div>
            <h4 class="feature-title">${title}</h4>
            <p class="feature-text">${text}</p>
        </div>
    `;
}

function createBenefit3DCard(icon, title, desc, features) {
    return `
        <div class="swiper-slide">
            <div class="benefit-card-3d">
                <div class="benefit-front">
                    <div class="benefit-icon-3d">${icon}</div>
                    <h3 class="benefit-title-3d">${title}</h3>
                    <p class="benefit-desc-3d">${desc}</p>
                    <span class="flip-hint">Karte umdrehen →</span>
                </div>
                <div class="benefit-back">
                    <h3 class="benefit-title-3d">Unsere Leistungen</h3>
                    <ul class="benefit-features">
                        ${features.map(f => `<li>${f}</li>`).join('')}
                    </ul>
                    <a href="#kontakt" class="benefit-cta">Mehr erfahren →</a>
                </div>
            </div>
        </div>
    `;
}

function createFAQ3D(question, answer) {
    return `
        <div class="faq-item-3d">
            <div class="faq-question-3d">
                <span class="faq-q-text">${question}</span>
                <span class="faq-toggle-3d">▼</span>
            </div>
            <div class="faq-answer-3d">
                <p class="faq-a-text">${answer}</p>
            </div>
        </div>
    `;
}

// Initialize Enhanced 3D Features
function initializeEnhanced3D() {
    // Hero 3D Swiper
    new Swiper('.hero-3d-swiper', {
        effect: 'coverflow',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        coverflowEffect: {
            rotate: 50,
            stretch: 0,
            depth: 200,
            modifier: 1,
            slideShadows: true,
        },
        loop: true,
        autoplay: {
            delay: 5000,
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
    
    // Benefits 3D Swiper - Max 2 cards visible
    new Swiper('.benefits-3d-swiper', {
        slidesPerView: 1,
        spaceBetween: 40,
        centeredSlides: true,
        loop: true,
        effect: 'coverflow',
        coverflowEffect: {
            rotate: 30,
            stretch: 100,
            depth: 200,
            modifier: 1,
            slideShadows: true,
        },
        navigation: {
            nextEl: '.benefits-3d-swiper .swiper-button-next',
            prevEl: '.benefits-3d-swiper .swiper-button-prev',
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
                spaceBetween: 50,
            },
        },
    });
    
    // FAQ Accordion
    document.querySelectorAll('.faq-item-3d').forEach(item => {
        item.querySelector('.faq-question-3d').addEventListener('click', () => {
            item.classList.toggle('active');
        });
    });
    
    // Header Scroll Effect
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.site-header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Continuous Reviews Loop
function startContinuousReviews() {
    const reviews = [
        { text: 'Hervorragende Beratung und schnelle Installation. ALAB ist der beste PV-Partner in Mindelheim!', location: 'Mindelheim', rating: 5 },
        { text: 'Unsere Stromkosten haben sich um 70% reduziert. Danke ALAB!', location: 'Bad Wörishofen', rating: 5 },
        { text: 'Professionelle Planung und termingerechte Ausführung. Sehr empfehlenswert!', location: 'Unterallgäu', rating: 5 },
        { text: 'Top Service auch nach der Installation. Das Monitoring funktioniert einwandfrei.', location: 'Memmingen', rating: 5 },
        { text: 'Faire Preise und kompetente Beratung. Würde wieder mit ALAB arbeiten.', location: 'Türkheim', rating: 5 },
        { text: 'Die PV-Anlage läuft seit 2 Jahren störungsfrei. Sehr zufrieden!', location: 'Kaufbeuren', rating: 5 }
    ];
    
    const track = document.getElementById('reviews-track');
    if (!track) return;
    
    // Create review cards and duplicate for seamless loop
    const reviewsHTML = reviews.map(r => `
        <div class="review-card-3d">
            <div class="review-stars">${'★'.repeat(r.rating)}</div>
            <p class="review-text">"${r.text}"</p>
            <div class="review-author">
                <i class="fas fa-map-marker-alt"></i>
                <span class="review-location">${r.location}</span>
            </div>
        </div>
    `).join('');
    
    // Duplicate for continuous effect
    track.innerHTML = reviewsHTML + reviewsHTML;
}

// SEO Performance Monitoring
if (typeof gtag !== 'undefined') {
    gtag('event', 'page_view', {
        page_title: 'Photovoltaik Mindelheim - ALAB Energiesysteme',
        page_location: window.location.href,
        page_path: window.location.pathname
    });
}
