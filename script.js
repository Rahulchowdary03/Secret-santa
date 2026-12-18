/* EDIT THESE */
const CFG = {
  name: "Producer",
  gift: "Your Secret Santa gift",
  giftNote: "Pickup details go here. Check near Barathkumar desk. For once, you don't have to fund it.",
  from: "Directed by: your irumudi hero. Produced by: nobody, as usual.",
  exhibits: [
    {title:"Exhibit A: The “approved” budget", quote:"Says “budget approved” in every meeting. Not a single rupee has been seen leaving the building.", by:"Witness: the entire crew, still waiting"},
    {title:"Exhibit B: The “quick sync”", quote:"A “quick sync” with a first half, an interval and a second half. No popcorn was provided.", by:"Witness: every calendar invite ever sent"},
    {title:"Exhibit C: Credit at the release", quote:"Appears only on release day, stands in the front row, and says “I always believed in this project.”", by:"Witness: the director, who did all the work"}
  ]
};

const $ = id => document.getElementById(id);
$("headline").textContent = "Breaking: " + CFG.name + " Finally Receives a Gift Sponsored by Someone Else, for Once";
document.title = "Special Edition for " + CFG.name;

let opened = 0;
const box = $("exhibits");
CFG.exhibits.forEach((e, i) => {
  const wrap = document.createElement("div");
  wrap.className = "exhibit";
  wrap.innerHTML = '<button type="button" aria-expanded="false" aria-controls="ex' + i + '"><span></span><span class="tag">Tap to open</span></button>' +
    '<div class="body" id="ex' + i + '"><p></p><em></em></div>';
  wrap.querySelector("button span").textContent = e.title;
  wrap.querySelector("p").textContent = e.quote;
  wrap.querySelector("em").textContent = e.by;
  const btn = wrap.querySelector("button");
  let seen = false;
  btn.addEventListener("click", () => {
    const open = wrap.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
    btn.querySelector(".tag").textContent = open ? "Tap to close" : "Tap to open";
    if (open && !seen) { seen = true; opened++; update(); }
  });
  box.appendChild(wrap);
});

function update() {
  $("count").textContent = opened + " of " + CFG.exhibits.length + " reviewed";
  if (opened === CFG.exhibits.length) {
    const s = $("seal");
    s.disabled = false;
    s.textContent = "Release the final cut";
  }
}

$("seal").addEventListener("click", () => {
  $("gift").textContent = CFG.gift;
  $("vhead").textContent = "Merry Christmas, " + CFG.name + ".";
  $("msg").textContent = CFG.giftNote;
  $("sig").textContent = CFG.from;
  const v = $("verdict");
  v.classList.add("show");
  $("seal").style.display = "none";
  v.scrollIntoView({behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center"});
});