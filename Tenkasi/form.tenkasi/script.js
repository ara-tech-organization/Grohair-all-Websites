/* Advanced GroHair & GloSkin Tenkasi
   The ONLY JavaScript on this site, used for exactly three things:
   1. The cookie-consent banner (Accept / Decline, stored in localStorage)
   2. Injecting the tracking tags AFTER the visitor clicks Accept — the
      Facebook pixels and Google tag appear nowhere in the HTML files
   3. Submitting the booking form to the mail API
   All page content is plain static HTML. */
(function () {
  "use strict";

  var CONSENT_KEY = "cookie-consent";
  var GOOGLE_ADS_ID = "AW-17862769016";
  // Conversion label from the Google Ads conversion action — fill in when ARA
  // supplies it ("AW-17862769016/xxxxx"), then the success handler sends a
  // proper conversion event instead of the generic one.
  var GOOGLE_ADS_CONVERSION_LABEL = "";

  function getConsent() {
    try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
  }

  function setConsent(value) {
    try { localStorage.setItem(CONSENT_KEY, value); } catch (e) { /* private mode */ }
  }

  var trackersLoaded = false;

  function loadTrackers() {
    if (trackersLoaded) return;
    trackersLoaded = true;

    /* Meta Pixel — injected only after Accept */
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v;
      s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", "1101899361295319");
    window.fbq("track", "PageView");
    window.fbq("init", "1142570597698056");
    window.fbq("track", "PageView");

    /* Google Ads tag — same consent rule */
    var gs = document.createElement("script");
    gs.async = true;
    gs.src = "https://www.googletagmanager.com/gtag/js?id=" + GOOGLE_ADS_ID;
    document.head.appendChild(gs);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GOOGLE_ADS_ID);
  }

  /* ---------- cookie banner ---------- */
  var banner = document.getElementById("cookie-banner");
  var choice = getConsent();

  if (choice === "accepted") {
    loadTrackers();
  } else if (!choice && banner) {
    banner.hidden = false;
    document.getElementById("cookie-accept").addEventListener("click", function () {
      setConsent("accepted");
      banner.hidden = true;
      loadTrackers();
    });
    document.getElementById("cookie-decline").addEventListener("click", function () {
      setConsent("declined");
      banner.hidden = true;
    });
  }

  /* ---------- booking form ---------- */
  var form = document.getElementById("booking-form");
  if (!form) return;

  var status = document.getElementById("bf-status");
  var submitBtn = document.getElementById("bf-submit");
  var dateInput = document.getElementById("bf-date");

  if (dateInput) {
    var today = new Date();
    var yyyy = today.getFullYear();
    var mm = String(today.getMonth() + 1).padStart(2, "0");
    var dd = String(today.getDate()).padStart(2, "0");
    dateInput.min = yyyy + "-" + mm + "-" + dd;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = document.getElementById("bf-name").value.trim();
    var phone = document.getElementById("bf-phone").value.trim();
    var email = document.getElementById("bf-email").value.trim();
    var concern = document.getElementById("bf-concern").value;
    var date = document.getElementById("bf-date").value;

    if (!name || !phone || !email || !concern) {
      status.className = "form-status err";
      status.textContent = "Please fill in your name, phone number, email and concern.";
      return;
    }

    submitBtn.disabled = true;
    status.className = "form-status";
    status.textContent = "Sending…";

    fetch("https://adgrohairgloskintenkasi.in/api/email.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name,
        email: email,
        phone: phone,
        date: date,
        time: "Not specified",
        treatment: concern,
        message: "Booked via website form",
        source: "Website Form",
        consent: true
      })
    })
      .then(function (res) { return res.json(); })
      .then(function (result) {
        if (result && result.success) {
          form.reset();
          status.className = "form-status ok";
          status.textContent =
            "Thank you — our team will call you within 24 hours to confirm your appointment.";
          if (window.fbq) window.fbq("track", "Lead");
          if (window.gtag) {
            if (GOOGLE_ADS_CONVERSION_LABEL) {
              window.gtag("event", "conversion", {
                send_to: GOOGLE_ADS_ID + "/" + GOOGLE_ADS_CONVERSION_LABEL
              });
            } else {
              window.gtag("event", "booking_complete", { send_to: GOOGLE_ADS_ID });
            }
          }
        } else {
          status.className = "form-status err";
          status.textContent =
            (result && result.message) || "Something went wrong. Please call us at +91 81109 56789.";
        }
      })
      .catch(function () {
        status.className = "form-status err";
        status.textContent = "Network error. Please try again or call us at +91 81109 56789.";
      })
      .then(function () {
        submitBtn.disabled = false;
      });
  });
})();
