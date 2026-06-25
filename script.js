/* ============================================================
   BrightEdge LP — script.js
   ============================================================ */

(function () {
  'use strict';

  // ============================================================
  // Floating CTA: ヒーロー下端を過ぎたら表示
  // ============================================================
  var floatingCta = document.getElementById('floating-cta');
  var hero = document.querySelector('.hero');

  if (floatingCta && hero) {
    function onScroll() {
      var heroBottom = hero.getBoundingClientRect().bottom;
      if (heroBottom < 0) {
        floatingCta.classList.add('is-visible');
        floatingCta.setAttribute('aria-hidden', 'false');
      } else {
        floatingCta.classList.remove('is-visible');
        floatingCta.setAttribute('aria-hidden', 'true');
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ============================================================
  // フォーム送信（仮実装）
  // 後からフォームサービスに差し替える場合は #contact-form ごと置換
  // ============================================================
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      // TODO: フォームサービス（HubSpot・Formrunなど）の送信処理に置き換え
      alert('送信が完了しました。担当者より2営業日以内にご連絡いたします。');
    });
  }

})();
