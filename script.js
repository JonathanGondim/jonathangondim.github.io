/**
 * Jonathan.dev — Portfolio Interactions (Vanilla JS)
 * Sem dependências externas; pronto para navegador, Vercel ou qualquer hospedagem estática.
 */

document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  // CONFIGURAÇÃO RÁPIDA (edite seus dados aqui se desejar)
  // =========================================================================
  const CONFIG = {
    contactEmail: 'contato@jonathan.dev',
    whatsappNumber: '5500000000000', // Formato: DDI + DDD + Número (somente dígitos)
    // Opcional: cole aqui uma URL do Formspree ou Web3Forms para envio direto via AJAX.
    // Se vazio, o formulário prepara o envio via cliente de e-mail (mailto) + opção WhatsApp.
    formEndpoint: '',
  };

  // =========================================================================
  // 1. ANO AUTOMÁTICO NO FOOTER
  // =========================================================================
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // =========================================================================
  // 2. MENU MOBILE
  // =========================================================================
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  const setMobileMenu = (isOpen) => {
    if (!mobileMenu || !mobileBtn) return;
    mobileMenu.classList.toggle('hidden', !isOpen);
    iconOpen?.classList.toggle('hidden', isOpen);
    iconClose?.classList.toggle('hidden', !isOpen);
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
  };

  mobileBtn?.addEventListener('click', () => {
    const isCurrentlyOpen = mobileBtn.getAttribute('aria-expanded') === 'true';
    setMobileMenu(!isCurrentlyOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  // =========================================================================
  // 3. NAVBAR SCROLL STATE & SCROLLSPY
  // =========================================================================
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  const handleScroll = () => {
    const scrollY = window.scrollY;

    if (navbar) {
      navbar.classList.toggle('navbar-scrolled', scrollY > 16);
    }

    let currentSectionId = 'sobre';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (scrollY >= sectionTop) {
        currentSectionId = section.getAttribute('id') || currentSectionId;
      }
    });

    navLinks.forEach((link) => {
      const targetId = link.getAttribute('href')?.replace('#', '');
      link.classList.toggle('active', targetId === currentSectionId);
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // =========================================================================
  // 4. SCROLL REVEAL (IntersectionObserver)
  // =========================================================================
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // =========================================================================
  // 5. COPIAR E-MAIL PARA A ÁREA DE TRANSFERÊNCIA
  // =========================================================================
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const emailTextEl = document.getElementById('contact-email-text');

  copyEmailBtn?.addEventListener('click', async () => {
    const email = emailTextEl?.textContent?.trim() || CONFIG.contactEmail;
    try {
      await navigator.clipboard.writeText(email);
      const originalLabel = copyEmailBtn.textContent;
      copyEmailBtn.textContent = 'Copiado!';
      copyEmailBtn.classList.add('text-emerald-300', 'border-emerald-500/40');
      setTimeout(() => {
        copyEmailBtn.textContent = originalLabel;
        copyEmailBtn.classList.remove('text-emerald-300', 'border-emerald-500/40');
      }, 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });

  // =========================================================================
  // 6. MODAL DE CREDENCIAIS (para links ainda com href="#")
  // =========================================================================
  const certModal = document.getElementById('cert-modal');
  const certModalTitle = document.getElementById('cert-modal-title');
  const certModalArea = document.getElementById('cert-modal-area');
  const certModalClose = document.getElementById('cert-modal-close');
  const certModalOk = document.getElementById('cert-modal-ok');
  const certButtons = document.querySelectorAll('.cert-btn');

  const closeCertModal = () => {
    if (!certModal) return;
    certModal.classList.add('hidden');
    certModal.classList.remove('flex');
    document.body.style.overflow = '';
  };

  certButtons.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      const href = btn.getAttribute('href');
      if (href && href !== '#') {
        btn.setAttribute('target', '_blank');
        btn.setAttribute('rel', 'noopener noreferrer');
        return;
      }

      event.preventDefault();
      if (!certModal) return;

      if (certModalTitle) {
        certModalTitle.textContent = btn.getAttribute('data-cert-title') || 'Certificação';
      }
      if (certModalArea) {
        certModalArea.textContent = btn.getAttribute('data-cert-area') || 'Credencial Técnica';
      }

      certModal.classList.remove('hidden');
      certModal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    });
  });

  certModalClose?.addEventListener('click', closeCertModal);
  certModalOk?.addEventListener('click', closeCertModal);
  certModal?.addEventListener('click', (event) => {
    if (event.target === certModal) closeCertModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeCertModal();
      setMobileMenu(false);
    }
  });

  // =========================================================================
  // 7. FORMULÁRIO DE CONTATO RÁPIDO
  // =========================================================================
  const contactForm = document.getElementById('contact-form');
  const feedbackEl = document.getElementById('form-feedback');
  const submitBtn = document.getElementById('submit-btn');

  const showFeedback = (type, htmlMessage) => {
    if (!feedbackEl) return;
    feedbackEl.classList.remove(
      'hidden',
      'bg-emerald-500/10',
      'border-emerald-500/30',
      'text-emerald-300',
      'bg-red-500/10',
      'border-red-500/30',
      'text-red-300'
    );

    if (type === 'success') {
      feedbackEl.classList.add('bg-emerald-500/10', 'border-emerald-500/30', 'text-emerald-300');
    } else {
      feedbackEl.classList.add('bg-red-500/10', 'border-red-500/30', 'text-red-300');
    }

    feedbackEl.innerHTML = htmlMessage;
  };

  contactForm?.addEventListener('submit', async (event) => {
    event.preventDefault();

    const name = document.getElementById('name')?.value.trim() || '';
    const email = document.getElementById('email')?.value.trim() || '';
    const subject = document.getElementById('subject')?.value.trim() || '';
    const message = document.getElementById('message')?.value.trim() || '';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !subject || !message) {
      showFeedback('error', 'Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    if (!emailRegex.test(email)) {
      showFeedback('error', 'Informe um endereço de e-mail válido.');
      return;
    }

    // Se houver endpoint configurado (ex: Formspree), envia via fetch
    if (CONFIG.formEndpoint) {
      try {
        if (submitBtn) submitBtn.disabled = true;
        const response = await fetch(CONFIG.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, subject, message }),
        });

        if (response.ok) {
          showFeedback('success', 'Mensagem enviada com sucesso! Obrigado pelo contato — responderei em breve.');
          contactForm.reset();
        } else {
          showFeedback('error', 'Não foi possível enviar no momento. Tente via WhatsApp ou e-mail direto.');
        }
      } catch {
        showFeedback('error', 'Erro de conexão ao enviar. Utilize o e-mail ou WhatsApp ao lado.');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
      return;
    }

    // Modo padrão (sem backend): abre mailto preenchido e oferece link direto para WhatsApp
    const mailBody = `Olá Jonathan,\n\nNome: ${name}\nE-mail: ${email}\n\nMensagem:\n${message}`;
    const mailtoUrl = `mailto:${CONFIG.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailBody)}`;
    const waText = `Olá Jonathan! Sou ${name} (${email}). Assunto: ${subject}. Mensagem: ${message}`;
    const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(waText)}`;

    showFeedback(
      'success',
      `Mensagem preparada com sucesso! Abrindo seu aplicativo de e-mail... Caso prefira, <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-cyan-300 hover:text-white">enviar pelo WhatsApp &rarr;</a>`
    );

    window.location.href = mailtoUrl;
    contactForm.reset();
  });

  // =========================================================================
  // 8. PLAYER DE VÍDEO DE APRESENTAÇÃO (HERO)
  // =========================================================================
  const introVideo = document.getElementById('intro-video');
  const videoPlayOverlay = document.getElementById('video-play-overlay');
  const videoPlaceholder = document.getElementById('video-placeholder');

  if (introVideo) {
    const sources = introVideo.querySelectorAll('source');
    const lastSource = sources[sources.length - 1];

    const showVideoReady = () => {
      videoPlaceholder?.classList.add('hidden');
      if (introVideo.paused) {
        videoPlayOverlay?.classList.remove('hidden');
      }
    };

    const showVideoFallback = () => {
      videoPlayOverlay?.classList.add('hidden');
      videoPlaceholder?.classList.remove('hidden');
    };

    if (introVideo.readyState >= 1) {
      showVideoReady();
    } else if (introVideo.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
      showVideoFallback();
    }

    introVideo.addEventListener('loadedmetadata', showVideoReady);
    introVideo.addEventListener('canplay', showVideoReady);
    introVideo.addEventListener('error', showVideoFallback);
    lastSource?.addEventListener('error', showVideoFallback);

    videoPlayOverlay?.addEventListener('click', () => {
      introVideo.play().catch(() => {});
    });

    introVideo.addEventListener('play', () => {
      videoPlayOverlay?.classList.add('hidden');
    });

    introVideo.addEventListener('ended', () => {
      videoPlayOverlay?.classList.remove('hidden');
    });
  }
});
