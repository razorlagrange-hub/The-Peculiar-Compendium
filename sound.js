var current = null;

function stop(s) {
  s.audio.pause();
  s.audio.currentTime = 0;
  s.btn.innerHTML = s.btn.innerHTML.replace("■", "▶");
  current = null;
}

document.querySelectorAll(".play").forEach(function (btn) {
  var s = { audio: new Audio(btn.dataset.src), btn: btn };

  s.audio.addEventListener("ended", function () {
    stop(s);
  });

  btn.addEventListener("click", function () {
    if (current === s) {
      stop(s);
      return;
    }
    if (current) stop(current);
    s.audio.play();
    btn.innerHTML = btn.innerHTML.replace("▶", "■");
    current = s;
  });
});
