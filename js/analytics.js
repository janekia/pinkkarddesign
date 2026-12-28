// Google Analytics
window.dataLayer = window.dataLayer || [];

function gtag() {
    window.dataLayer.push(arguments);
}

// Only track visits on the production website
const isProduction =
    window.location.hostname === 'pinkkarddesign.com';

if (isProduction) {
    // Enable analytics but disable advertising consent
    gtag('consent', 'default', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
    });

    const script = document.createElement('script');

    script.async = true;
    script.src =
        'https://www.googletagmanager.com/gtag/js?id=G-PSVDWLNJNV';

    document.head.appendChild(script);

    gtag('js', new Date());

    gtag('config', 'G-PSVDWLNJNV', {
        allow_google_signals: false,
        allow_ad_personalization_signals: false
    });
}