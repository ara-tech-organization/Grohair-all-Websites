// Cookie consent banner: shown on every page load/refresh until the
// visitor clicks Reject or Accept for that view. Customize opens the
// Cookie Policy page.
(function () {
  function injectBanner() {
    if (document.getElementById("cookieConsentBanner")) return;

    var banner = document.createElement("div");
    banner.className = "cookie-consent-banner";
    banner.id = "cookieConsentBanner";
    banner.innerHTML =
      '<p class="cookie-consent-text">' +
      "We use cookies to enhance your browsing experience, analyze site traffic and personalize content. Read our " +
      '<a href="cookie-policy.html" class="cookie-consent-link">Cookie Policy</a>' +
      " to learn more about how we use cookies." +
      "</p>" +
      '<div class="cookie-consent-actions">' +
      '<button type="button" class="cookie-btn cookie-btn-reject" id="cookieRejectBtn">Reject</button>' +
      '<button type="button" class="cookie-btn cookie-btn-customize" id="cookieCustomizeBtn">Customize</button>' +
      '<button type="button" class="cookie-btn cookie-btn-accept" id="cookieAcceptBtn">Accept</button>' +
      "</div>";

    document.body.appendChild(banner);
    document.body.classList.add("cookie-consent-active");

    document.getElementById("cookieRejectBtn").addEventListener("click", hideBanner);
    document.getElementById("cookieAcceptBtn").addEventListener("click", hideBanner);
    document.getElementById("cookieCustomizeBtn").addEventListener("click", function () {
      window.location.href = "cookie-policy.html";
    });
  }

  function hideBanner() {
    var banner = document.getElementById("cookieConsentBanner");
    if (banner) banner.classList.add("cookie-consent-hide");
    document.body.classList.remove("cookie-consent-active");
  }

  document.addEventListener("DOMContentLoaded", injectBanner);
})();
