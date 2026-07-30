/* ===================================
   BOULADO STUDIO'S — script.js
   =================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ---- LANGUAGE SWITCHER ----
  const translations = {
    en: {
      'nav.start':'Start','nav.about':'About','nav.projects':'Projects','nav.team':'Team','nav.contact':'Contact','nav.hire':'Get Hired',
      'selector.tag':'// choose your destination','selector.title':'Boulado ecosystem:<br /><em>studio or personal portfolio</em>','selector.sub':"Pick a banner to continue with the studio page or open BouladoS' personal portfolio.",'selector.studio':'Roblox development studio, team portfolio, projects and hiring.','selector.personal':'Personal red portfolio for Game Design, Environment Art, building and creative direction.','selector.openStudio':'Open studio ↓','selector.openPersonal':'Open personal portfolio →',
      'hire.tag':'// get hired','hire.title':"Want to join<br /><em>Boulado Studio's?</em>",'hire.sub':'Use the custom form link to send your application and portfolio.','hire.button':'Open hiring form',
      'personal.nav.home':'Home','personal.nav.projects':'Projects','personal.nav.tech':'Technical info','personal.nav.contact':'Contact','personal.eyebrow':'Personal creative portfolio','personal.heroAccent':'Game worlds with identity','personal.subtitle':'Game Designer, Environment Artist, Builder and Creative Director focused on Roblox experiences with strong visual direction, optimized delivery and memorable worlds.','personal.ctaProjects':'See projects','personal.ctaContact':'Contact me','personal.aboutTag':'// roles','personal.aboutTitle':'Creative direction,<br /><em>building and design</em>','personal.projectsTag':'// projects','personal.projectsTitle':'Main projects<br /><em>and misc archive</em>','personal.projectsSub':'Add your screenshots here and tag each card by style.','personal.main':'Main','personal.misc':'Misc','personal.mainTitle':'Main','personal.cardDesc':'Replace this card with one of your strongest projects and screenshots.','personal.miscTitle':'Misc','personal.miscSub':'Hidden-style archive for extra projects that can be opened from the Misc button.','personal.miscDesc':'Use this area for the large volume of secondary or experimental works.','personal.techTag':'// technical information','personal.techTitle':'Methods, optimization<br /><em>organization and delivery</em>','personal.techSub':'Add your docs link below with your technical methods.','personal.docsButton':'Open technical docs','personal.contactTag':'// contact','personal.contactTitle':"Let's build<br /><em>something strong</em>"
    },
    pt: {
      'nav.start':'Início','nav.about':'Sobre','nav.projects':'Projetos','nav.team':'Equipe','nav.contact':'Contato','nav.hire':'Seja Contratado',
      'selector.tag':'// escolha seu destino','selector.title':'Ecossistema Boulado:<br /><em>studio ou portfólio pessoal</em>','selector.sub':'Escolha um banner para continuar no site do studio ou abrir o portfólio pessoal do BouladoS.','selector.studio':'Studio de desenvolvimento Roblox, portfólio da equipe, projetos e contratação.','selector.personal':'Portfólio pessoal vermelho para Game Design, Environment Art, building e direção criativa.','selector.openStudio':'Abrir studio ↓','selector.openPersonal':'Abrir portfólio pessoal →',
      'hire.tag':'// seja contratado','hire.title':"Quer entrar no<br /><em>Boulado Studio's?</em>",'hire.sub':'Use o link personalizado do formulário para enviar sua aplicação e portfólio.','hire.button':'Abrir formulário',
      'personal.nav.home':'Início','personal.nav.projects':'Projetos','personal.nav.tech':'Informações técnicas','personal.nav.contact':'Contato','personal.eyebrow':'Portfólio criativo pessoal','personal.heroAccent':'Mundos com identidade','personal.subtitle':'Game Designer, Environment Artist, Builder e Creative Director focado em experiências Roblox com direção visual forte, entrega otimizada e mundos memoráveis.','personal.ctaProjects':'Ver projetos','personal.ctaContact':'Falar comigo','personal.aboutTag':'// funções','personal.aboutTitle':'Direção criativa,<br /><em>building e design</em>','personal.projectsTag':'// projetos','personal.projectsTitle':'Projetos principais<br /><em>e arquivo misc</em>','personal.projectsSub':'Coloque suas screenshots aqui e marque cada card por estilo.','personal.main':'Principais','personal.misc':'Misc','personal.mainTitle':'Principais','personal.cardDesc':'Substitua este card por um dos seus projetos mais fortes e screenshots.','personal.miscTitle':'Misc','personal.miscSub':'Arquivo estilo oculto para projetos extras que pode ser aberto pelo botão Misc.','personal.miscDesc':'Use esta área para o grande volume de trabalhos secundários ou experimentais.','personal.techTag':'// informações técnicas','personal.techTitle':'Métodos, otimização<br /><em>organização e entrega</em>','personal.techSub':'Adicione abaixo o link do docs com seus métodos técnicos.','personal.docsButton':'Abrir docs técnico','personal.contactTag':'// contato','personal.contactTitle':'Vamos construir<br /><em>algo forte</em>'
    }
  };
  const applyLanguage = (lang) => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(el => { const v = translations[lang][el.dataset.i18n]; if (v) el.textContent = v; });
    document.querySelectorAll('[data-i18n-html]').forEach(el => { const v = translations[lang][el.dataset.i18nHtml]; if (v) el.innerHTML = v; });
    localStorage.setItem('boulado-language', lang);
  };
  let currentLanguage = localStorage.getItem('boulado-language') || 'en';
  applyLanguage(currentLanguage);
  document.querySelectorAll('[data-language-toggle]').forEach(btn => btn.addEventListener('click', () => {
    currentLanguage = currentLanguage === 'en' ? 'pt' : 'en';
    applyLanguage(currentLanguage);
  }));

  // ---- LOADER ----
  const loader     = document.getElementById('loader');
  const loaderFill = document.getElementById('loader-fill');
  let progress = 0;

  const fillInterval = setInterval(() => {
    progress += Math.random() * 18 + 8;
    if (progress >= 100) {
      progress = 100;
      clearInterval(fillInterval);
      setTimeout(() => {
        if (loader) loader.classList.add('hidden');
        document.body.style.overflow = '';
        // Trigger first visible reveals
        observeReveal();
      }, 300);
    }
    if (loaderFill) loaderFill.style.width = progress + '%';
    const loaderText = document.querySelector('.loader-text');
    if (loaderText) loaderText.textContent =
      progress < 40  ? 'Carregando Assets...'  :
      progress < 70  ? 'Iniciando Engine...'   :
      progress < 90  ? 'Construindo Mundo...'  :
      'Pronto!';
  }, 120);

  document.body.style.overflow = 'hidden';

  // ---- CUSTOM CURSOR ----
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  let mouseX = 0, mouseY = 0;
  let followX = 0, followY = 0;

  if (window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top  = mouseY + 'px';
    });

    const animateCursor = () => {
      followX += (mouseX - followX) * 0.12;
      followY += (mouseY - followY) * 0.12;
      follower.style.left = followX + 'px';
      follower.style.top  = followY + 'px';
      requestAnimationFrame(animateCursor);
    };
    animateCursor();
  }

  // ---- NAV SCROLL ----
  const nav = document.getElementById('nav');
  const handleNavScroll = () => {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // ---- MOBILE NAV ----
  const navToggle = document.getElementById('nav-toggle');
  const navLinks  = document.getElementById('nav-links');

  if (navToggle && navLinks) navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close on link click
  if (navLinks) navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // ---- SMOOTH SCROLL for anchor links ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'));
        const top  = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ---- BACK TO TOP ----
  const backToTop = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
  if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // ---- REVEAL ON SCROLL ----
  function observeReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(el => io.observe(el));
  }

  // ---- HERO PARTICLES ----
  const particlesContainer = document.getElementById('hero-particles');
  if (particlesContainer) {
    const count = window.matchMedia('(max-width: 640px)').matches ? 15 : 35;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.cssText = `
        left: ${Math.random() * 100}%;
        top:  ${Math.random() * 100}%;
        width: ${Math.random() > 0.7 ? 2 : 1}px;
        height: ${Math.random() > 0.7 ? 2 : 1}px;
        animation-duration: ${8 + Math.random() * 16}s;
        animation-delay: ${Math.random() * 10}s;
        opacity: ${0.3 + Math.random() * 0.5};
      `;
      particlesContainer.appendChild(p);
    }
  }

  // ---- COUNTER ANIMATION ----
  function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const duration = 1800;
    const start = performance.now();

    const update = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease out
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }

  // Hero stats (animate once)
  const heroCounters = document.querySelectorAll('.hero .stat-num[data-target]');
  let heroCountersDone = false;

  const heroIo = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !heroCountersDone) {
      heroCountersDone = true;
      heroCounters.forEach(el => animateCounter(el));
    }
  }, { threshold: 0.5 });
  heroCounters.forEach(el => heroIo.observe(el));

  // About / stats bar counters
  const counters = document.querySelectorAll('.counter[data-target]');
  const counterIo = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterIo.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => counterIo.observe(el));

  // ---- PROJECT FILTER ----
  const filterBtns  = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('#projects-grid .project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      projectCards.forEach(card => {
        const cat = card.dataset.category;
        const show = filter === 'all' || cat === filter;
        card.style.transition = 'opacity 0.3s, transform 0.3s';
        if (show) {
          card.classList.remove('hidden');
          requestAnimationFrame(() => {
            card.style.opacity = '1';
            card.style.transform = '';
          });
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => card.classList.add('hidden'), 300);
        }
      });
    });
  });

  // ---- 3D TILT on team cards ----
  const teamCards = document.querySelectorAll('.team-card-inner');
  teamCards.forEach(card => {
    const parent = card.parentElement;
    parent.addEventListener('mousemove', e => {
      if (window.matchMedia('(pointer: fine)').matches) {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width  - 0.5;
        const y = (e.clientY - rect.top)  / rect.height - 0.5;
        card.style.transform = `
          translateY(-6px)
          rotateX(${-y * 8}deg)
          rotateY(${x * 8}deg)
        `;
      }
    });
    parent.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ---- CONTACT FORM ----
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      const btn = form.querySelector('button[type="submit"]');
      const originalHTML = btn.innerHTML;
      btn.innerHTML = `
        <span>Mensagem Enviada!</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      `;
      btn.style.background = '#4CAF50';
      btn.style.borderColor = '#4CAF50';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
        btn.style.borderColor = '';
        btn.disabled = false;
        form.reset();
      }, 3000);
    });

    // Add glow effect on input focus
    form.querySelectorAll('input, textarea, select').forEach(el => {
      el.addEventListener('focus', () => {
        el.parentElement.style.transform = 'scale(1.01)';
      });
      el.addEventListener('blur', () => {
        el.parentElement.style.transform = '';
      });
    });
  }

  // ---- NAV ACTIVE LINK on scroll ----
  const sections = document.querySelectorAll('section[id]');
  const navLinksAll = document.querySelectorAll('.nav-link');

  const sectionIo = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinksAll.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          if (link.classList.contains('active')) {
            link.style.color = 'var(--gold)';
          } else {
            link.style.color = '';
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionIo.observe(s));

  // ---- HERO TITLE subtle mouse parallax ----
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', e => {
      const x = (e.clientX / window.innerWidth  - 0.5) * 10;
      const y = (e.clientY / window.innerHeight - 0.5) * 6;
      heroTitle.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
  }

  // ---- GLITCH effect on logo hover ----
  const logoEls = document.querySelectorAll('.nav-logo .logo-text');
  logoEls.forEach(el => {
    el.closest('.nav-logo').addEventListener('mouseenter', () => {
      el.style.animation = 'glitch 0.3s steps(2) forwards';
    });
    el.closest('.nav-logo').addEventListener('mouseleave', () => {
      el.style.animation = '';
    });
  });

  // Inject glitch keyframes
  const glitchStyle = document.createElement('style');
  glitchStyle.textContent = `
    @keyframes glitch {
      0%   { transform: none; }
      20%  { transform: translateX(-2px) skewX(-3deg); clip-path: inset(20% 0 40% 0); }
      40%  { transform: translateX(2px) skewX(3deg);  clip-path: inset(60% 0 10% 0); }
      60%  { transform: translateX(-1px); }
      80%  { transform: translateX(1px);  clip-path: none; }
      100% { transform: none; }
    }
  `;
  document.head.appendChild(glitchStyle);

});
