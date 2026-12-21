/* =========================================================
	NEXORA PRESS — RESPONSIVE CSS
========================================================= */

/* =========================================================
	LARGE TABLET / SMALL DESKTOP
========================================================= */

@media (max-width: 1199px) {
	.container {
		width: min(100% - 48px, 1100px);
	}

	.nav-inner {
		min-height: 78px;
	}

	.nav-links {
		gap: 25px;
	}

	.nav-links a {
		font-size: 12px;
	}

	.hero {
		min-height: 610px;
	}

	.hero-content {
		padding: 65px 0 90px;
	}

	.hero h1 {
		font-size: 50px;
		max-width: 620px;
	}

	.section {
		padding: 90px 0;
	}

	.section-head h2 {
		font-size: 44px;
	}

	.books-section {
		padding: 95px 0 105px;
	}

	.books-track {
		gap: 24px;
	}

	.books-track .book-card {
		flex-basis: calc((100% - 72px) / 4);
	}

	.catalog-signature-head {
		gap: 35px;
	}

	.catalog-heading-main h2 {
		font-size: 44px;
	}

	.catalog-search {
		width: 240px;
	}

	.catalog-sort {
		width: 145px;
	}

	.catalog-grid {
		gap: 50px 20px;
	}

	.about-strip {
		padding: 95px 0;
	}

	.about-grid {
		gap: 60px;
	}

	.about-grid h2 {
		font-size: 52px;
	}

	.about-card {
		padding: 40px;
	}

	.service-grid {
		gap: 22px;
	}

	.service {
		padding: 32px 28px;
	}

	.quote {
		padding: 105px 0;
	}

	.quote blockquote {
		font-size: 48px;
	}

	.newsletter {
		padding: 52px;
		gap: 45px;
	}

	.footer-grid {
		gap: 38px;
	}

	.editorial-dark-grid,
	.publish-inner,
	.about-intro-grid,
	.about-philosophy-grid,
	.about-author-inner,
	.services-intro-grid,
	.services-approach-grid,
	.services-author-inner {
		gap: 70px;
	}

	.editorial-dark-content h2,
	.publish-heading h2,
	.about-intro-heading h2,
	.about-philosophy-content h2,
	.services-approach-content h2 {
		font-size: 46px;
	}

	.about-author-heading h2,
	.services-author-heading h2 {
		font-size: 46px;
	}

	.contact-grid {
		gap: 70px;
	}

	.contact-info h2 {
		font-size: 46px;
	}

	.contact-form-wrap {
		padding: 38px;
	}

	.contact-note {
		padding: 48px;
	}
}

/* =========================================================
	TABLET
========================================================= */

