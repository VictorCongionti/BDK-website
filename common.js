// BDDK Website Clone - Common JavaScript

// Navigation HTML
const navigationHTML = `
    <button class="mobile-menu-btn" onclick="toggleMobileMenu()">☰</button>
    <ul id="main-menu">
        <li><a href="index.html">Ana Sayfa</a></li>
        <li>
            <a href="#">Kurum Hakkında</a>
            <div class="dropdown">
                <div class="dropdown-header">
                    <div class="dropdown-icon">🏢</div>
                    <strong>Kurum Hakkında</strong>
                </div>
                <a href="pages/kurulus.html">Kuruluş</a>
                <a href="pages/misyon-vizyon.html">Misyon ve Vizyon</a>
                <a href="pages/baskan-kurul.html">Başkan ve Kurul Üyeleri</a>
                <a href="pages/organizasyon.html">Organizasyon Şeması</a>
                <a href="pages/faaliyet-raporlari.html">Faaliyet Raporları</a>
                <a href="pages/stratejik-planlar.html">Stratejik Planlar</a>
                <a href="pages/etik-komisyon.html">Etik Komisyonu</a>
                <a href="pages/uluslararasi-iliskiler.html">Uluslararası İlişkiler</a>
                <a href="pages/dergi.html">BDDK Bankacılık ve Finansal Piyasalar Dergisi</a>
                <a href="pages/surdurulebilir-bankacilik.html">Sürdürülebilir Bankacılık</a>
            </div>
        </li>
        <li>
            <a href="#">Duyurular</a>
            <div class="dropdown">
                <div class="dropdown-header">
                    <div class="dropdown-icon">📢</div>
                    <strong>Duyurular</strong>
                </div>
                <a href="pages/basin-aciklamasi.html">Basın Açıklaması</a>
                <a href="pages/mevzuat-duyurulari.html">Mevzuat Duyuruları</a>
                <a href="pages/veri-duyurulari.html">Veri Yayımlama Duyuruları</a>
                <a href="pages/ik-duyurulari.html">İnsan Kaynakları Duyuruları</a>
                <a href="pages/arsiv.html">Arşiv</a>
            </div>
        </li>
        <li><a href="pages/guncel.html">Güncel</a></li>
        <li>
            <a href="#">Mevzuat</a>
            <div class="dropdown">
                <div class="dropdown-header">
                    <div class="dropdown-icon">📜</div>
                    <strong>Mevzuat</strong>
                </div>
                <a href="pages/kanunlar.html">Kanunlar</a>
                <a href="pages/bankacilik-mevzuat.html">Bankacılık Kanununa İlişkin Düzenlemeler</a>
                <a href="pages/kredi-karti-mevzuat.html">Banka Kartları ve Kredi Kartları Kanununa İlişkin Düzenlemeler</a>
                <a href="pages/finansal-kiralama-mevzuat.html">Finansal Kiralama, Faktoring, Finansman ve Tasarruf Finansman Şirketleri Kanununa İlişkin Düzenlemeler</a>
                <a href="pages/kurul-kararlari.html">Resmi Gazetede Yayımlanan Kurul Kararları</a>
                <a href="pages/kurul-kararlari-yayimlanmayan.html">Resmi Gazetede Yayımlanmayan Kurul Kararları</a>
                <a href="pages/duzenleme-taslaklari.html">Düzenleme Taslakları</a>
                <a href="pages/mulga-duzenlemeler.html">Mülga Düzenlemeler</a>
            </div>
        </li>
        <li>
            <a href="#">Veriler</a>
            <div class="dropdown">
                <div class="dropdown-header">
                    <div class="dropdown-icon">📊</div>
                    <strong>Veriler</strong>
                </div>
                <a href="pages/gunluk-bulten.html">Günlük Bülten</a>
                <a href="pages/haftalik-bulten.html">Haftalık Bülten</a>
                <a href="pages/aylik-bulten.html">Aylık Bülten</a>
                <a href="pages/finturk.html">FinTürk - İllere Göre</a>
                <a href="pages/kredi-karti-bilgileri.html">Kredi Kartı Bilgileri Uygulaması</a>
                <a href="pages/tbs-rapor.html">TBS Temel Göstergeler Raporu</a>
            </div>
        </li>
        <li>
            <a href="#">Kuruluşlar</a>
            <div class="dropdown">
                <div class="dropdown-header">
                    <div class="dropdown-icon">🏦</div>
                    <strong>Kuruluşlar</strong>
                </div>
                <a href="pages/bankalar.html">Bankalar</a>
                <a href="pages/finansal-kiralama.html">Finansal Kiralama Şirketleri</a>
                <a href="pages/faktoring.html">Faktoring Şirketleri</a>
                <a href="pages/finansman-sirketleri.html">Finansman Şirketleri</a>
                <a href="pages/tasarruf-finansman.html">Tasarruf Finansman Şirketleri</a>
                <a href="pages/holding.html">Finansal Holding Şirketleri</a>
                <a href="pages/varlik-yonetim.html">Varlık Yönetim Şirketleri</a>
            </div>
        </li>
        <li>
            <a href="#">SSS</a>
            <div class="dropdown">
                <div class="dropdown-header">
                    <div class="dropdown-icon">❓</div>
                    <strong>Sık Sorulan Sorular</strong>
                </div>
                <a href="pages/sss-kurum.html">Kurum Hakkında</a>
                <a href="pages/sss-basel.html">Basel Düzenlemeleri</a>
                <a href="pages/sss-denetim.html">Denetim ve Gözetim Faaliyetleri</a>
                <a href="pages/sss-uygulamalar.html">Kurum ve Banka Uygulamalarına İlişkin Diğer Sorunlar</a>
                <a href="pages/sss-ucretler.html">Bireysel Müşterilere İlişkin Ücretler</a>
                <a href="pages/sss-ticari.html">Ticari Müşteri Sorunları</a>
            </div>
        </li>
        <li><a href="pages/iletisim.html">İletişim</a></li>
    </ul>
`;

