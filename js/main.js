/* ============================================================
   SentinelAI site — shared behavior
   1) Mobile nav toggle
   2) Copy-to-clipboard for command blocks
   3) FAQ accordion
   4) Animate .stage-fill bars into view (Recon Pipeline mock)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* --- 1) Mobile nav toggle --- */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  /* --- 2) Copy-to-clipboard buttons ---
     Any element with [data-copy-target] copies the text content
     of the element with that id, then shows a "copied" state. */
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const targetId = btn.getAttribute('data-copy-target');
      const target = document.getElementById(targetId);
      if (!target) return;
      const text = target.innerText.trim();
      try {
        await navigator.clipboard.writeText(text);
      } catch (err) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      const original = btn.innerHTML;
      btn.classList.add('copied');
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg> copied';
      setTimeout(() => {
        btn.classList.remove('copied');
        btn.innerHTML = original;
      }, 1800);
    });
  });

  /* --- 3) FAQ accordion --- */
  document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      item.classList.toggle('open');
    });
  });

  /* --- 4) Animate stage-fill bars once they scroll into view --- */
  const fills = document.querySelectorAll('.stage-fill[data-target-width]');
  if (fills.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          el.style.width = el.getAttribute('data-target-width');
          io.unobserve(el);
        }
      });
    }, { threshold: 0.4 });
    fills.forEach(el => {
      el.style.width = '0%';
      io.observe(el);
    });
  }

});
