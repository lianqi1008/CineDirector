/* Browse representative shots while retaining the full source scene's timing. */
document.querySelectorAll('.source-explorer').forEach(function (explorer) {
  const video = explorer.querySelector('video');
  const shots = Array.from(explorer.querySelectorAll('.source-shot'));
  const previous = explorer.querySelector('[data-source-step="-1"]');
  const next = explorer.querySelector('[data-source-step="1"]');
  const current = explorer.querySelector('.source-current');
  let selected = 0;
  let pendingTime = null;

  function highlight(index, reveal) {
    selected = index;
    shots.forEach(function (shot, i) { shot.setAttribute('aria-pressed', String(i === index)); });
    current.textContent = 'Shot ' + (index + 1);
    previous.disabled = index === 0;
    next.disabled = index === shots.length - 1;
    if (reveal) {
      const strip = shots[index].parentElement;
      const left = shots[index].offsetLeft - strip.offsetLeft;
      if (left < strip.scrollLeft || left + shots[index].offsetWidth > strip.scrollLeft + strip.clientWidth) {
        strip.scrollLeft = left - strip.clientWidth / 2 + shots[index].offsetWidth / 2;
      }
    }
  }
  function seek(index) {
    if (index < 0 || index >= shots.length) return;
    highlight(index, true);
    pendingTime = Number(shots[index].dataset.time);
    if (video.readyState >= 1) {
      video.currentTime = pendingTime;
      pendingTime = null;
    } else if (video.preload === 'none') {
      video.preload = 'metadata';
      video.load();
    }
  }
  video.addEventListener('loadedmetadata', function () {
    if (pendingTime !== null) {
      video.currentTime = pendingTime;
      pendingTime = null;
    }
  });
  shots.forEach(function (shot, index) { shot.addEventListener('click', function () { seek(index); }); });
  previous.addEventListener('click', function () { seek(selected - 1); });
  next.addEventListener('click', function () { seek(selected + 1); });
  video.addEventListener('timeupdate', function () {
    if (pendingTime !== null) return;
    const index = shots.findIndex(function (shot) {
      return video.currentTime >= Number(shot.dataset.start) && video.currentTime < Number(shot.dataset.end);
    });
    if (index >= 0 && index !== selected) highlight(index, !video.paused);
  });
  video.addEventListener('play', function () {
    document.querySelectorAll('.source-video').forEach(function (other) { if (other !== video) other.pause(); });
  });
  explorer.closest('details').addEventListener('toggle', function (event) {
    if (!event.target.open) video.pause();
  });
});
