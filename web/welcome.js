// Работает до загрузки модулей авторизации.
(() => {
  const panel = document.querySelector(".panorama");
  const dots = panel.querySelectorAll(".story-dots button");
  const slides = [
    [panel.querySelector("h2").textContent, panel.querySelector("p").textContent],
    ["Идеи на одной доске", "Рисуйте схемы и делайте наброски вместе на общей доске прямо в чате."],
    ["Связь без интернета", "В приложении для Android можно общаться поблизости через Bluetooth и Wi-Fi Direct."],
  ];
  let index = 0;
  function show(next) {
    index = (next + slides.length) % slides.length;
    panel.dataset.slide = index;
    panel.querySelector("h2").textContent = slides[index][0];
    panel.querySelector("p").textContent = slides[index][1];
    dots.forEach((dot, i) => dot.setAttribute("aria-pressed", String(i === index)));
  }
  dots.forEach((dot, i) => dot.onclick = () => show(i));
  document.getElementById("story-next").onclick = () => show(index + 1);
  document.getElementById("story-prev").onclick = () => show(index - 1);

  document.getElementById("welcome-theme").onclick = () => {
    const light = document.documentElement.classList.toggle("theme-light");
    const theme = light ? "light" : "dark";
    try { localStorage.setItem("yodo-theme", theme); } catch {}
    document.querySelectorAll(".settings-theme-option[data-theme]").forEach(button => {
      button.classList.toggle("active", button.dataset.theme === theme);
    });
  };
})();
