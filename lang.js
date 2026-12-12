// Chọn ngôn ngữ cho mọi trang: ?lang=en|vi > lựa chọn đã lưu > ngôn ngữ trình duyệt.
// Nạp trong <head> (chạy ngay, không nháy chữ). Phần chữ: class="l-vi" / class="l-en".
// Tiêu đề tab và mô tả: data-title-vi/en, data-desc-vi/en trên thẻ <html>.
(function () {
  var root = document.documentElement;
  function saved() {
    try { return localStorage.getItem('siteLang') || localStorage.getItem('guideLang'); } catch (e) { return null; }
  }
  var q = new URLSearchParams(location.search).get('lang');
  var lang = q === 'en' || q === 'vi' ? q : saved() ||
    ((navigator.language || 'vi').toLowerCase().indexOf('vi') === 0 ? 'vi' : 'en');

  function apply(l) {
    lang = l;
    root.classList.toggle('en', l === 'en');
    root.lang = l;
    var t = root.getAttribute('data-title-' + l);
    if (t) document.title = t;
    var d = root.getAttribute('data-desc-' + l);
    var m = document.querySelector('meta[name=description]');
    if (d && m) m.content = d;
    document.querySelectorAll('.langs button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === l);
    });
    document.querySelectorAll('video').forEach(function (v) { v.pause(); });
  }
  apply(lang);

  document.addEventListener('DOMContentLoaded', function () {
    apply(lang);
    document.querySelectorAll('.langs button').forEach(function (b) {
      b.addEventListener('click', function () {
        var l = b.getAttribute('data-lang');
        try { localStorage.setItem('siteLang', l); } catch (e) {}
        var u = new URL(location.href);
        u.searchParams.delete('lang');
        history.replaceState(null, '', u);
        apply(l);
      });
    });
  });
})();
