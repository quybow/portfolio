(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad2 = (n) => String(n).padStart(2, '0');

  const YT = /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/;
  const VIMEO = /vimeo\.com\/(?:video\/)?(\d+)/;
  const embedUrl = (u) => {
    let m = YT.exec(u); if (m) return `https://www.youtube.com/embed/${m[1]}?autoplay=1&rel=0`;
    m = VIMEO.exec(u); if (m) return `https://player.vimeo.com/video/${m[1]}?autoplay=1`;
    return u;
  };
  const embedThumb = (u) => { const m = YT.exec(u); return m ? `https://img.youtube.com/vi/${m[1]}/hqdefault.jpg` : ''; };

  const ICONS = {
    facebook: '<svg viewBox="0 0 24 24"><path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24"><path d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>',
    email: '<svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>',
    link: '<svg viewBox="0 0 24 24"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7a5 5 0 0 0 0 10h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4a5 5 0 0 0 0-10z"/></svg>',
  };
  function socialIcon(s) {
    const t = ((s.label || '') + ' ' + (s.url || '')).toLowerCase();
    if (t.includes('facebook') || t.includes('fb.com')) return ICONS.facebook;
    if (t.includes('instagram')) return ICONS.instagram;
    if (t.includes('tiktok')) return ICONS.tiktok;
    if (t.includes('youtube') || t.includes('youtu.be')) return ICONS.youtube;
    if (t.includes('mailto:') || t.includes('email') || t.includes('mail')) return ICONS.email;
    return ICONS.link;
  }

  let toastTimer;
  function showToast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  let albums = [];
  let videoGroups = [];

  const loadData = () => {
    const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
    if (isLocal) {
      return fetch('/api/content')
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .catch(() => fetch('./content.json?v=' + Date.now()).then((r) => r.json()));
    }
    return fetch('./content.json?v=' + Date.now()).then((r) => r.json());
  };

  loadData()
    .then(render)
    .catch(() => { $('#photoHeading').textContent = 'Không tải được nội dung'; });

  /* Navigation */
  function switchTab(tab) {
    if (!['photo', 'video', 'about'].includes(tab)) tab = 'photo';
    $$('[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    $$('.tab-panel').forEach((p) => {
      const on = p.dataset.panel === tab;
      p.hidden = !on;
      p.classList.toggle('active', on);
    });
    if (location.hash !== '#' + tab) history.replaceState(null, '', '#' + tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  $('#navMenu').addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); if (b) switchTab(b.dataset.tab); });
  $('#mobileDock').addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); if (b) switchTab(b.dataset.tab); });
  $('#brandLink').addEventListener('click', (e) => { e.preventDefault(); switchTab('photo'); });
  window.addEventListener('hashchange', () => switchTab(location.hash.slice(1) || 'photo'));

  /* Render */
  function render(c) {
    const s = c.settings || {};
    const p = c.profile || {};
    document.title = s.siteTitle || p.name || 'Portfolio';
    document.documentElement.style.setProperty('--accent', s.accent || '#ffffff');

    $('#logoMark').textContent = s.monogram || (p.name || 'Q')[0];
    $('#brandName').textContent = p.name || 'Portfolio';
    $('#brandRole').textContent = p.title || '';
    $('#photoHeading').textContent = s.photoHeading || 'Photo';
    $('#photoSubheading').textContent = s.photoSubheading || '';
    $('#videoHeading').textContent = s.videoHeading || 'Video';
    $('#videoSubheading').textContent = s.videoSubheading || '';

    const socials = c.socials || [];
    $('#socialLinks').innerHTML = socials
      .map((so) => `<a href="${esc(so.url)}" ${so.url.startsWith('mailto:') ? '' : 'target="_blank" rel="noopener"'} aria-label="${esc(so.label)}" title="${esc(so.label)}">${socialIcon(so)}</a>`)
      .join('');
    $('#aboutSocials').innerHTML = socials
      .map((so) => `<a href="${esc(so.url)}" ${so.url.startsWith('mailto:') ? '' : 'target="_blank" rel="noopener"'}>${socialIcon(so)}<span>${esc(so.label)} ↗</span></a>`)
      .join('');

    const topCta = $('#topContactBtn');
    const cBtn = $('#contactBtn');
    const copyBtn = $('#copyEmailBtn');
    if (p.email) {
      topCta.href = cBtn.href = 'mailto:' + p.email;
      cBtn.textContent = (p.contactButton || 'Contact Me') + ' ↗';
      topCta.hidden = cBtn.hidden = copyBtn.hidden = false;
      copyBtn.onclick = () => navigator.clipboard?.writeText(p.email).then(() => showToast('Đã sao chép ' + p.email));
    } else {
      topCta.hidden = cBtn.hidden = copyBtn.hidden = true;
    }

    // About
    $('#aboutEyebrow').textContent = s.aboutEyebrow || 'About Me';
    $('#aboutLead').textContent = p.lead || '';
    $('#aboutBio').innerHTML = (p.bio || '')
      .split(/\n\s*\n/)
      .filter(Boolean)
      .map((para) => `<p>${esc(para).replace(/\n/g, '<br>')}</p>`)
      .join('');
    $('#aboutPortrait').innerHTML = p.avatar
      ? `<img src="${esc(p.avatar)}" alt="${esc(p.name || 'Chân dung')}" />`
      : `<div class="initials">${esc(s.monogram || 'Q')}</div>`;

    const cards = c.infoCards || [];
    $('#infoGrid').hidden = !cards.length;
    $('#infoGrid').innerHTML = cards
      .map((card, i) => `
        <div class="info-card">
          <span class="info-idx">${pad2(i + 1)}</span>
          <h3>${esc(card.title)}</h3>
          <ul>${(card.items || []).map((line) => `<li>${esc(line)}</li>`).join('')}</ul>
        </div>`)
      .join('');

    const skills = c.skills || [];
    $('#skillsBlock').hidden = !skills.length;
    $('#skillsHeading').textContent = s.skillsHeading || 'Kỹ Năng Phần Mềm';
    $('#skillsSubheading').textContent = s.skillsSubheading || '';
    $('#skillsGrid').innerHTML = skills
      .map((sk) => `
        <div class="skill-card">
          <div class="skill-badge">${esc(sk.code || sk.name.slice(0, 2))}</div>
          <div class="skill-name">${esc(sk.name)}</div>
        </div>`)
      .join('');

    // Albums & Video Groups
    albums = c.albums || [];
    videoGroups = c.videoGroups || [];
    const totalVideos = videoGroups.reduce((n, g) => n + (g.videos || []).length, 0);
    $('#photoCount').textContent = albums.length || '';
    $('#videoCount').textContent = totalVideos || '';

    renderAlbums();
    renderVideoFilters();
    renderVideoGroups('all');

    if (location.hash) switchTab(location.hash.slice(1));
  }

  /* ---------------- PHOTO ALBUMS ---------------- */
  function renderAlbums() {
    $('#photoEmpty').hidden = albums.length > 0;
    $('#albumGrid').innerHTML = albums
      .map((a, i) => {
        const cover = a.cover || (a.photos && a.photos[0] ? a.photos[0].src : '');
        const count = (a.photos || []).length;
        return `
          <article class="album-card" data-album="${i}">
            <div class="album-cover">
              ${cover ? `<img src="${esc(cover)}" alt="${esc(a.title)}" loading="lazy" />` : '<div class="no-img">Chưa có ảnh</div>'}
              <div class="album-badges">
                <span class="album-num">${pad2(i + 1)}</span>
                <span class="album-count">${count} ảnh</span>
              </div>
            </div>
            <div class="album-body">
              ${a.subtitle ? `<span class="album-sub">${esc(a.subtitle)}</span>` : ''}
              <h2 class="album-title">${esc(a.title)}</h2>
              ${a.description ? `<p class="album-desc">${esc(a.description)}</p>` : ''}
              <span class="album-cta">Xem album <span>→</span></span>
            </div>
          </article>`;
      })
      .join('');
  }

  $('#albumGrid').addEventListener('click', (e) => {
    const card = e.target.closest('.album-card');
    if (card) openAlbum(Number(card.dataset.album));
  });

  /* Horizontal Swipe Album Viewer */
  const av = $('#albumViewer');
  const avTrack = $('#avTrack');
  const avStrip = $('#avStrip');
  let avPhotos = [];
  let avIndex = 0;

  function openAlbum(albumIdx) {
    const a = albums[albumIdx];
    if (!a || !(a.photos || []).length) { showToast('Album này chưa có ảnh'); return; }
    avPhotos = a.photos;
    avIndex = 0;
    $('#avTitle').textContent = a.title;
    $('#avSub').textContent = a.subtitle || a.description || '';

    avTrack.innerHTML = avPhotos
      .map((p) => `
        <div class="v-slide">
          <img src="${esc(p.src)}" alt="${esc(p.title)}" loading="lazy" draggable="false" />
          ${p.title || p.description ? `<div class="v-slide-cap">${p.title ? `<h3>${esc(p.title)}</h3>` : ''}${p.description ? `<p>${esc(p.description)}</p>` : ''}</div>` : ''}
        </div>`)
      .join('');

    avStrip.hidden = avPhotos.length <= 1;
    avStrip.innerHTML = avPhotos
      .map((p, i) => `<button data-i="${i}" aria-label="Ảnh ${i + 1}"><img src="${esc(p.src)}" loading="lazy" /></button>`)
      .join('');

    $('#avPrev').hidden = $('#avNext').hidden = avPhotos.length <= 1;
    av.hidden = false;
    document.body.style.overflow = 'hidden';
    avTrack.scrollTo({ left: 0, behavior: 'instant' });
    syncAlbumUI(0);
  }

  function closeAlbum() {
    av.hidden = true;
    avTrack.innerHTML = '';
    document.body.style.overflow = '';
  }

  function goAlbumSlide(i) {
    if (!avPhotos.length) return;
    const next = (i + avPhotos.length) % avPhotos.length;
    avTrack.scrollTo({ left: next * avTrack.clientWidth, behavior: 'smooth' });
    syncAlbumUI(next);
  }

  function syncAlbumUI(i) {
    avIndex = i;
    $('#avCounter').textContent = `${pad2(i + 1)} / ${pad2(avPhotos.length)}`;
    $$('button', avStrip).forEach((b, idx) => {
      const on = idx === i;
      b.classList.toggle('active', on);
      if (on) b.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    });
  }

  let scrollTick;
  avTrack.addEventListener('scroll', () => {
    clearTimeout(scrollTick);
    scrollTick = setTimeout(() => {
      const w = avTrack.clientWidth;
      if (!w) return;
      const idx = Math.round(avTrack.scrollLeft / w);
      if (idx !== avIndex && idx >= 0 && idx < avPhotos.length) syncAlbumUI(idx);
    }, 50);
  }, { passive: true });

  // Vertical mouse wheel scrolls horizontally inside album viewer
  avTrack.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      avTrack.scrollBy({ left: e.deltaY * 1.4, behavior: 'auto' });
    }
  }, { passive: false });

  avStrip.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-i]');
    if (b) goAlbumSlide(Number(b.dataset.i));
  });
  $('#avClose').onclick = closeAlbum;
  $('#avPrev').onclick = () => goAlbumSlide(avIndex - 1);
  $('#avNext').onclick = () => goAlbumSlide(avIndex + 1);

  /* ---------------- VIDEO GROUPS ---------------- */
  function renderVideoFilters() {
    const box = $('#videoGroupFilters');
    if (videoGroups.length <= 1) { box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = [['all', 'Tất cả'], ...videoGroups.map((g) => [g.id, `${g.title} (${(g.videos || []).length})`])]
      .map(([k, l], i) => `<button data-g="${esc(k)}" class="${i === 0 ? 'active' : ''}">${esc(l)}</button>`)
      .join('');
    box.onclick = (e) => {
      const b = e.target.closest('button[data-g]');
      if (!b) return;
      $$('button', box).forEach((x) => x.classList.toggle('active', x === b));
      renderVideoGroups(b.dataset.g);
    };
  }

  function renderVideoGroups(filterId) {
    const list = filterId === 'all' ? videoGroups : videoGroups.filter((g) => g.id === filterId);
    const hasAny = list.some((g) => (g.videos || []).length > 0) || list.length > 0;
    $('#videoEmpty').hidden = hasAny;

    $('#videoGroups').innerHTML = list
      .map((g, gi) => {
        const vids = g.videos || [];
        return `
          <section class="vgroup">
            <div class="vgroup-head">
              <div>
                <div class="vgroup-title-row">
                  <span class="vgroup-num">${pad2(gi + 1)}</span>
                  <h2>${esc(g.title)}</h2>
                </div>
                ${g.description ? `<p class="vgroup-desc">${esc(g.description)}</p>` : ''}
              </div>
              <span class="vgroup-count">${vids.length} video</span>
            </div>
            ${vids.length ? `
              <div class="video-grid">
                ${vids.map((v, vi) => {
                  let thumb;
                  if (v.poster) thumb = `<img src="${esc(v.poster)}" alt="${esc(v.title)}" loading="lazy" />`;
                  else if (v.type === 'video') thumb = `<video src="${esc(v.src)}#t=0.5" muted playsinline preload="metadata"></video>`;
                  else thumb = embedThumb(v.src) ? `<img src="${esc(embedThumb(v.src))}" alt="${esc(v.title)}" loading="lazy" />` : '';
                  return `
                    <div class="video-card" data-gid="${esc(g.id)}" data-vi="${vi}">
                      ${thumb}
                      <span class="reel-tag">${pad2(vi + 1)}</span>
                      <span class="play-badge"></span>
                      ${v.title ? `<div class="video-caption"><h3>${esc(v.title)}</h3></div>` : ''}
                    </div>`;
                }).join('')}
              </div>` : '<p class="empty" style="padding:24px 0">Nhóm này chưa có video.</p>'}
          </section>`;
      })
      .join('');
  }

  $('#videoGroups').addEventListener('click', (e) => {
    const card = e.target.closest('.video-card');
    if (!card) return;
    const grp = videoGroups.find((g) => g.id === card.dataset.gid);
    if (grp) openVideoModal(grp, Number(card.dataset.vi));
  });

  /* Cinema Video Modal */
  const vm = $('#videoModal');
  const vmStrip = $('#vmStrip');
  let vmList = [];
  let vmIndex = 0;

  function openVideoModal(group, index) {
    vmList = group.videos || [];
    if (!vmList.length) return;
    $('#vmGroupTitle').textContent = group.title;
    vmStrip.hidden = vmList.length <= 1;
    vmStrip.innerHTML = vmList
      .map((v, i) => {
        const t = v.poster || embedThumb(v.src);
        return `<button data-i="${i}" aria-label="Video ${i + 1}">${t ? `<img src="${esc(t)}" loading="lazy" />` : pad2(i + 1)}</button>`;
      })
      .join('');
    $('#vmPrev').hidden = $('#vmNext').hidden = vmList.length <= 1;
    vm.hidden = false;
    document.body.style.overflow = 'hidden';
    showVideoSlide(index);
  }

  function showVideoSlide(index) {
    vmIndex = (index + vmList.length) % vmList.length;
    const v = vmList[vmIndex];
    $('#vmMedia').innerHTML = v.type === 'video'
      ? `<video src="${esc(v.src)}" ${v.poster ? `poster="${esc(v.poster)}"` : ''} controls autoplay playsinline></video>`
      : `<iframe src="${esc(embedUrl(v.src))}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    $('#vmVideoTitle').textContent = v.title || `Video ${pad2(vmIndex + 1)}`;
    $('#vmCounter').textContent = `${pad2(vmIndex + 1)} / ${pad2(vmList.length)}`;
    $('#vmCaption').innerHTML = (v.title ? `<h3>${esc(v.title)}</h3>` : '') + (v.description ? `<p>${esc(v.description)}</p>` : '');
    $$('button', vmStrip).forEach((b, i) => {
      const on = i === vmIndex;
      b.classList.toggle('active', on);
      if (on) b.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    });
  }

  function closeVideoModal() {
    vm.hidden = true;
    $('#vmMedia').innerHTML = '';
    document.body.style.overflow = '';
  }
  vmStrip.addEventListener('click', (e) => { const b = e.target.closest('button[data-i]'); if (b) showVideoSlide(Number(b.dataset.i)); });
  $('#vmClose').onclick = closeVideoModal;
  $('#vmPrev').onclick = () => showVideoSlide(vmIndex - 1);
  $('#vmNext').onclick = () => showVideoSlide(vmIndex + 1);
  $('#vmStage').addEventListener('click', (e) => { if (e.target === $('#vmStage')) closeVideoModal(); });

  /* Global Keyboard Shortcuts */
  document.addEventListener('keydown', (e) => {
    if (!av.hidden) {
      if (e.key === 'Escape') closeAlbum();
      if (e.key === 'ArrowLeft') goAlbumSlide(avIndex - 1);
      if (e.key === 'ArrowRight') goAlbumSlide(avIndex + 1);
    } else if (!vm.hidden) {
      if (e.key === 'Escape') closeVideoModal();
      if (e.key === 'ArrowLeft') showVideoSlide(vmIndex - 1);
      if (e.key === 'ArrowRight') showVideoSlide(vmIndex + 1);
    }
  });
})();
