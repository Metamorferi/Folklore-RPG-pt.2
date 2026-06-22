/* ============================================================
   FOLKLORE RPG — menu.js
   Menu lateral puxável — componente compartilhado
   ============================================================ */

(function () {
  // Injeta HTML do menu na página
  function injectMenu(activePage) {
    const pages = [
      { href: 'index.html',     icon: '🌿', label: 'Página Inicial'    },
      { href: 'sistema.html',   icon: '📜', label: 'Sistema Folklore'  },
      { href: 'historias.html', icon: '📖', label: 'Histórias'         },
      { href: 'fichas.html',    icon: '🧾', label: 'Fichas'            },
      { href: 'dados.html',     icon: '🎲', label: 'Rolagem de Dados'  },
      { href: 'campanhas.html', icon: '⚔️',  label: 'Campanhas'        },
    ];

    const navHTML = pages.map(p => {
      const isActive = p.href === activePage ? ' class="active"' : '';
      return `<a href="${p.href}"${isActive}><span class="nav-icon">${p.icon}</span>${p.label}</a>`;
    }).join('');

    const menuHTML = `
      <!-- Toggle -->
      <button id="menu-toggle" aria-label="Abrir menu">
        <div class="hamburger">
          <span></span><span></span><span></span>
        </div>
      </button>

      <!-- Overlay -->
      <div id="overlay"></div>

      <!-- Sidebar -->
      <aside id="sidebar" role="navigation" aria-label="Menu principal">
        <div class="sidebar-header">
          <div class="sidebar-logo">Folklore</div>
          <div class="sidebar-sub">RPG de Mesa</div>
        </div>
        <div class="sidebar-ornament">❧ ✦ ❧</div>
        <nav class="sidebar-nav">
          ${navHTML}
        </nav>
        <div class="sidebar-footer">
          ✦ &nbsp; Folclore Brasileiro &nbsp; ✦
        </div>
      </aside>
    `;

    // Insere antes do #main-content
    const main = document.getElementById('main-content');
    if (main) {
      main.insertAdjacentHTML('beforebegin', menuHTML);
    } else {
      document.body.insertAdjacentHTML('afterbegin', menuHTML);
    }

    // Lógica de abertura/fechamento
    const toggle  = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');

    function openMenu() {
      sidebar.classList.add('open');
      overlay.classList.add('active');
      toggle.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
    function closeMenu() {
      sidebar.classList.remove('open');
      overlay.classList.remove('active');
      toggle.classList.remove('active');
      document.body.style.overflow = '';
    }

    toggle.addEventListener('click', () => {
      sidebar.classList.contains('open') ? closeMenu() : openMenu();
    });
    overlay.addEventListener('click', closeMenu);

    // Fecha com Escape
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  // Injeta decorações de canto SVG
  function injectCorners(container) {
    if (!container) return;
    const cornerSVG = `
      <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#C9A84C" stroke-width="1.5">
        <path d="M5 75 L5 5 L75 5" stroke-linecap="round"/>
        <path d="M5 20 Q20 5 35 12 Q22 22 15 35 Q8 22 5 20Z" fill="rgba(201,168,76,0.15)"/>
        <circle cx="18" cy="18" r="4" stroke-width="1"/>
        <path d="M12 30 Q18 22 24 30" stroke-linecap="round"/>
      </svg>`;

    ['corner-tl','corner-tr','corner-bl','corner-br'].forEach(cls => {
      const div = document.createElement('div');
      div.className = `corner-decor ${cls}`;
      div.innerHTML = cornerSVG;
      container.appendChild(div);
    });
  }

  // API pública
  window.FolkloreMenu = { injectMenu, injectCorners };
})();