@media (max-width: 991px) {
	.container {
		width: min(100% - 40px, 760px);
	}

	.topbar {
		font-size: 10px;
	}

	.nav-inner {
		position: relative;
		min-height: 74px;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.nav-links .nav-cta {
		width: 40%;
		margin: 10px 0;
		justify-content: center;
	}

	.menu-btn {
		display: flex !important;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 5px;
		flex: 0 0 42px;
		width: 42px;
		height: 42px;
		margin-left: auto;
		padding: 0;
		border: 0;
		background: transparent;
		cursor: pointer;
		position: relative;
		z-index: 120;
		appearance: none;
		-webkit-appearance: none;
	}

	.menu-btn span {
		display: block !important;
		width: 24px;
		height: 2px;
		margin: 0;
		background: var(--navy);
		border-radius: 2px;
		transition: transform .25s ease, opacity .25s ease;
	}

	.menu-btn.active span:nth-child(1) {
		transform: translateY(7px) rotate(45deg);
	}

	.menu-btn.active span:nth-child(2) {
		opacity: 0;
	}

	.menu-btn.active span:nth-child(3) {
		transform: translateY(-7px) rotate(-45deg);
	}

	.nav-links {
		position: absolute;
		top: 100%;
		left: 0;
		right: 0;
		display: flex;
		flex-direction: column;
		align-items: stretch;
		gap: 0;
		padding: 15px 20px 20px;
		background: #fff;
		border-top: 1px solid rgba(7, 20, 38, .1);
		box-shadow: 0 10px 25px rgba(0, 0, 0, .12);
		opacity: 0;
		visibility: hidden;
		transform: translateY(-8px);
		pointer-events: none;
		transition: opacity .25s ease, visibility .25s ease, transform .25s ease;
		z-index: 110;
	}

	.nav-links.active {
		opacity: 1;
		visibility: visible;
		transform: translateY(0);
		pointer-events: auto;
	}

	.nav-links a {
		display: flex;
		align-items: center;
		width: 100%;
		min-height: 46px;
		padding: 12px 5px;
		border-bottom: 1px solid rgba(7, 20, 38, .07);
		font-size: 12px;
	}

	.nav-links a:last-child {
		border-bottom: 0;
	}

	.nav-links a::after {
		display: none;
	}

	.hero {
		min-height: 570px;
	}

	.hero-content {
		padding: 55px 0 80px;
	}

	.hero h1 {
		font-size: 46px;
		max-width: 570px;
	}

	.hero p {
		max-width: 470px;
		font-size: 14px;
	}

	.hero-controls {
		bottom: 28px;
	}

	.section {
		padding: 80px 0;
	}

	.section-head h2 {
		font-size: 40px;
	}

	.books-section {
		padding: 85px 0 95px;
	}

	.books-track {
		gap: 22px;
	}

	.books-track .book-card {
		flex-basis: calc((100% - 44px) / 3);
	}

	.cover {
		height: 320px;
	}

	.catalog-signature-head {
		display: flex;
		flex-direction: column;
		align-items: stretch;
		gap: 28px;
	}

	.catalog-heading-main h2 {
		font-size: 42px;
	}

	.catalog-signature-toolbar {
		width: 100%;
		align-items: flex-end;
	}

	.catalog-search {
		flex: 1;
		width: auto;
	}

	.catalog-sort {
		width: 170px;
	}

	.catalog-grid {
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 48px 22px;
	}

	.about-strip {
		padding: 85px 0;
	}

	.about-grid {
		grid-template-columns: 1fr;
		gap: 45px;
	}

	.about-grid h2 {
		font-size: 48px;
		max-width: 650px;
	}

	.about-card {
		max-width: 680px;
	}

	.services-section {
		padding: 90px 0 100px;
	}

	.service-grid {
		grid-template-columns: repeat(2, 1fr);
	}

	.service:last-child {
		grid-column: 1 / -1;
	}

	.quote {
		padding: 90px 0;
	}

	.quote blockquote {
		max-width: 720px;
		font-size: 42px;
	}

	.newsletter {
		flex-direction: column;
		align-items: flex-start;
		gap: 32px;
		padding: 45px;
	}

	.newsletter-content {
		max-width: 620px;
	}

	.newsletter h2 {
		font-size: 42px;
	}

	.newsletter-action {
		width: 100%;
		flex-basis: auto;
		max-width: 620px;
	}

	.footer-grid {
		grid-template-columns: repeat(2, 1fr);
		row-gap: 50px;
	}

	.footer-brand {
		max-width: 340px;
	}

	.editorial-dark-grid,
	.publish-inner,
	.about-intro-grid,
	.about-philosophy-grid,
	.about-author-inner,
	.services-intro-grid,
	.services-approach-grid,
	.services-author-inner {
		grid-template-columns: 1fr;
		gap: 55px;
	}

	.books-editorial-dark,
	.books-publish-section,
	.about-intro-section,
	.about-philosophy-section,
	.about-author-section,
	.services-intro-section,
	.services-approach-section,
	.services-author-section {
		padding: 85px 0;
	}

	.editorial-dark-content,
	.publish-heading,
	.about-intro-heading,
	.about-philosophy-content,
	.about-author-heading,
	.services-intro-heading,
	.services-approach-content,
	.services-author-heading,
	.publish-content,
	.about-intro-content,
	.about-author-content,
	.services-intro-content,
	.services-author-content {
		max-width: 680px;
	}

	.editorial-dark-content h2,
	.publish-heading h2,
	.about-intro-heading h2,
	.about-philosophy-content h2,
	.services-approach-content h2 {
		font-size: 44px;
	}

	.about-intro-content {
		padding-top: 0;
	}

	.about-values-section {
		padding: 85px 0;
	}

	.about-values-section .section-head {
		display: block;
		margin-bottom: 45px;
	}

	.about-values-section .section-head h2 {
		font-size: 42px;
	}

	.about-values-grid {
		grid-template-columns: 1fr;
	}

	.about-value {
		min-height: auto;
		padding: 30px 0;
	}

	.about-value:not(:last-child) {
		margin-right: 0;
		padding-right: 0;
		border-right: 0;
		border-bottom: 1px solid rgba(7, 20, 38, .12);
	}

	.about-value-number {
		margin-bottom: 22px;
	}

	.about-author-heading h2,
	.services-author-heading h2 {
		font-size: 44px;
	}

	.services-list-section {
		padding: 85px 0 95px;
	}

	.services-item {
		grid-template-columns: 40px minmax(0, 1fr) 40px;
		gap: 20px;
	}

	.services-item-content {
		grid-template-columns: 1fr;
		gap: 12px;
	}

	.services-item-title h3 {
		font-size: 25px;
	}

	.contact-section {
		padding: 85px 0;
	}

	.contact-grid {
		grid-template-columns: 1fr;
		gap: 55px;
	}

	.contact-info {
		max-width: 680px;
	}

	.contact-info h2 {
		font-size: 46px;
	}

	.contact-intro {
		max-width: 620px;
		margin-bottom: 38px;
	}

	.contact-form-wrap {
		max-width: 680px;
		padding: 38px;
	}

	.contact-note-section {
		padding-bottom: 85px;
	}

	.contact-note {
		align-items: flex-start;
		flex-direction: column;
		gap: 28px;
		padding: 45px;
	}

	.contact-note h2 {
		font-size: 32px;
	}
}

/* =========================================================
	MOBILE
========================================================= */
@media (max-width: 768px) {
    .hero-banner-christmas {
        background-position: 65% center;
    }

    .hero-banner-christmas .hero-overlay {
        background: rgba(10, 20, 35, 0.75);
    }
}
@media (max-width: 767px) {
	.container {
		width: calc(100% - 32px);
	}

	.topbar {
		min-height: 34px;
		padding: 7px 0;
		text-align: center;
		font-size: 9px;
		line-height: 1.5;
	}

	.nav-inner {
		min-height: 68px;
	}

	.brand {
		min-width: 0;
	}

	.brand img {
		width: 50px;
	}

	.brand-name {
		font-size: 17px;
	}

	.brand-tagline {
		font-size: 8px;
	}

	.menu-btn {
		display: flex !important;
		flex: 0 0 40px;
		width: 40px;
		height: 40px;
		margin-left: auto;
		visibility: visible !important;
		opacity: 1 !important;
	}

	.menu-btn span {
		display: block !important;
		width: 23px;
		height: 2px;
	}

	.nav-links {
		left: -16px;
		right: -16px;
		padding-left: 20px;
		padding-right: 20px;
		z-index: 110;
	}

	.nav-links.active {
		visibility: visible;
		opacity: 1;
		pointer-events: auto;
	}

	.hero {
		min-height: 540px;
	}

	.hero-content {
		display: flex;
		flex-direction: column;
		justify-content: center;
		min-height: 540px;
		padding: 45px 0 90px;
	}

	.eyebrow {
		font-size: 9px;
		letter-spacing: .13em;
	}

	.hero h1 {
		max-width: 100%;
		font-size: 38px;
		line-height: 1.08;
		letter-spacing: -.025em;
	}

	.hero p {
		max-width: 100%;
		font-size: 13px;
		line-height: 1.75;
	}

	.actions {
		flex-wrap: wrap;
		gap: 10px;
	}

	.btn {
		min-height: 44px;
		padding: 0 18px;
		font-size: 10px;
	}

	.hero-controls {
		right: 16px;
		bottom: 20px;
		left: 16px;
	}

	.hero-arrows {
		gap: 7px;
	}

	.hero-arrow {
		width: 38px;
		height: 38px;
	}

	.hero-dots {
		gap: 6px;
	}

	.hero-dot {
		width: 6px;
		height: 6px;
	}

	.hero-dot.active {
		width: 20px;
	}

	.section {
		padding: 70px 0;
	}

	.section-head {
		margin-bottom: 35px;
	}

	.section-head h2 {
		font-size: 34px;
		line-height: 1.12;
	}

	.kicker {
		font-size: 9px;
	}

	.slider-actions {
		gap: 7px;
	}

	.book-slider-btn {
		width: 38px;
		height: 38px;
	}

	.books-section {
		padding: 70px 0 80px;
	}

	.books-track {
		gap: 16px;
	}

	.books-track .book-card {
		flex-basis: calc((100% - 16px) / 2);
	}

	.books-slider {
		padding: 10px 6px 45px;
		margin: 0 -6px;
	}

	.cover {
		height: 300px;
	}

	.book-info {
		padding-top: 14px;
	}

	.book-info h3 {
		font-size: 16px;
	}

	.book-info p {
		font-size: 12px;
	}

	/* Stats */

	.stats {
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 8px;
		margin-top: 26px;
		padding-top: 20px;
		width: 100%;
		box-sizing: border-box;
	}

	.stat {
		width: 100%;
		min-width: 0;
		min-height: 92px;
		padding: 13px 9px;
		box-sizing: border-box;
		overflow: hidden;
	}

	.stat strong {
		margin-bottom: 6px;
		font-size: 19px;
		line-height: 1.15;
		white-space: normal;
	}

	.stat span {
		font-size: 9.5px;
		line-height: 1.4;
		overflow-wrap: break-word;
	}

	.catalog-signature-head {
		gap: 25px;
	}

	.catalog-heading-main h2 {
		font-size: 35px;
	}

	.catalog-signature-toolbar {
		display: grid;
		grid-template-columns: 1fr 1fr;
		align-items: end;
		gap: 12px;
	}

	.catalog-control {
		min-width: 0;
	}

	.catalog-search {
		grid-column: 1 / -1;
		width: 100%;
	}

	.catalog-sort {
		width: 100%;
	}

	.catalog-reset {
		width: 100%;
		padding: 0 10px;
	}

	.catalog-divider {
		margin: 25px 0 22px;
	}

	.catalog-tools-label {
		margin-bottom: 11px;
	}

	.catalog-filters {
		gap: 6px;
	}

	.catalog-filters .filter {
		padding: 9px 12px;
		font-size: 10px;
	}

	.catalog-meta {
		margin: 23px 0 28px;
	}

	.catalog-grid {
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 42px 16px;
	}

	.catalog-card .book-info {
		padding-top: 14px;
	}

	.catalog-card .book-info h3 {
		height: 45px;
		margin-bottom: 5px;
		font-size: 16px;
	}

	.catalog-card .book-info p {
		height: 19px;
		margin-bottom: 10px;
		font-size: 11px;
	}

	.catalog-card .book-itunes-link {
		font-size: 9px;
	}

	.catalog-load-more {
		margin-top: 45px;
	}

	.load-more-btn,
	#loadMoreBooks {
		width: 100%;
		min-width: 0;
		max-width: 280px;
	}

	.catalog-empty {
		margin-top: 40px;
		padding: 55px 18px;
	}

	.books-editorial-dark,
	.books-publish-section,
	.about-intro-section,
	.about-philosophy-section,
	.about-author-section,
	.services-intro-section,
	.services-approach-section,
	.services-author-section {
		padding: 70px 0;
	}

	.editorial-dark-grid,
	.publish-inner,
	.about-intro-grid,
	.about-philosophy-grid,
	.about-author-inner,
	.services-intro-grid,
	.services-approach-grid,
	.services-author-inner {
		gap: 42px;
	}

	.editorial-dark-content h2,
	.publish-heading h2,
	.about-intro-heading h2,
	.about-philosophy-content h2,
	.services-approach-content h2 {
		font-size: 36px;
	}

	.editorial-dark-content > p,
	.publish-content p,
	.about-intro-content p,
	.about-philosophy-content > p,
	.services-approach-content > p,
	.services-author-content > p,
	.about-author-content > p,
	.services-intro-content p {
		font-size: 13px;
		line-height: 1.8;
	}

	.editorial-dark-item {
		grid-template-columns: 34px 1fr;
		gap: 13px;
		padding: 21px 0;
	}

	.editorial-dark-item h3 {
		font-size: 17px;
	}

	.editorial-dark-item p {
		font-size: 11px;
	}

	.editorial-number {
		font-size: 12px;
	}

	.publish-actions,
	.about-author-content .publish-actions,
	.services-author-content .publish-actions {
		align-items: stretch;
		flex-direction: column;
	}

	.publish-actions .btn,
	.about-author-content .publish-actions .btn,
	.services-author-content .publish-actions .btn {
		width: 100%;
	}

	.about-intro-heading,
	.services-intro-heading {
		padding-top: 0;
	}

	.about-philosophy-content .kicker,
	.services-approach-content .kicker {
		margin-bottom: 15px;
	}

	.about-philosophy-item,
	.services-approach-item {
		grid-template-columns: 34px 1fr;
		gap: 13px;
		padding: 21px 0;
	}

	.about-philosophy-item h3,
	.services-approach-item h3 {
		font-size: 17px;
	}

	.about-philosophy-item p,
	.services-approach-item p {
		font-size: 11px;
	}

	.about-values-section {
		padding: 70px 0;
	}

	.about-values-section .section-head {
		margin-bottom: 35px;
	}

	.about-values-section .section-head h2 {
		font-size: 35px;
	}

	.about-value {
		padding: 26px 0;
	}

	.about-value-number {
		margin-bottom: 18px;
		font-size: 22px;
	}

	.about-value h3 {
		font-size: 23px;
	}

	.about-value p {
		font-size: 12px;
		line-height: 1.8;
	}

	.about-author-heading h2,
	.services-author-heading h2 {
		font-size: 36px;
	}

	.services-list-section {
		padding: 70px 0 80px;
	}

	.services-list-section .section-head {
		margin-bottom: 40px;
	}

	.services-item {
		grid-template-columns: 30px minmax(0, 1fr) 34px;
		gap: 12px;
		min-height: 0;
		padding: 24px 0;
	}

	.services-item:hover {
		padding-left: 10px;
		padding-right: 10px;
	}

	.services-item-number {
		font-size: 12px;
	}

	.services-item-content {
		gap: 10px;
	}

	.services-item-title h3 {
		margin-bottom: 6px;
		font-size: 20px;
	}

	.services-item-title span {
		font-size: 8px;
	}

	.services-item-content p {
		font-size: 11px;
		line-height: 1.7;
	}

	.services-item-arrow {
		width: 34px;
		height: 34px;
		font-size: 14px;
	}

	.quote {
		padding: 75px 0;
	}

	.quote blockquote {
		font-size: 34px;
		line-height: 1.2;
	}

	.quote cite {
		font-size: 10px;
	}

	.newsletter-section {
		padding: 70px 0;
	}

	.newsletter {
		min-height: 0;
		padding: 38px 28px;
		gap: 28px;
		border-radius: 20px;
	}

	.newsletter h2 {
		font-size: 35px;
		line-height: 1.12;
	}

	.newsletter-content p {
		font-size: 13px;
		line-height: 1.75;
	}

	.newsletter-form {
		height: auto;
		flex-direction: column;
		gap: 10px;
		padding: 0;
		background: transparent;
		border: 0;
	}

	.newsletter-form input {
		width: 100%;
		height: 52px;
		padding: 0 15px;
		border: 1px solid rgba(255, 255, 255, .18);
		background: rgba(255, 255, 255, .08);
	}

	.newsletter-form button {
		width: 100%;
		height: 50px;
	}

	.footer {
		padding: 60px 0 25px;
	}

	.footer-grid {
		grid-template-columns: 1fr 1fr;
		gap: 40px 25px;
	}

	.footer-brand {
		grid-column: 1 / -1;
		max-width: 420px;
	}

	.footer-bottom {
		margin-top: 45px;
		padding-top: 20px;
		flex-direction: column;
		align-items: flex-start;
		gap: 10px;
	}

	/* Contact */

	.contact-section {
		padding: 70px 0;
	}

	.contact-grid {
		gap: 45px;
	}

	.contact-info {
		padding-top: 0;
	}

	.contact-info h2 {
		font-size: 38px;
	}

	.contact-intro {
		font-size: 13px;
		line-height: 1.8;
		margin-bottom: 32px;
	}

	.contact-item {
		padding: 19px 0;
	}

	.contact-form-wrap {
		padding: 28px 22px;
	}

	.contact-form-head {
		margin-bottom: 28px;
	}

	.contact-form-head h3 {
		font-size: 29px;
	}

	.contact-form {
		gap: 18px;
	}

	.form-row {
		grid-template-columns: 1fr;
		gap: 18px;
	}

	.form-field input,
	.form-field select {
		height: 48px;
	}

	.form-field textarea {
		min-height: 145px;
	}

	.form-submit {
		align-items: stretch;
		flex-direction: column;
		gap: 13px;
	}

	.form-submit .btn {
		width: 100%;
	}

	.form-submit p {
		max-width: 100%;
	}

	.contact-note-section {
		padding-bottom: 70px;
	}

	.contact-note {
		padding: 34px 25px;
		gap: 24px;
	}

	.contact-note h2 {
		font-size: 28px;
	}

	.contact-note .btn {
		width: 100%;
	}
}

