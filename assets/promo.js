// Temporary homepage promotion (eturea/Receipts-for-YNAB#1081). Loaded in the <head> of
// index.html, before paint, so the page never shows the promotion and then hides it.
//
// The whole campaign is configured by the three values below.
//
// Turn it off early (all 500 redemptions used, or any other reason): set enabled to false.
//
// It also turns itself off at endsAt, read from the visitor's own clock: there is no server.
// endsAt is the App Store Connect expiry, January 24, 2027. Apple: "Codes expire at 12:00 a.m.
// PT on the expiration date." (App Store Connect Help, "Set up offer codes",
// developer.apple.com/help/app-store-connect/manage-subscriptions/set-up-subscription-offer-codes).
// 12:00 a.m. PST (UTC-8) on 2027-01-24 is 08:00 UTC, so the last day the code works, and the
// last day this page shows it, is January 23, 2027, Pacific Time.
//
// redeemUrl is the only copy of the redemption link: the Redeem button and the
// Copy redemption link button both take it from here.
//
// While inactive, or without JavaScript, every element marked data-promo stays display:none (assets/site.css), so the
// homepage looks exactly as it did before the campaign.
//
// To remove the campaign: delete this file and its <script> tag in index.html, every element
// marked data-promo in index.html, and the "Temporary promotion" block in assets/site.css.
(function () {
  var PROMO = {
    enabled: true,
    endsAt: '2027-01-24T08:00:00Z',
    redeemUrl: 'https://apps.apple.com/redeem?ctx=offercodes&id=6755055273&code=RFY2027'
  };

  if (!PROMO.enabled || !(Date.now() < Date.parse(PROMO.endsAt))) return;
  document.documentElement.classList.add('promo-on');

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-promo-link]').forEach(function (a) { a.href = PROMO.redeemUrl; });

    // Copy the redemption link. If the clipboard is unavailable or refused, show the link in a
    // read-only field, selected, so it can be copied by hand.
    var btn = document.querySelector('.promo-copy');
    var label = document.querySelector('.promo-copy-text');
    var status = document.querySelector('.promo-status');
    var fieldWrap = document.querySelector('.promo-link-field');
    var field = document.querySelector('[data-promo-link-field]');
    if (!btn || !label || !status || !fieldWrap || !field) return;
    var idle = label.textContent;
    var timer = null;

    function copied() {
      label.textContent = 'Link copied';
      btn.classList.add('is-copied');
      status.textContent = 'Redemption link copied.';
      clearTimeout(timer);
      timer = setTimeout(function () {
        label.textContent = idle;
        btn.classList.remove('is-copied');
        status.textContent = '';
      }, 3000);
    }
    function showField() {
      field.value = PROMO.redeemUrl;
      fieldWrap.hidden = false;
      field.focus();
      field.select();
      status.textContent = 'Copying is not available here. The link is selected in the field below.';
    }

    btn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(PROMO.redeemUrl).then(copied, showField);
      } else {
        showField();
      }
    });
  });
})();
