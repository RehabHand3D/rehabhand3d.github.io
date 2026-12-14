(() => {
  const config = window.REHAB_PROJECT || {};
  const media = window.REHAB_MEDIA || {};
  for (const key of ['title', 'authors', 'affiliations', 'venue', 'abstract', 'overview']) {
    if (!config[key]) continue;
    const field = document.getElementById(key);
    // Keep compound terms together without changing the manuscript source.
    field.textContent = (key === 'abstract' || key === 'overview')
      ? config[key].replace(/(\w)([-–])(?=\w)/g, '$1\u2060$2\u2060')
      : config[key];
    field.hidden = false;
  }
  if (config.title) document.title = config.title;
  for (const link of document.querySelectorAll('[data-key]')) {
    const url = config[link.dataset.key];
    if (url) {
      link.href = url;
      link.removeAttribute('aria-disabled');
    } else {
      link.removeAttribute('href');
      link.setAttribute('aria-disabled', 'true');
    }
  }

  for (const video of document.querySelectorAll('video[data-playback-rate]')) {
    video.defaultPlaybackRate = video.playbackRate = Number(video.dataset.playbackRate);
  }

  // No PDF viewer or runtime frame capture. Both previews also work on file://.
  const framework = config.framework || media.framework;
  if (framework) document.getElementById('framework').src = framework.replace(/\.pdf$/i, '.png');
  const clips = config.groundTruth?.length ? config.groundTruth : media.groundTruth;
  if (!clips?.length) return;
  const container = document.getElementById('ground-truth');
  const first = container.querySelector('video');
  clips.forEach((url, i) => {
    const video = i === 0 ? first : first.cloneNode(false);
    if (i) {
      video.removeAttribute('poster');
      video.setAttribute('aria-label', 'RehabHand3D ground-truth sequence ' + (i + 1));
      container.append(video);
    }
    const src = i === 0 && !url.includes('#') ? `${url}#t=4` : url;
    if (src !== video.getAttribute('src')) video.src = src;
  });
})();
