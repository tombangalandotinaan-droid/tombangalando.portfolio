document.addEventListener('DOMContentLoaded', () => {
  const nodes = Array.from(document.querySelectorAll('.skill-node'));
  const title = document.getElementById('skill-detail-title');
  const copy = document.getElementById('skill-detail-copy');
  const detailIcon = document.getElementById('skill-detail-icon');

  const iconSources = {
    'HTML/CSS': 'https://cdn.simpleicons.org/css3/1572B6',
    JavaScript: 'https://cdn.simpleicons.org/javascript/F7DF1E',
    jQuery: 'https://cdn.simpleicons.org/jquery/0769AD',
    AJAX: 'https://cdn.simpleicons.org/javascript/F7DF1E',
    PHP: 'https://cdn.simpleicons.org/php/777BB4',
    'CodeIgniter 4': 'https://cdn.simpleicons.org/codeigniter/EF4223',
    Python: 'https://cdn.simpleicons.org/python/3776AB',
    'C#': 'img/skills/csharp.svg',
    Java: 'https://cdn.simpleicons.org/openjdk/ED8B00',
    'MySQL / MySQLi': 'https://cdn.simpleicons.org/mysql/4479A1',
    'Google OAuth': 'https://cdn.simpleicons.org/google/4285F4',
    'PayPal Sandbox': 'https://cdn.simpleicons.org/paypal/003087',
    'Git & GitHub': 'https://cdn.simpleicons.org/git/F05032',
    'VS Code': 'img/skills/vscode.svg',
    XAMPP: 'https://cdn.simpleicons.org/xampp/FB7A24',
    Unity: 'https://cdn.simpleicons.org/unity/000000',
    Figma: 'https://cdn.simpleicons.org/figma/F24E1E',
    Blender: 'https://cdn.simpleicons.org/blender/F5792A',
    ChatGPT: 'img/skills/chatgpt.svg',
    Gemini: 'img/skills/gemini.svg',
    Codex: 'img/skills/codex.svg',
    Antigravity: 'https://antigravity.google/assets/image/brand/antigravity-icon__full-color.svg'
  };

  const symbolIcons = {
    database: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>',
    api: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4H5a2 2 0 0 0-2 2v3a3 3 0 0 1 0 6v3a2 2 0 0 0 2 2h3m8-16h3a2 2 0 0 1 2 2v3a3 3 0 0 0 0 6v3a2 2 0 0 1-2 2h-3M9 12h6m-3-3v6"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/></svg>'
  };

  function showSkillIcon(skillName) {
    if (!detailIcon) return;
    const symbol = skillName === 'SQL' || skillName === 'Database Design' ? 'database'
      : skillName === 'REST APIs' ? 'api'
      : skillName === 'Authentication & RBAC' ? 'shield'
      : skillName === 'Testing & QA' ? 'check'
      : null;

    detailIcon.replaceChildren();
    detailIcon.setAttribute('aria-label', `${skillName} icon`);
    if (symbol) {
      detailIcon.innerHTML = symbolIcons[symbol];
      return;
    }

    const src = iconSources[skillName];
    if (!src) {
      detailIcon.textContent = skillName.slice(0, 2).toUpperCase();
      return;
    }

    const image = document.createElement('img');
    image.src = src;
    image.alt = '';
    image.onerror = () => {
      const initials = skillName.split(/\s+/).map((part) => part[0]).join('').slice(0, 3).toUpperCase();
      detailIcon.replaceChildren();
      detailIcon.textContent = initials;
    };
    detailIcon.append(image);
  }

  nodes.forEach((node) => {
    node.addEventListener('click', () => {
      nodes.forEach((item) => {
        item.classList.remove('is-selected');
        item.setAttribute('aria-pressed', 'false');
      });
      node.classList.add('is-selected');
      node.setAttribute('aria-pressed', 'true');
      title.textContent = node.dataset.name;
      copy.textContent = node.dataset.description;
      showSkillIcon(node.dataset.name);
    });
    node.setAttribute('aria-pressed', 'false');
  });

  const toggle = document.querySelector('.skills-menu-toggle');
  const nav = document.getElementById('skills-mobile-nav');
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
});
