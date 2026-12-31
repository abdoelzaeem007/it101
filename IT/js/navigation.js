
  (function() {
    if (typeof window.switchTab === 'function') {
      const _origSwitchTab = window.switchTab;
      window.switchTab = function(tabId) {
        _origSwitchTab(tabId);
        document.querySelectorAll('.floating-bottom-nav .nav-item[data-bnav]').forEach(btn => {
          btn.classList.toggle('active', btn.getAttribute('data-bnav') === tabId);
        });
      };
    }
  })();


  document.addEventListener('click', e => {
    if (!e.target.closest('.nav-tabs, #fn-more')) document.querySelector('.nav-tabs').classList.remove('open');
  });
