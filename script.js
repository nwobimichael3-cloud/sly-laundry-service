:root {
    --primary: #1677d2;
    --primary-dark: #0759a8;
    --secondary: #eaf5ff;
    --dark: #142b40;
    --text: #627487;
    --white: #ffffff;
    --border: #e4edf5;
    --radius: 18px;
    --shadow: 0 15px 45px rgba(24, 70, 110, 0.09);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

body {
    font-family: 'DM Sans', sans-serif;
    color: var(--dark);
    background: var(--white);
    line-height: 1.7;
}

a {
    text-decoration: none;
    color: inherit;
}

button, input, textarea, select {
    font: inherit;
}

button, a {
    -webkit-tap-highlight-color: transparent;
}

/* HEADER */

.header {
    width: 100%;
    min-height: 82px;
    padding: 0 7%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: rgba(255,255,255,0.96);
    position: sticky;
    top: 0;
    z-index: 1000;
    border-bottom: 1px solid var(--border);
}

.logo {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 19px;
    font-weight: 800;
    letter-spacing: -0.7px;
}

.logo-icon {
    width: 43px;
    height: 43px;
    display: grid;
    place-items: center;
    border-radius: 13px;
    background: var(--primary);
    color: white;
    font-family: 'Playfair Display', serif;
    font-size: 25px;
}

.logo small {
    display: block;
    font-size: 9px;
    letter-spacing: 2px;
    color: var(--text);
    line-height: 1.3;
}

.nav {
    display: flex;
    gap: 30px;
    align-items: center;
}

.nav a {
    font-size: 13px;
    font-weight: 600;
    color: #526579;
    transition: .25s;
}

.nav a:hover {
    color: var(--primary);
}

.header-btn, .primary-btn {
    background: var(--primary);
    color: white;
    padding: 13px 22px;
    border-radius: 9px;
    font-size: 13px;
    font-weight: 700;
    transition: .3s;
}

.header-btn:hover, .primary-btn:hover {
    background: var(--primary-dark);
    transform: translateY(-2px);
}

.menu-toggle {
    display: none;
    border: none;
    background: none;
    font-size: 26px;
    cursor: pointer;
    color: var(--dark);
}

/* HERO */

.hero {
    padding: 95px 8%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 65px;
    align-items: center;
    background: linear-gradient(110deg, #f5faff, #ffffff);
}

.hero-content {
    max-width: 600px;
}

.eyebrow {
    display: inline-block;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 2px;
    color: var(--primary);
    margin-bottom: 17px;
}

.hero h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(43px, 5.3vw, 68px);
    line-height: 1.13;
    letter-spacing: -2px;
    margin-bottom: 23px;
}

.hero h1 span, .section-heading h2 span,
.why-content h2 span, .booking-intro h2 span,
.contact-section h2 span {
    color: var(--primary);
}

.hero-content > p {
    max-width: 480px;
    font-size: 15px;
    color: var(--text);
    margin-bottom: 30px;
}

.hero-actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
}

.secondary-btn {
    border: 1px solid var(--border);
    padding: 12px 21px;
    border-radius: 9px;
    font-size: 13px;
    font-weight: 700;
    transition: .3s;
}

.secondary-btn:hover {
    background: var(--secondary);
}

.hero-trust {
    display: flex;
    flex-wrap: wrap;
    gap: 17px;
    margin-top: 38px;
}

.hero-trust span {
    font-size: 11px;
    font-weight: 600;
    color: var(--text);
}

.hero-trust span::first-letter {
    color: var(--primary);
}

.hero-image {
    position: relative;
    min-width: 0;
}

.hero-image > img {
    width: 100%;
    height: 460px;
    object-fit: cover;
    border-radius: 25px;
    box-shadow: var(--shadow);
}

.floating-card {
    position: absolute;
    bottom: 25px;
    left: -35px;
    display: flex;
    gap: 12px;
    align-items: center;
    padding: 17px 21px;
    background: white;
    border-radius: 13px;
    box-shadow: var(--shadow);
}

.floating-icon {
    background: var(--secondary);
    color: var(--primary);
    width: 38px;
    height: 38px;
    display: grid;
    place-items: center;
    border-radius: 10px;
}

.floating-card strong, .floating-card small {
    display: block;
}

.floating-card strong {
    font-size: 12px;
}

.floating-card small {
    font-size: 10px;
    color: var(--text);
}

/* GENERAL SECTIONS */

.section {
    padding: 95px 8%;
}

.section-heading {
    text-align: center;
    max-width: 650px;
    margin: 0 auto 48px;
}

.section-heading h2,
.why-content h2,
.contact-section h2 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(30px, 4vw, 43px);
    line-height: 1.2;
    margin-bottom: 14px;
}

.section-heading p {
    color: var(--text);
    font-size: 14px;
}

/* SERVICES */

.services-section {
    background: white;
}

.service-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
}

.service-card {
    padding: 30px 23px;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    transition: .3s;
}

