
// Google Consent Mode
window.dataLayer = window.dataLayer || [];

function gtag() {
    window.dataLayer.push(arguments);
}

// Deny analytics and advertising by default
gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
});

// Only allow analytics on the production website
const isProduction = 
    window.location.hostname === 'pinkkarddesign.com';

let analyticsLoaded = false;

// Load Google Analytics
function loadAnalytics() {
    if (!isProduction || analyticsLoaded) return;

    window['ga-disable-G-PSVDWLNJNV'] = false;

    analyticsLoaded = true;

    gtag('consent', 'update', {
        analytics_storage: 'granted'
    });

    const script = document.createElement('script');

    script.async = true;
    script.src =
        'https://www.googletagmanager.com/gtag/js?id=G-PSVDWLNJNV';

    document.head.appendChild(script);

    gtag('js', new Date());
    gtag('config', 'G-PSVDWLNJNV');
}

// Remove existing Google Analytics cookies
function removeAnalyticsCookies() {
    document.cookie.split(';').forEach(function(cookie) {
        const name = cookie.split('=')[0].trim();

        if (name === '_ga' || name.startsWith('_ga_')) {
            const expiration =
                '=; Max-Age=0; path=/';

            document.cookie = name + expiration;

            document.cookie = name + expiration +
                '; domain=.pinkkarddesign.com';
        }
    });
}

// Check saved cookie preferences
const savedConsent = localStorage.getItem('cookieConsent');

// Disable analytics by default
window['ga-disable-G-PSVDWLNJNV'] = true;

// Enable analytics only on production with consent
if (isProduction && savedConsent === 'accepted') {
    loadAnalytics();
}

// Create cookie banner
document.addEventListener('DOMContentLoaded', function() {

    const banner = document.createElement('section');

    banner.id = 'cookieBanner';
    banner.className = 'cookie-banner';
    banner.setAttribute('aria-labelledby', 'cookieTitle');

   banner.innerHTML = `
    <h2 id="cookieTitle">Help Us Improve Your Experience</h2>

    <p>
        We use optional analytics cookies to understand
        which pages are helpful and how we can improve
        our website. We do not use these cookies for
        personalized advertising.
    </p>

    <p>
        You can continue using our website regardless
        of your choice.
    </p>

    <p>
        <a href="privacy.html">Privacy Policy</a>
    </p>

    <div class="cookie-buttons">
        <button type="button" id="acceptCookies">
            Allow Analytics
        </button>

        <button type="button" id="rejectCookies">
            Decline Analytics
        </button>
    </div>
`;

    document.body.appendChild(banner);

    banner.hidden = savedConsent === 'accepted' ||
                    savedConsent === 'rejected';

    // Accept cookies
    document.getElementById('acceptCookies')
        .addEventListener('click', function() {

            localStorage.setItem('cookieConsent', 'accepted');

           window['ga-disable-G-PSVDWLNJNV'] = !isProduction;

             loadAnalytics();

            banner.hidden = true;
        });

    // Reject cookies
    document.getElementById('rejectCookies')
        .addEventListener('click', function() {

            localStorage.setItem('cookieConsent', 'rejected');

            window['ga-disable-G-PSVDWLNJNV'] = true;

            gtag('consent', 'update', {
                analytics_storage: 'denied'
            });

            removeAnalyticsCookies();

            banner.hidden = true;

            if (analyticsLoaded) {
                window.location.reload();
            }
        });

    // Reopen cookie preferences
    document.querySelectorAll('.cookie-preferences')
        .forEach(function(link) {

            link.addEventListener('click', function(event) {

                event.preventDefault();

                banner.hidden = false;

                document.getElementById('rejectCookies').focus();
            });
        });
});
