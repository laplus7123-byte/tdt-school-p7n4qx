const syncBar = () => {
  document.body.classList.toggle("scrolled", window.scrollY > 80);
};
syncBar();
window.addEventListener("scroll", syncBar, { passive: true });