.service-card:hover {
    transform: translateY(-7px);
    box-shadow: var(--shadow);
    border-color: #b9ddff;
}

.service-icon {
    width: 55px;
    height: 55px;
    background: var(--secondary);
    border-radius: 14px;
    display: grid;
    place-items: center;
    font-size: 25px;
    margin-bottom: 22px;
}

.service-card h3 {
    font-size: 17px;
    margin-bottom: 10px;
}

.service-card p {
    font-size: 12px;
    color: var(--text);
}

/* WHY CHOOSE US */

.why-section {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 75px;
    align-items: center;
    padding: 95px 8%;
    background: #f5faff;
}

.why-image img {
    width: 100%;
    height: 430px;
    object-fit: cover;
    border-radius: 23px;
}

.why-content > p {
    font-size: 14px;
    color: var(--text);
    margin: 18px 0 28px;
}

.benefit {
    display: flex;
    gap: 15px;
    margin-bottom: 19px;
}

.benefit > span {
    width: 30px;
    height: 30px;
    flex-shrink: 0;
    background: #dff1ff;
    color: var(--primary);
    display: grid;
    place-items: center;
    border-radius: 50%;
    font-weight: 800;
}

.benefit strong {
    font-size: 14px;
}

.benefit p {
    font-size: 12px;
    color: var(--text);
}

/* PRICING */

.pricing-section {
    background: white;
}

.pricing-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 23px;
    max-width: 1050px;
    margin: auto;
}

.price-card {
    padding: 35px 28px;
    border: 1px solid var(--border);
    border-radius: 19px;
    position: relative;
    transition: .3s;
}

.price-card:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow);
}

.price-card h3 {
    font-size: 18px;
    margin-bottom: 15px;
}

.price {
    font-size: 32px;
    font-weight: 800;
    color: var(--primary);
    margin-bottom: 8px;
}

.price small {
    font-size: 12px;
    font-weight: 500;
    color: var(--text);
}

.price-card > p:not(.price) {
    color: var(--text);
    font-size: 12px;
    margin-bottom: 27px;
}

.price-btn {
    display: block;
    text-align: center;
    border: 1px solid var(--primary);
    color: var(--primary);
    padding: 11px;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 700;
    transition: .3s;
}

.price-btn:hover {
    background: var(--primary);
    color: white;
}

.featured {
    background: #f2f9ff;
    border: 2px solid var(--primary);
}

.popular {
    position: absolute;
    top: -13px;
    right: 20px;
    background: var(--primary);
    color: white;
    font-size: 9px;
    font-weight: 800;
    padding: 5px 13px;
    border-radius: 30px;
    letter-spacing: 1px;
}

.price-note {
    text-align: center;
    font-size: 11px;
    color: var(--text);
    margin-top: 25px;
}

/* BOOKING */

.booking-section {
    display: grid;
    grid-template-columns: .8fr 1.2fr;
    gap: 65px;
    align-items: start;
    padding: 95px 8%;
    background: #f2f8ff;
}

.booking-intro {
    position: sticky;
    top: 120px;
    padding-top: 25px;
}

.booking-intro h2 {
    font-family: 'Playfair Display', serif;
    font-size: 47px;
    line-height: 1.2;
    margin-bottom: 20px;
}

.booking-intro > p {
    color: var(--text);
    font-size: 14px;
}

.booking-points {
    margin-top: 35px;
}

.booking-points p {
    margin-bottom: 13px;
    color: #365c7e;
    font-size: 13px;
    font-weight: 600;
}

.booking-form {
    background: white;
    padding: 37px;
    border-radius: 20px;
    box-shadow: var(--shadow);
}

.booking-form h3 {
    font-size: 23px;
}

.booking-form > p {
    color: var(--text);
    font-size: 12px;
    margin-bottom: 28px;
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 17px;
}

.form-group {
    margin-bottom: 18px;
}

.form-group label {
    display: block;
    font-size: 12px;
    font-weight: 700;
    margin-bottom: 7px;
}

.form-group input,
.form-group select,
.form-group textarea,
.tracking-form input {
    width: 100%;
    padding: 13px 14px;
    border: 1px solid var(--border);
    border-radius: 8px;
    outline: none;
    background: #fbfdff;
    font-size: 12px;
    color: var(--dark);
    transition: .2s;
}

.form-group textarea {
    resize: vertical;
    min-height: 85px;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus,
.tracking-form input:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(22,119,210,.08);
}

.test-payment {
    padding: 14px;
    background: #fff9e9;
    border: 1px solid #f6e4b3;
    border-radius: 9px;
    margin-bottom: 20px;
}

.test-payment strong {
    font-size: 12px;
    color: #946400;
}

.test-payment p {
    color: #826d44;
    font-size: 11px;
    margin-top: 4px;
}

.submit-btn {
    width: 100%;
    border: none;
    background: var(--primary);
    color: white;
    padding: 15px;
    border-radius: 9px;
    font-size: 13px;
    font-weight: 800;
    cursor: pointer;
    transition: .3s;
}

