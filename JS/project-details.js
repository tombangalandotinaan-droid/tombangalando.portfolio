document.addEventListener('DOMContentLoaded', () => {
  const projectSection = document.querySelector('.projects-section');
  if (!projectSection) return;

  const projectInfo = [
    {
      role: 'Backend Developer · Capstone (DEV CORE)',
      contributions: [
        'Built backend modules with CodeIgniter 4, PHP, and MySQL.',
        'Designed database schema, REST APIs, and authentication flows.',
        'Implemented RBAC, audit logs, and sensitive record protection.',
        'Collaborated with the DEV CORE team using Git and GitHub.'
      ]
    },
    {
      role: 'School Activity · Web Application',
      contributions: [
        'Created a responsive restaurant website and digital menu.',
        'Added interactive cart behavior and live opening hours.',
        'Designed a table booking and reservation interface.'
      ]
    },
    {
      role: 'UI/UX Systems · Commercial Redesign',
      contributions: [
        'Redesigned the digital storefront and customer navigation.',
        'Created high-fidelity prototypes and a unified component system.',
        'Structured interaction flows for the Lee Plaza experience.'
      ]
    }
  ];

  const cards = Array.from(projectSection.querySelectorAll('.project-card'));
  if (!cards.length) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'project-detail-dialog';
  dialog.setAttribute('aria-label', 'Project details');
  dialog.innerHTML = `
    <article class="project-detail__panel">
      <header class="project-detail__header">
        <div><p class="project-detail__eyebrow"></p><h2 class="project-detail__title"></h2></div>
        <button class="project-detail__close" type="button" aria-label="Close project details">×</button>
      </header>
      <div class="project-detail__body">
        <div class="project-detail__visual"></div>
        <p class="project-detail__role"></p>
        <p class="project-detail__description"></p>
        <section class="project-detail__section"><h3>// KEY CONTRIBUTIONS</h3><ul class="project-detail__contributions"></ul></section>
        <section class="project-detail__section"><h3>// TECHNOLOGIES &amp; TOOLS</h3><div class="project-detail__technologies"></div></section>
      </div>
      <footer class="project-detail__footer">
        <a class="project-detail__visit" target="_blank" rel="noopener noreferrer">Visit project ↗</a>
        <button class="project-detail__back" type="button">← Return to Projects</button>
      </footer>
    </article>`;
  document.body.append(dialog);

  let activeCard = null;
  let closeTimer = 0;

  function closeDetails() {
    if (!dialog.open) return;
    const panel = dialog.querySelector('.project-detail__panel');
    panel.classList.add('is-closing');
    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      if (dialog.open) dialog.close();
    }, 180);
  }

  function openDetails(card, index) {
    activeCard = card;
    const info = projectInfo[index] || { role: '', contributions: [] };
    const title = card.querySelector('.project-title')?.textContent.trim() || 'Project';
    const category = card.querySelector('.project-tag')?.textContent.trim() || 'Selected project';
    const description = card.querySelector('.project-desc')?.textContent.trim() || '';
    const visual = card.querySelector('.project-video-wrap, .project-preview');
    const technologies = card.querySelector('.project-tech-stack');
    const panel = dialog.querySelector('.project-detail__panel');
    const visualTarget = dialog.querySelector('.project-detail__visual');
    const contributionList = dialog.querySelector('.project-detail__contributions');
    const visit = dialog.querySelector('.project-detail__visit');

    dialog.querySelector('.project-detail__eyebrow').textContent = `PROJECT ${String(index + 1).padStart(2, '0')} / ${category}`;
    dialog.querySelector('.project-detail__title').textContent = title;
    dialog.querySelector('.project-detail__role').textContent = info.role;
    dialog.querySelector('.project-detail__description').textContent = description;

    visualTarget.replaceChildren();
    if (visual) {
      const preview = visual.cloneNode(true);
      preview.classList.add('project-detail__media');
      const video = preview.querySelector('video');
      if (video) video.pause();
      visualTarget.append(preview);
    }

    contributionList.replaceChildren();
    info.contributions.forEach((contribution) => {
      const item = document.createElement('li');
      item.textContent = contribution;
      contributionList.append(item);
    });

    const technologiesTarget = dialog.querySelector('.project-detail__technologies');
    technologiesTarget.replaceChildren();
    if (technologies) technologiesTarget.append(technologies.cloneNode(true));

    if (card instanceof HTMLAnchorElement && card.href && card.origin !== window.location.origin) {
      visit.href = card.href;
      visit.hidden = false;
    } else {
      visit.removeAttribute('href');
      visit.hidden = true;
    }

    panel.classList.remove('is-closing');
    dialog.showModal();
    panel.classList.add('is-opening');
    requestAnimationFrame(() => panel.classList.remove('is-opening'));
  }

  cards.forEach((card, index) => {
    if (card.tagName !== 'A') {
      const trigger = document.createElement('button');
      trigger.className = 'project-details-trigger';
      trigger.type = 'button';
      trigger.setAttribute('aria-haspopup', 'dialog');
      trigger.textContent = 'View project details →';
      trigger.addEventListener('click', () => openDetails(card, index));
      card.querySelector('.project-body')?.append(trigger);
    }
    card.addEventListener('click', (event) => {
      if (event.target.closest('video, audio, button')) return;
      event.preventDefault();
      openDetails(card, index);
    });
  });

  dialog.querySelector('.project-detail__close').addEventListener('click', closeDetails);
  dialog.querySelector('.project-detail__back').addEventListener('click', closeDetails);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDetails();
  });
  dialog.addEventListener('close', () => {
    dialog.querySelector('.project-detail__panel').classList.remove('is-closing');
    activeCard?.focus({ preventScroll: true });
  });
});
