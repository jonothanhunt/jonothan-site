/**
 * Plays a looping, silent video while it is on screen, with a button to hold
 * it. Anything that moves by itself for more than five seconds has to be
 * stoppable (WCAG 2.2.2), and this is how.
 *
 * For reduced motion and Save-Data nothing plays, and nothing is fetched,
 * until the button is pressed.
 */
export function loopVideo(
  video: HTMLVideoElement,
  { box, button, src }: { box: HTMLElement; button: HTMLButtonElement; src: string },
) {
  const saveData = (navigator as { connection?: { saveData?: boolean } })
    .connection?.saveData;
  let wanted =
    !saveData && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  let seen = false;

  /* Fetched whole and played from memory: Safari won't play a video from a
     server that ignores range requests, as Cloudflare's does, and the loop
     never goes back to the network. */
  let loaded: Promise<void> | undefined;
  const load = () =>
    (loaded ??= fetch(src, { priority: "low" })
      .then((r) => (r.ok ? r.blob() : Promise.reject(r.status)))
      .then((blob) => {
        video.src = URL.createObjectURL(blob);
      }));

  const label = () => {
    button.dataset.state = wanted ? "playing" : "paused";
    button.setAttribute("aria-label", wanted ? "Pause video" : "Play video");
  };

  const update = () => {
    label();
    if (!wanted || !seen) return video.pause();
    load()
      .then(() => {
        if (wanted && seen) return video.play();
      })
      .catch((error) => {
        // Only paused again before it had started.
        if (error?.name === "AbortError") return;
        // Refused in iOS Low Power Mode, or never arrived: offer the button.
        if (!video.src) loaded = undefined;
        wanted = false;
        label();
        button.hidden = false;
      });
  };

  video.muted = true;
  video.loop = true;
  video.playsInline = true;

  // With nothing moving yet there is nothing to pause.
  video.addEventListener("playing", () => (button.hidden = false), { once: true });
  button.hidden = wanted;
  button.addEventListener("click", () => {
    wanted = !wanted;
    update();
  });
  new IntersectionObserver(
    ([entry]) => {
      seen = entry.isIntersecting;
      update();
    },
    { rootMargin: "200px" },
  ).observe(box);
}
