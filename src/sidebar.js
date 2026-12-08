// Keep a clicked sidebar link at the same height on the page it opens.
(() => {
  const key = "memoc-sidebar";
  const aside = document.querySelector("aside");
  try {
    const top = sessionStorage.getItem(key);
    sessionStorage.removeItem(key);
    const current = aside.querySelector('.desktop-nav [aria-current="page"]');
    if (top !== null && current) {
      aside.scrollTop += current.getBoundingClientRect().top - Number(top);
    }
  } catch {}
  aside.addEventListener("click", (event) => {
    const link = event.target.closest(".desktop-nav a");
    const plain = event.button === 0 && !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);
    if (link && plain) {
      try {
        sessionStorage.setItem(key, link.getBoundingClientRect().top);
      } catch {}
    }
  });
})();