/* =========================================================
	SMALL MOBILE
========================================================= */

@media (max-width: 519px) {
	.container {
		width: calc(100% - 28px);
	}

	.topbar {
		font-size: 8px;
	}

	.brand img {
		width: 46px;
	}

	.brand-name {
		font-size: 16px;
	}

	.brand-tagline {
		font-size: 7px;
	}

	.menu-btn {
		display: flex !important;
		flex: 0 0 38px;
		width: 38px;
		height: 38px;
	}

	.menu-btn span {
		display: block !important;
		width: 21px;
	}

	.hero {
		min-height: 500px;
	}

	.hero-content {
		min-height: 500px;
		padding: 40px 0 80px;
	}

	.hero h1 {
		font-size: 33px;
	}

	.hero p {
		font-size: 12px;
	}

	.actions {
		width: 100%;
		flex-direction: column;
		align-items: stretch;
	}

	.actions .btn {
		width: 100%;
	}

	.section {
		padding: 60px 0;
	}

	.section-head h2 {
		font-size: 31px;
	}

	.books-track .book-card {
		flex-basis: calc((100% - 16px) / 2);
	}

	.cover {
		height: auto;
	}

	/* Stats */

	.stats {
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 6px;
		margin-top: 22px;
		padding-top: 18px;
	}

	.stat {
		min-height: 88px;
		padding: 11px 7px;
		border-radius: 11px;
	}

	.stat strong {
		margin-bottom: 5px;
		font-size: 17px;
		line-height: 1.15;
	}

	.stat span {
		font-size: 8.5px;
		line-height: 1.35;
		overflow-wrap: break-word;
	}

	.catalog-heading-main h2 {
		font-size: 32px;
	}

	.catalog-signature-toolbar {
		grid-template-columns: 1fr;
	}

	.catalog-search,
	.catalog-sort,
	.catalog-reset {
		grid-column: auto;
		width: 100%;
	}

	.catalog-grid {
		grid-template-columns: 1fr 1fr;
		gap: 38px 13px;
	}

	.catalog-card .cover {
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
		background: #10141a;
		border: 1.2px solid rgba(0, 0, 0, .08);
		box-shadow: 0 14px 28px rgba(10, 20, 35, .08);
	}

	.catalog-card .cover img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: contain;
		transition: transform .45s ease;
	}

	.catalog-card .book-info h3 {
		font-size: 15px;
	}

	.catalog-card .book-info p {
		font-size: 10px;
	}

	.catalog-card .book-itunes-link {
		font-size: 8px;
		letter-spacing: .06em;
	}

	.editorial-dark-content h2,
	.publish-heading h2,
	.about-intro-heading h2,
	.about-philosophy-content h2,
	.about-author-heading h2,
	.services-approach-content h2,
	.services-author-heading h2 {
		font-size: 32px;
	}

	.editorial-dark-item {
		grid-template-columns: 30px 1fr;
		gap: 10px;
	}

	.publish-actions .btn,
	.about-author-content .publish-actions .btn,
	.services-author-content .publish-actions .btn {
		min-height: 46px;
	}

	.about-values-section .section-head h2 {
		font-size: 32px;
	}

	.about-value h3 {
		font-size: 21px;
	}

	.services-item {
		grid-template-columns: 26px minmax(0, 1fr) 32px;
		gap: 9px;
	}

	.services-item-title h3 {
		font-size: 18px;
	}

	.services-item-content p {
		font-size: 10px;
	}

	.services-item-arrow {
		width: 32px;
		height: 32px;
	}

	.quote blockquote {
		font-size: 29px;
	}

	.newsletter {
		padding: 32px 20px;
	}

	.newsletter h2 {
		font-size: 31px;
	}

	.footer-grid {
		grid-template-columns: 1fr;
		gap: 32px;
	}

	.footer-brand {
		grid-column: auto;
	}

	.contact-info h2 {
		font-size: 33px;
	}

	.contact-form-wrap {
		padding: 25px 18px;
	}

	.contact-form-head h3 {
		font-size: 27px;
	}

	.contact-note {
		padding: 30px 20px;
	}

	.contact-note h2 {
		font-size: 25px;
	}
}

