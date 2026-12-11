(() => {
  const key = 'ctflQuestTheme';
  const choices = ['midnight', 'violet', 'emerald', 'light', 'system'];
  const media = matchMedia('(prefers-color-scheme: dark)');
  let selected = 'midnight';
  try { const saved = localStorage.getItem(key); if (choices.includes(saved)) selected = saved; } catch {}
  function apply() {
    const active = selected === 'system' ? (media.matches ? 'midnight' : 'light') : selected;
    document.documentElement.dataset.theme = active;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = {midnight:'#080f20',violet:'#100d1d',emerald:'#071716',light:'#f3f6fb'}[active];
  }
  apply();
  media.addEventListener('change', () => { if (selected === 'system') apply(); });
  document.addEventListener('DOMContentLoaded', () => {
    const control = document.getElementById('theme');
    if (!control) return;
    control.value = selected;
    control.addEventListener('change', () => {
      if (!choices.includes(control.value)) return;
      selected = control.value;
      try { localStorage.setItem(key, selected); } catch {}
      apply();
    });
  });
})();
