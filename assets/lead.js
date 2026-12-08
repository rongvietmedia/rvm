// lead.js — Hộp "Nhận quà" (07/12/2026). Đặt <div data-lead="checklist-21"></div> ở đâu thì hộp hiện ở đó.
// Gửi về máy chủ bán hàng (config.js → api) hành động 'lead'. Không có api → hướng khách sang Zalo.
(function () {
  const C = window.RVM || {};
  const GIFTS = {
    'checklist-21': { title: 'Nhận Checklist 21 điểm chống die chùm', desc: 'Bản PDF 2 trang: tự soát máy, mạng, đăng nhập và cách làm việc của cả đội. Gửi vào email ngay.', btn: 'Gửi checklist cho tôi' }
  };
  function utm() {
    try { const u = JSON.parse(localStorage.getItem('rvm_utm') || 'null'); if (u) return u; } catch (_) {}
    const q = new URLSearchParams(location.search);
    return { source: q.get('utm_source') || '', medium: q.get('utm_medium') || '', campaign: q.get('utm_campaign') || '' };
  }
  function box(el) {
    const key = el.getAttribute('data-lead') || 'checklist-21', g = GIFTS[key] || GIFTS['checklist-21'];
    el.className = 'lead-box';
    el.innerHTML = '<h3>🎁 ' + g.title + '</h3><p>' + g.desc + '</p>' +
      '<form class="lead-form" novalidate><div class="row">' +
      '<input type="text" name="name" placeholder="Tên của bạn (không bắt buộc)" autocomplete="given-name" maxlength="60">' +
      '<input type="email" name="email" placeholder="Email nhận quà" autocomplete="email" required maxlength="120"></div>' +
      '<input class="hp" type="text" name="web" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<label class="ok"><input type="checkbox" name="consent"> <span>Tôi đồng ý nhận email hướng dẫn từ RVM (tối đa vài thư mỗi tuần, huỷ bất cứ lúc nào bằng 1 cú bấm). Xem <a href="' + root() + 'bao-mat.html#email">quyền riêng tư</a>.</span></label>' +
      '<div class="row"><button type="submit">' + g.btn + '</button></div><p class="lead-msg" role="status"></p></form>';
    const f = el.querySelector('form'), msg = f.querySelector('.lead-msg'), b = f.querySelector('button');
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = f.email.value.trim();
      const say = (t, ok) => { msg.textContent = t; msg.className = 'lead-msg ' + (ok ? 'good' : 'bad'); };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return say('Email chưa đúng, bạn kiểm tra lại giúp nhé.');
      if (!f.consent.checked) return say('Bạn tích ô đồng ý nhận email để RVM gửi quà được nhé.');
      if (!C.api) return say('Hộp nhận quà đang bảo trì. Nhắn Zalo ' + (C.hotline || '') + ' để nhận checklist ngay.');
      b.disabled = true; say('Đang gửi…', true);
      const u = utm();
      try {
        const r = await fetch(C.api, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ action: 'lead', email, name: f.name.value.trim(), gift: key, consent: true, hp: f.web.value,
            page: location.pathname, source: u.source || '', medium: u.medium || '', campaign: u.campaign || '' }) });
        const j = await r.json();
        if (!j.ok) throw new Error(j.error || 'Lỗi');
        say('Đã gửi! Mở hộp thư ' + email + ' (xem cả mục Quảng cáo/Spam) để nhận checklist.', true);
        f.reset();
        try { window.RVMTrack && window.RVMTrack('generate_lead', { gift: key }); } catch (_) {}
      } catch (err) {
        say((err && err.message && err.message !== 'Lỗi' ? err.message : 'Chưa gửi được') + '. Thử lại sau ít phút hoặc nhắn Zalo ' + (C.hotline || '') + '.');
      } finally { b.disabled = false; }
    });
  }
  function root() { const s = document.currentScript || document.querySelector('script[src*="lead.js"]'); return s ? s.src.replace(/assets\/lead\.js.*$/, '') : '/'; }
  const ROOT = root();
  root = function () { return ROOT; };
  document.querySelectorAll('[data-lead]').forEach(box);
})();
