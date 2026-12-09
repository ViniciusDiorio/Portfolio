(() => {
    'use strict';

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------------------------------------------------------
       Scroll Progress Bar + Timeline Fill + Active Nav
       --------------------------------------------------------- */
    const progressEl = document.getElementById('scroll-progress');
    const timelineEl = document.getElementById('timeline');
    const timelineFill = document.getElementById('timeline-fill');
    const navLinks = document.querySelectorAll('.nav-link');
    const trackedSections = Array.from(navLinks)
        .map((a) => document.querySelector(a.getAttribute('href')))
        .filter(Boolean);

    const onScroll = () => {
        const scrollTop = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

        if (progressEl && maxScroll > 0) {
            progressEl.style.width = `${Math.min(100, (scrollTop / maxScroll) * 100)}%`;
        }

        if (timelineEl && timelineFill) {
            const rect = timelineEl.getBoundingClientRect();
            const viewH = window.innerHeight;
            const pct = Math.max(0, Math.min(1, (viewH * 0.65 - rect.top) / rect.height));
            timelineFill.style.height = `${pct * 100}%`;
        }

        if (scrollTop < 160) {
            navLinks.forEach((a) => a.classList.remove('active'));
        } else {
            let current = '';
            trackedSections.forEach((sec) => {
                if (sec.getBoundingClientRect().top <= window.innerHeight * 0.38) {
                    current = `#${sec.id}`;
                }
            });
            navLinks.forEach((a) => {
                a.classList.toggle('active', a.getAttribute('href') === current);
            });
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------------------------------------------------------
       Voltar ao topo garantido
       --------------------------------------------------------- */
    document.querySelectorAll('a[href="#topo"]').forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        });
    });

    /* ---------------------------------------------------------
       Mobile Menu
       --------------------------------------------------------- */
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    const setMenu = (open) => {
        if (!menuToggle || !navMenu) return;
        menuToggle.classList.toggle('open', open);
        navMenu.classList.toggle('open', open);
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    };

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => setMenu(!navMenu.classList.contains('open')));
        navMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('open')) {
                setMenu(false);
                menuToggle.focus();
            }
        });
    }

    /* ---------------------------------------------------------
       Role Typewriter Rotator
       --------------------------------------------------------- */
    const rotatorEl = document.getElementById('role-rotator');
    const roles = [
        'Analista de Suporte de TI',
        'Infraestrutura & Servidores',
        'Suporte Técnico Avançado',
        'Desenvolvimento & Automação'
    ];

    if (rotatorEl && !reducedMotion) {
        let roleIdx = 0;
        let charIdx = roles[0].length;
        let deleting = true;

        const tick = () => {
            const word = roles[roleIdx];
            if (deleting) {
                charIdx--;
                rotatorEl.textContent = word.slice(0, charIdx);
                if (charIdx === 0) {
                    deleting = false;
                    roleIdx = (roleIdx + 1) % roles.length;
                    setTimeout(tick, 280);
                    return;
                }
                setTimeout(tick, 32);
            } else {
                charIdx++;
                rotatorEl.textContent = word.slice(0, charIdx);
                if (charIdx === word.length) {
                    deleting = true;
                    setTimeout(tick, 2100);
                    return;
                }
                setTimeout(tick, 55);
            }
        };

        setTimeout(tick, 2000);
    }

    /* ---------------------------------------------------------
       Interactive Hero Terminal (zero parentheses)
       --------------------------------------------------------- */
    const termOutput = document.getElementById('term-output');
    const cmdChips = document.querySelectorAll('.cmd-chip');

    const terminalViews = {
        whoami: [
            { cmd: 'whoami', res: 'Analista de Suporte de TI @ Showcase Pro Tecnologia' },
            { cmd: 'cat stack.txt', res: 'Linux · Bash · Docker · Python · React · SQL · Redes' },
            { cmd: 'uptime --career', res: '● 2+ anos em TI | Ciência da Computação · 8º semestre', ok: true }
        ],
        stack: [
            { cmd: 'ls skills/infra', res: 'Linux · Windows · macOS · Bash · Docker · Redes Corporativas' },
            { cmd: 'ls skills/dev', res: 'Python · React · SQL · Banco de Dados · POO · Git & GitHub' },
            { cmd: 'ls skills/ops', res: 'Servidores · Hardware · Monitoramento · Segurança Info', ok: true }
        ],
        exp: [
            { cmd: 'git log --career --oneline', res: '2026-Atual  Analista de Suporte de TI — Showcase Pro Tecnologia', ok: true },
            { cmd: 'git show prev', res: '2024-2026   Auxiliar Técnico · ex-Estagiário — DJ Locação' },
            { cmd: 'cat grad.txt', res: 'UNIP — Ciência da Computação · Conclusão em 12/2026' }
        ],
        certs: [
            { cmd: 'cat cisco.certs', res: 'Introdução à Cibersegurança · Ethical Hacker · Defesa de Redes', ok: true },
            { cmd: 'cat idiomas.txt', res: 'Inglês Intermediário — Cultura Inglesa · Young Intermediate 3' },
            { cmd: 'cat cursos.txt', res: 'SQL & BD · Python & Java OO · Excel · Manutenção de Hardware' }
        ]
    };

    const renderTerminal = (key) => {
        if (!termOutput || !terminalViews[key]) return;
        termOutput.innerHTML = terminalViews[key]
            .map(
                (item, idx) =>
                    `<div class="term-line" style="animation-delay:${idx * 140}ms"><span class="prompt">$</span> ${item.cmd}</div>` +
                    `<div class="term-res${item.ok ? ' ok' : ''}" style="animation-delay:${idx * 140 + 70}ms">${item.res}</div>`
            )
            .join('');
    };

    cmdChips.forEach((chip) => {
        chip.addEventListener('click', () => {
            cmdChips.forEach((c) => c.classList.toggle('active', c === chip));
            renderTerminal(chip.dataset.cmd);
        });
    });

    /* ---------------------------------------------------------
       Global Cursor Glow + Card Spotlight + 3D Tilt (Desktop)
       --------------------------------------------------------- */
    if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
        const cursorGlow = document.getElementById('cursor-glow');
        if (cursorGlow) {
            let targetX = -500;
            let targetY = -500;
            let currentX = -500;
            let currentY = -500;
            let rafId = null;

            const animateGlow = () => {
                currentX += (targetX - currentX) * 0.16;
                currentY += (targetY - currentY) * 0.16;
                cursorGlow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;

                if (Math.abs(targetX - currentX) > 0.3 || Math.abs(targetY - currentY) > 0.3) {
                    rafId = requestAnimationFrame(animateGlow);
                } else {
                    rafId = null;
                }
            };

            window.addEventListener('pointermove', (e) => {
                targetX = e.clientX;
                targetY = e.clientY;
                if (!cursorGlow.classList.contains('active')) {
                    currentX = targetX;
                    currentY = targetY;
                    cursorGlow.classList.add('active');
                }
                if (!rafId) {
                    rafId = requestAnimationFrame(animateGlow);
                }
            }, { passive: true });

            document.addEventListener('pointerleave', () => {
                cursorGlow.classList.remove('active');
            });
        }

        document.querySelectorAll('.surface-card').forEach((card) => {
            card.addEventListener('pointermove', (e) => {
                const r = card.getBoundingClientRect();
                card.style.setProperty('--mx', `${e.clientX - r.left}px`);
                card.style.setProperty('--my', `${e.clientY - r.top}px`);
            });
        });

        document.querySelectorAll('.tilt-card').forEach((card) => {
            card.addEventListener('pointermove', (e) => {
                const r = card.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width - 0.5;
                const y = (e.clientY - r.top) / r.height - 0.5;
                card.style.transform = `rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-4px)`;
            });
            card.addEventListener('pointerleave', () => {
                card.style.transform = '';
            });
        });
    }

    /* ---------------------------------------------------------
       Skills Filter with Sliding Indicator
       --------------------------------------------------------- */
    const filterBar = document.querySelector('.filter-bar');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const filterIndicator = document.getElementById('filter-indicator');
    const skillCards = document.querySelectorAll('.skill-card');

    const moveIndicator = (btn) => {
        if (!filterIndicator || !filterBar || !btn) return;
        const barRect = filterBar.getBoundingClientRect();
        const btnRect = btn.getBoundingClientRect();
        filterIndicator.style.width = `${btnRect.width}px`;
        filterIndicator.style.transform = `translateX(${btnRect.left - barRect.left}px)`;
    };

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const cat = btn.dataset.filter;
            filterBtns.forEach((b) => {
                const active = b === btn;
                b.classList.toggle('active', active);
                b.setAttribute('aria-selected', String(active));
            });
            moveIndicator(btn);

            let visibleIdx = 0;
            skillCards.forEach((card) => {
                const show = cat === 'all' || card.dataset.cat === cat;
                card.classList.toggle('is-hidden', !show);
                card.classList.remove('pop-in');
                if (show) {
                    card.classList.add('in');
                    card.style.animationDelay = `${visibleIdx * 55}ms`;
                    void card.offsetWidth;
                    card.classList.add('pop-in');
                    visibleIdx++;
                }
            });
        });
    });

    const activeFilter = document.querySelector('.filter-btn.active');
    if (activeFilter) {
        requestAnimationFrame(() => moveIndicator(activeFilter));
        window.addEventListener('resize', () => {
            const current = document.querySelector('.filter-btn.active');
            if (current) moveIndicator(current);
        });
    }

    /* ---------------------------------------------------------
       Native Project Detail Modals (All 5 Projects)
       --------------------------------------------------------- */
    document.querySelectorAll('[data-modal]').forEach((trigger) => {
        trigger.addEventListener('click', () => {
            const modal = document.getElementById(trigger.dataset.modal);
            if (modal && typeof modal.showModal === 'function') {
                modal.showModal();
            }
        });
    });

    document.querySelectorAll('.proj-modal').forEach((modal) => {
        const closeBtn = modal.querySelector('.modal-close');
        if (closeBtn) closeBtn.addEventListener('click', () => modal.close());
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.close();
        });
    });

    /* ---------------------------------------------------------
       Copy Email + Toast
       --------------------------------------------------------- */
    const toast = document.getElementById('toast');
    let toastTimer;

    const showToast = (msg) => {
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
    };

    document.querySelectorAll('.copy-email-btn').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const val = btn.dataset.copy;
            if (!val) return;
            try {
                await navigator.clipboard.writeText(val);
            } catch {
                // fallback silently
            }
            showToast('E-mail copiado!');
        });
    });

    /* ---------------------------------------------------------
       Scroll Reveal + Section Dividers + Skills Stagger Wave
       --------------------------------------------------------- */
    const reveals = document.querySelectorAll('.reveal');
    const sectionsAll = document.querySelectorAll('.section');
    const skillsGrid = document.getElementById('skills-grid');

    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.22, rootMargin: '0px 0px -12% 0px' }
        );
        reveals.forEach((el) => io.observe(el));

        const secIo = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('section-in');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15, rootMargin: '0px 0px -10% 0px' }
        );
        sectionsAll.forEach((s) => secIo.observe(s));

        if (skillsGrid) {
            const skillIo = new IntersectionObserver(
                (entries, obs) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        skillCards.forEach((card, idx) => {
                            card.style.transitionDelay = `${idx * 65}ms`;
                            card.classList.add('in');
                            setTimeout(() => {
                                card.style.transitionDelay = '0s';
                            }, idx * 65 + 800);
                        });
                        obs.unobserve(entry.target);
                    });
                },
                { threshold: 0.2, rootMargin: '0px 0px -12% 0px' }
            );
            skillIo.observe(skillsGrid);
        }
    } else {
        reveals.forEach((el) => el.classList.add('in'));
        sectionsAll.forEach((s) => s.classList.add('section-in'));
        skillCards.forEach((c) => c.classList.add('in'));
    }
})();
