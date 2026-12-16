// KitTool Monetization Config — Edit your payout links in ONE place!
window.KITTOOL_CONFIG = {
  // 1. Amazon India Affiliate Tag (ACTIVE)
  amazonInTag: "kittool-21",

  // 2. Global / US Tip Link (Create free at buymeacoffee.com or ko-fi.com and paste your link below)
  globalTipUrl: "https://buymeacoffee.com/kittool",

  // 3. India UPI Tip ID (Replace with your personal/business UPI ID e.g. yourname@okicici)
  upiId: "tadi.8@superyes",
  upiName: "KitTool Support",

  // 4. Global High-Paying SaaS Affiliate Links (Replace with your affiliate URLs once approved)
  hostingUrl: "https://www.hostinger.com/",
  aiWriterUrl: "https://www.grammarly.com/",
  vpnUrl: "https://nordvpn.com/",
  amazonUsSearchBase: "https://www.amazon.com/s?k="
};

// 5. Google Analytics 4 (auto-loads on every page)
(function() {
  var id = 'G-H3SDFGF7LG';
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', id);
})();
