var LABELS = {
  organic: "Organic",
  vegetal: "Vegetal",
  humanoid: "Humanoid",
  colossal: "Colossal",
  artificial: "Artificial",
  entity: "Entity",
  divine: "Divine",
  environment: "Environment",
  wildlife: "Wildlife"
};

var boxes = document.querySelectorAll("#filter input");
var sortBy = document.getElementById("sort");
var list = document.getElementById("list");

function pad(n) {
  return ("00" + n).slice(-3);
}

// numero d'entree = ordre d'ajout
ENTRIES.slice()
  .sort(function (a, b) { return a.added < b.added ? -1 : a.added > b.added ? 1 : 0; })
  .forEach(function (e, i) { e.num = i + 1; });

function render() {
  var on = [];
  boxes.forEach(function (b) { if (b.checked) on.push(b.value); });

  var items = ENTRIES.filter(function (e) {
    if (on.length == 0) return true;
    return on.some(function (c) { return e.categories.indexOf(c) != -1; });
  });

  var s = sortBy.value;
  items.sort(function (a, b) {
    if (s == "az") return a.name.localeCompare(b.name);
    if (s == "za") return b.name.localeCompare(a.name);
    if (s == "old") return a.num - b.num;
    return b.num - a.num;
  });

  var html = "";
  items.forEach(function (e) {
    var cats = e.categories.map(function (c) { return LABELS[c] || c; }).join(", ");
    html += "<div class=\"entry\">" +
      (e.image ? "<a href=\"" + e.page + "\"><img src=\"" + e.image + "\" alt=\"\"></a>" : "") +
      "<div><span class=\"num\">No. " + pad(e.num) + "</span><br>" +
      "<a class=\"name\" href=\"" + e.page + "\">" + e.name + "</a><br>" +
      "<span class=\"cats\">" + cats + "</span><br>" +
      "<span class=\"small\">added " + e.added.split("-").reverse().join("/") + "</span></div></div>";
  });

  document.getElementById("ddbtn").innerHTML = "Filter" + (on.length ? " (" + on.length + ")" : "") + " &#9662;";

  if (html == "") html = "<p class=\"none\">Nothing matches.</p>";
  list.innerHTML = html;
}

boxes.forEach(function (b) { b.addEventListener("change", render); });
sortBy.addEventListener("change", render);

document.getElementById("clear").addEventListener("click", function () {
  boxes.forEach(function (b) { b.checked = false; });
  render();
});

var panel = document.getElementById("filter");

document.getElementById("ddbtn").addEventListener("click", function (ev) {
  panel.classList.toggle("open");
  ev.stopPropagation();
});

panel.addEventListener("click", function (ev) {
  ev.stopPropagation();
});

document.addEventListener("click", function () {
  panel.classList.remove("open");
});

// index.html?cat=organic,divine
var m = location.search.match(/cat=([a-z,]+)/);
if (m) {
  var wanted = m[1].split(",");
  boxes.forEach(function (b) { b.checked = wanted.indexOf(b.value) != -1; });
}

render();
