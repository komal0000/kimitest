(() => {
  const hero = document.querySelector("[data-video-hero]");
  if (!hero) return;

  const video = hero.querySelector("[data-hero-video]");
  const toggle = hero.querySelector("[data-video-toggle]");
  const source = video?.querySelector("source[data-src]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const shouldHoldVideo = reduceMotion || Boolean(connection?.saveData);

  const setToggle = (isPlaying) => {
    if (!toggle) return;
    toggle.setAttribute("aria-label", isPlaying ? "Pause background video" : "Play background video");
    toggle.querySelector("[data-video-icon]").textContent = isPlaying ? "||" : ">";
  };

  const attachSource = () => {
    if (!source || source.src) return;
    source.src = source.dataset.src;
    video.load();
  };

  const playVideo = async () => {
    if (!video) return;
    attachSource();
    try {
      await video.play();
      setToggle(true);
    } catch {
      hero.classList.add("is-poster-only");
      setToggle(false);
    }
  };

  if (!video || shouldHoldVideo) {
    hero.classList.add("is-poster-only");
    setToggle(false);
  } else {
    video.addEventListener("canplay", () => hero.classList.add("is-video-ready"), { once: true });
    video.addEventListener("error", () => hero.classList.add("is-poster-only"), { once: true });
    requestAnimationFrame(playVideo);
  }

  toggle?.addEventListener("click", () => {
    if (!video) return;
    if (video.paused) {
      playVideo();
    } else {
      video.pause();
      setToggle(false);
    }
  });
})();