// Footer HTML
const footerHTML = `
    <div class="footer-content">
        <div class="footer-section">
            <h4>Kurumsal</h4>
            <ul>
                <li><a href="pages/kurulus.html">Kuruluş</a></li>
                <li><a href="pages/misyon-vizyon.html">Misyon ve Vizyon</a></li>
                <li><a href="pages/organizasyon.html">Organizasyon Şeması</a></li>
                <li><a href="pages/faaliyet-raporlari.html">Faaliyet Raporları</a></li>
                <li><a href="pages/stratejik-planlar.html">Stratejik Planlar</a></li>
            </ul>
        </div>
        <div class="footer-section">
            <h4>Hızlı Erişim</h4>
            <ul>
                <li><a href="pages/kanunlar.html">Mevzuat</a></li>
                <li><a href="pages/aylik-bulten.html">Veriler</a></li>
                <li><a href="pages/basin-aciklamasi.html">Duyurular</a></li>
                <li><a href="pages/bankalar.html">Kuruluşlar</a></li>
                <li><a href="pages/sss-kurum.html">SSS</a></li>
            </ul>
        </div>
        <div class="footer-section">
            <h4>İletişim</h4>
            <ul>
                <li><a href="pages/iletisim.html">İletişim Formu</a></li>
                <li><a href="pages/iletisim.html#adres">Adres Bilgileri</a></li>
                <li><a href="pages/iletisim.html#harita">Harita</a></li>
            </ul>
        </div>
        <div class="footer-section">
            <h4>Sosyal Medya</h4>
            <ul>
                <li><a href="#" target="_blank">Twitter</a></li>
                <li><a href="#" target="_blank">LinkedIn</a></li>
                <li><a href="#" target="_blank">YouTube</a></li>
            </ul>
        </div>
    </div>
    <div class="footer-bottom">
        <p>© 2024 Bankacılık Düzenleme ve Denetleme Kurumu. Tüm hakları saklıdır.</p>
    </div>
`;

// Load navigation and footer
document.addEventListener('DOMContentLoaded', function() {
    // Load navigation
    const nav = document.getElementById('main-nav');
    if (nav) {
        nav.innerHTML = navigationHTML;
    }

    // Load footer
    const footer = document.getElementById('main-footer');
    if (footer) {
        footer.innerHTML = footerHTML;
    }

    // Mobile menu setup
    setupMobileMenu();
});

// Mobile menu toggle
function toggleMobileMenu() {
    const menu = document.getElementById('main-menu');
    if (menu) {
        menu.classList.toggle('active');
    }
}

// Setup mobile menu behavior
function setupMobileMenu() {
    if (window.innerWidth <= 768) {
        const menuItems = document.querySelectorAll('nav ul li > a');
        menuItems.forEach(item => {
            item.addEventListener('click', function(e) {
                const parent = this.parentElement;
                const dropdown = parent.querySelector('.dropdown');
                if (dropdown) {
                    e.preventDefault();
                    parent.classList.toggle('active');
                }
            });
        });
    }
}

// Close dropdowns when clicking outside
document.addEventListener('click', function(event) {
    const nav = document.querySelector('nav');
    if (nav && !nav.contains(event.target)) {
        const dropdowns = document.querySelectorAll('.dropdown');
        dropdowns.forEach(dropdown => {
            dropdown.style.display = 'none';
        });
    }
});

// Smooth scroll for anchor links
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.getAttribute('href').startsWith('#')) {
        const targetId = e.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            e.preventDefault();
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Print function
function printPage() {
    window.print();
}

// Share function
function sharePage() {
    if (navigator.share) {
        navigator.share({
            title: document.title,
            url: window.location.href
        }).catch(console.error);
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(window.location.href).then(() => {
            alert('Sayfa linki kopyalandı!');
        });
    }
}

// Search function (placeholder)
function searchSite(query) {
    console.log('Searching for:', query);
    // Implement search functionality here
    alert('Arama özelliği yakında eklenecektir: ' + query);
}

// Add search bar to navigation
function addSearchBar() {
    const nav = document.querySelector('nav ul');
    if (nav && window.innerWidth > 768) {
        const searchLi = document.createElement('li');
        searchLi.style.marginLeft = 'auto';
        searchLi.innerHTML = `
            <div style="padding: 10px;">
                <input type="search" placeholder="Ara..." style="padding: 5px 10px; border-radius: 3px; border: 1px solid #fff;">
            </div>
        `;
        nav.appendChild(searchLi);
    }
}

// Initialize additional features
window.addEventListener('load', function() {
    // Add any additional initialization here
    console.log('BDDK Website Clone loaded successfully');
});