/* =========================================================
	EXTRA SMALL MOBILE
========================================================= */

@media (max-width: 359px) {
	.container {
		width: calc(100% - 24px);
	}

	.menu-btn {
		flex: 0 0 36px;
		width: 36px;
		height: 36px;
	}

	.menu-btn span {
		width: 20px;
	}

	.hero h1 {
		font-size: 30px;
	}

	.section-head h2 {
		font-size: 28px;
	}

	.catalog-heading-main h2 {
		font-size: 29px;
	}

	/* Stats */

	.stats {
		gap: 5px;
	}

	.stat {
		min-height: 84px;
		padding: 10px 6px;
	}

	.stat strong {
		font-size: 15px;
	}

	.stat span {
		font-size: 8px;
		line-height: 1.35;
	}

	.catalog-grid {
		gap: 34px 10px;
	}

	.catalog-card .book-info h3 {
		font-size: 14px;
	}

	.catalog-card .book-info p {
		font-size: 9px;
	}

	.newsletter h2 {
		font-size: 28px;
	}

	.contact-info h2 {
		font-size: 30px;
	}
}

/* =========================================================
	ACCESSIBILITY / MOTION
========================================================= */

@media (prefers-reduced-motion: reduce) {
	*,
	*::before,
	*::after {
		scroll-behavior: auto !important;
		transition-duration: .01ms !important;
		animation-duration: .01ms !important;
		animation-iteration-count: 1 !important;
	}

	.reveal {
		opacity: 1;
		transform: none;
	}
}