.submit-btn:hover {
    background: var(--primary-dark);
}

/* TRACKING */

.tracking-section {
    text-align: center;
}

.tracking-form {
    max-width: 550px;
    margin: auto;
    display: flex;
    gap: 10px;
}

.tracking-form input {
    flex: 1;
    min-width: 0;
}

.tracking-form button {
    border: none;
    background: var(--primary);
    color: white;
    padding: 12px 20px;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
}

.tracking-result {
    max-width: 550px;
    margin: 25px auto 0;
    text-align: left;
}

.result-card {
    padding: 22px;
    background: #f4f9ff;
    border: 1px solid var(--border);
    border-radius: 13px;
}

.result-card h3 {
    margin-bottom: 10px;
}

.result-card p {
    font-size: 13px;
    color: var(--text);
    margin-bottom: 5px;
}

.status-badge {
    display: inline-block;
    background: #e5f4ff;
    color: var(--primary-dark);
    padding: 5px 12px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 800;
    margin-top: 10px;
}

.not-found {
    color: #c0392b;
    font-size: 13px;
    text-align: center;
}

/* CONTACT */

.contact-section {
    padding: 60px 8%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 30px;
    background: #edf6ff;
}

.contact-section h2 {
    font-size: 34px;
}

.contact-section p {
    color: var(--text);
    font-size: 13px;
}

/* FOOTER */

.footer {
    background: #112b43;
    color: white;
    padding: 55px 8% 25px;
    text-align: center;
}

.footer-logo {
    justify-content: center;
    display: inline-flex;
}

.footer-logo small {
    color: #b8c8d7;
}

.footer > p {
    color: #b7c8d9;
    font-size: 12px;
    margin-top: 15px;
}

.footer-links {
    display: flex;
    justify-content: center;
    gap: 25px;
    flex-wrap: wrap;
    margin: 30px 0;
}

.footer-links a {
    font-size: 12px;
    color: #d1dfeb;
}

.footer-links a:hover {
    color: white;
}

.footer .copyright {
    border-top: 1px solid #29445c;
    padding-top: 20px;
    margin-top: 25px;
}

.footer .test-label {
    color: #8cb8df;
    font-size: 10px;
}

/* RESPONSIVE DESIGN */

@media (max-width: 1000px) {
    .header {
        padding: 0 5%;
    }

    .nav {
        gap: 15px;
    }

    .nav a {
        font-size: 11px;
    }

    .hero, .why-section, .booking-section {
        gap: 35px;
        padding-left: 6%;
        padding-right: 6%;
    }

    .service-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 760px) {
    .header {
        min-height: 72px;
    }

    .header-btn {
        display: none;
    }

    .menu-toggle {
        display: block;
    }

    .nav {
        position: absolute;
        top: 71px;
        left: 0;
        right: 0;
        display: none;
        flex-direction: column;
        align-items: stretch;
        gap: 0;
        background: white;
        padding: 10px 6% 20px;
        border-bottom: 1px solid var(--border);
        box-shadow: 0 10px 20px rgba(0,0,0,.04);
    }

    .nav.active {
        display: flex;
    }

    .nav a {
        padding: 12px 0;
        font-size: 13px;
        border-bottom: 1px solid #f0f3f7;
    }

    .hero {
        grid-template-columns: 1fr;
        padding: 65px 6%;
        gap: 40px;
    }

    .hero h1 {
        font-size: 48px;
    }

    .hero-image > img {
        height: 340px;
    }

    .floating-card {
        left: 10px;
        bottom: 15px;
    }

    .section {
        padding: 70px 6%;
    }

    .why-section {
        grid-template-columns: 1fr;
        padding: 70px 6%;
    }

    .why-image img {
        height: 310px;
    }

    .pricing-grid {
        grid-template-columns: 1fr;
        gap: 25px;
    }

    .booking-section {
        grid-template-columns: 1fr;
        padding: 70px 6%;
    }

    .booking-intro {
        position: static;
        padding-top: 0;
    }

    .booking-intro h2 {
        font-size: 39px;
    }

    .booking-form {
        padding: 25px 20px;
    }

    .contact-section {
        flex-direction: column;
        align-items: flex-start;
        padding: 55px 6%;
    }
}

@media (max-width: 480px) {
    .logo {
        font-size: 16px;
    }

    .logo-icon {
        width: 38px;
        height: 38px;
    }

    .hero h1 {
        font-size: 42px;
    }

    .hero-trust {
        gap: 10px;
    }

    .hero-trust span {
        font-size: 10px;
    }

    .service-grid {
        grid-template-columns: 1fr;
    }

    .form-row {
        grid-template-columns: 1fr;
        gap: 0;
    }

    .tracking-form {
        flex-direction: column;
    }

    .tracking-form button {
        padding: 14px;
    }

    .footer-links {
        gap: 15px;
    }
      }
