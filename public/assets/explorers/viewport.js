const viewport = matchMedia("(max-width: 720px)");
const mobile = document.getElementById("mobile-view");
if (viewport.matches) {
  document.body.replaceChildren(mobile.content);
} else {
  mobile.remove();
}
viewport.addEventListener("change", () => location.reload());
