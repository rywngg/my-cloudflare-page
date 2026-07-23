// Small bit of interactivity so the page isn't purely static.
const timeEl = document.getElementById("time");
const render = () => {
  timeEl.textContent = "Loaded at " + new Date().toLocaleString();
};
render();

document.getElementById("ping").addEventListener("click", (e) => {
  e.preventDefault();
  alert("👋 Hi from Cloudflare Pages!");
});
