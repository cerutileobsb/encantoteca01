document.getElementById("year").textContent = new Date().getFullYear();

const nav = document.querySelector(".nav");
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelectorAll(".nav-links a");

toggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});

links.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("form-orcamento")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const nome = fd.get("nome") || "";
  const data = fd.get("data") || "";
  const local = fd.get("local") || "";
  const mensagem = fd.get("mensagem") || "";

  const texto = [
    "Olá! Vim pelo site da Encantoteca Toys.",
    "",
    `Nome: ${nome}`,
    data ? `Data da festa: ${data}` : "",
    local ? `Local: ${local}` : "",
    mensagem ? `Detalhes: ${mensagem}` : "",
    "",
    "Aguardo orçamento. Obrigada!",
  ]
    .filter(Boolean)
    .join("\n");

  const url = `https://wa.me/5527996232621?text=${encodeURIComponent(texto)}`;
  window.open(url, "_blank", "noopener");
});

const header = document.querySelector(".header");
window.addEventListener(
  "scroll",
  () => {
    header?.classList.toggle("scrolled", window.scrollY > 40);
  },
  { passive: true }
);
