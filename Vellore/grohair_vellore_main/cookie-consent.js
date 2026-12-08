(function () {
  var STORAGE_KEY = "grohairCookieConsent";
  var banner = document.getElementById("cookieConsent");
  if (!banner) return;

  function getConsent() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function setConsent(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch (e) {}
  }

  function showBanner() {
    banner.classList.add("show");
  }

  function hideBanner() {
    banner.classList.remove("show");
  }

  if (!getConsent()) {
    showBanner();
  }

  var acceptBtn = document.getElementById("cookieAccept");
  var rejectBtn = document.getElementById("cookieReject");

  if (acceptBtn) {
    acceptBtn.addEventListener("click", function () {
      setConsent("accepted");
      hideBanner();
    });
  }

  if (rejectBtn) {
    rejectBtn.addEventListener("click", function () {
      setConsent("rejected");
      hideBanner();
    });
  }
})();
