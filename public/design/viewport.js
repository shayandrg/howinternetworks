const views = [
  ["Main", "Phone"],
  ["Networks", "Networks-phone"],
  ["Cables", "Cables-phone"],
];
const narrow = matchMedia("(max-width: 720px)");
function adaptView() {
  const name = location.pathname.split("/").pop().split(".")[0] || "Main";
  const pair = views.find(options => options.includes(name));
  if (!pair) return;
  const target = pair[Number(narrow.matches)];
  if (name !== target) location.replace("/design/" + target + ".dc.html" + location.search + location.hash);
}
adaptView();
narrow.addEventListener("change", adaptView);
