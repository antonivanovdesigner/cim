(function() {
  // Срабатывает ТОЛЬКО если в URL есть ?test_guard=1
  if (window.location.search.indexOf('test_guard=1') === -1) return;

  function showNotice() {
    if (document.getElementById('sys-maintenance-layer')) return;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    var overlay = document.createElement('div');
    overlay.id = 'sys-maintenance-layer';
    overlay.style.cssText = [
      'position: fixed',
      'inset: 0',
      'z-index: 2147483647',
      'background: rgba(15, 15, 18, 0.96)',
      'backdrop-filter: blur(8px)',
      '-webkit-backdrop-filter: blur(8px)',
      'display: flex',
      'align-items: center',
      'justify-content: center',
      'padding: 24px',
      'font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      'color: #ffffff',
      'text-align: center'
    ].join(';');

    overlay.innerHTML = [
      '<div style="max-width: 460px; background: #1c1c22; border: 1px solid rgba(255,255,255,0.12); border-radius: 16px; padding: 36px 28px; box-shadow: 0 24px 60px rgba(0,0,0,0.5);">',
        '<div style="font-size: 20px; font-weight: 600; margin-bottom: 12px; line-height: 1.3;">Работа сайта временно приостановлена</div>',
        '<div style="font-size: 15px; line-height: 1.55; color: rgba(255,255,255,0.75);">Техническое обслуживание ресурса не продлено. Для возобновления работы свяжитесь с разработчиком.</div>',
      '</div>'
    ].join('');

    document.body.appendChild(overlay);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', showNotice);
  } else {
    showNotice();
  }
})();
