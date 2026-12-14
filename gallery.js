(() => {
  const assets = 'video/gallery/';
  const cross = 'video/generalization_and_wild_proposed/';
  // Each id has a lightweight <id>-preview.mp4; default poster is <id>.jpg.
  const groups = [
    { name: 'RehabHand3D Test', clips: [
      { id: 'test-01', label: 'Test 01', src: assets + 'test-01.mp4' }
    ] },
    { name: 'Cross-Dataset Generalization (Zero-Shot)', clips: [
      { id: 'arctic-01', label: 'ARCTIC 01', src: cross + 'generalization1-trimmed.mp4', poster: cross + 'generalization1-poster.jpg' },
      { id: 'arctic-02', label: 'ARCTIC 02', src: cross + 'generalization2-trimmed.mp4', poster: cross + 'generalization2-poster.jpg' },
      { id: 'oakink-01', label: 'OakInk 01', src: cross + 'generalization3.mp4', poster: cross + 'generalization3-poster-4s.jpg', rate: 2 },
      { id: 'oakink-02', label: 'OakInk 02', src: cross + 'generalization4.mp4', poster: cross + 'generalization4-poster-9s.jpg', rate: 2 }
    ] },
    { name: 'In-the-Wild Generalization', clips: [
      { id: 'wild-01', label: 'Pottery Throwing', src: cross + 'wild1/wild1-clean.mp4' },
      { id: 'wild-02', label: 'Pen Spinning', src: cross + 'wild2/wild2_LoopHand_run006_WiLoR_2x.mp4' }
    ] }
  ];
  const player = document.getElementById('gallery-player');
  const categories = document.getElementById('gallery-groups');
  const strip = document.getElementById('gallery-strip');
  const still = clip => clip.poster || assets + clip.id + '.jpg';
  let selected;

  function select(clip, play) {
    if (clip !== selected) {
      player.pause();
      player.poster = still(clip);
      if (player.getAttribute('src') !== clip.src) player.src = clip.src;
      player.defaultPlaybackRate = player.playbackRate = clip.rate || 1;
      player.setAttribute('aria-label', clip.label + ' — hand reconstruction');
      for (const card of strip.children) card.setAttribute('aria-pressed', String(card.dataset.id === clip.id));
      selected = clip;
    }
    if (play) player.play().catch(() => { /* Browser playback policies: native controls remain usable. */ });
  }

  function makeCard(clip) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'gallery-card';
    card.dataset.id = clip.id;
    card.setAttribute('aria-controls', player.id);
    const img = new Image();
    img.src = still(clip);
    img.alt = '';
    const label = document.createElement('span');
    label.textContent = clip.label;
    card.append(img, label);
    let preview;
    function start() {
      if (preview || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const v = document.createElement('video');
      preview = v;
      v.muted = v.loop = v.playsInline = true;
      v.setAttribute('aria-hidden', 'true');
      v.src = assets + clip.id + '-preview.mp4';
      v.playbackRate = clip.rate || 1;
      card.insertBefore(v, label);
      v.play().then(() => { if (preview === v) v.classList.add('playing'); }).catch(() => {});
    }
    function stop() {
      if (!preview) return;
      preview.pause();
      preview.remove();
      preview = null;
    }
    card.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') start(); });
    card.addEventListener('pointerleave', stop);
    card.addEventListener('focus', () => { if (card.matches(':focus-visible')) start(); });
    card.addEventListener('blur', stop);
    card.addEventListener('click', () => select(clip, true));
    return card;
  }

  function openGroup(index, play) {
    const group = groups[index];
    for (const [i, button] of Array.from(categories.children).entries()) button.setAttribute('aria-pressed', String(i === index));
    strip.querySelectorAll('video').forEach(v => v.pause());
    strip.hidden = group.clips.length < 2;
    strip.replaceChildren(...(strip.hidden ? [] : group.clips.map(makeCard)));
    strip.scrollLeft = 0;
    select(group.clips[0], play);
  }
  for (const [i, group] of groups.entries()) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = group.name;
    button.setAttribute('aria-controls', strip.id);
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') !== 'true') openGroup(i, true);
    });
    categories.append(button);
  }
  openGroup(0, false);
})();
