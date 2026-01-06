'use client';

import { useEffect, useRef } from 'react';

export function BackgroundEffects() {
    const isInitialized = useRef(false);

    useEffect(() => {
        if (isInitialized.current) {
            return;
        }
        isInitialized.current = true;

        let skyEl: HTMLElement | null = null;
        let resizeTimer: NodeJS.Timeout;
        let rafId: number;

        const isMobile = window.matchMedia('(max-width: 768px)').matches;
        const STAR_COUNT = isMobile ? 30 : Math.min(60, Math.floor(window.innerWidth / 30));
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // Cache elements for parallax
        const mosque = document.querySelector('.mosque') as HTMLElement;
        const moon = document.querySelector('.moon') as HTMLElement;

        function makeStar() {
            const s = document.createElement('div');
            s.className = 'star';
            const size = Math.random() * (isMobile ? 1.5 : 2.2) + 0.6;
            s.style.width = `${size}px`;
            s.style.height = `${size}px`;
            s.style.opacity = (0.2 + Math.random() * 0.8).toFixed(2);
            s.style.left = `${Math.random() * 100}%`;
            s.style.top = `${Math.random() * 80}%`;
            const dur = (isMobile ? 5 : 3 + Math.random() * 5).toFixed(2);
            const delay = (Math.random() * 5).toFixed(2);
            s.style.animation = (prefersReduced || isMobile) ? 'none' : `twinkle ${dur}s infinite ease-in-out ${delay}s alternate`;
            if (size > 2) s.style.background = 'linear-gradient(180deg,#fff,#fff7e6)';
            return s;
        }

        function injectStarStyles() {
            if (document.querySelector('[data-generated="stars"]')) return;
            const css = `
        .star{position:absolute;border-radius:50%;background:#ffffff;box-shadow:0 0 4px rgba(255,255,255,0.05);pointer-events:none;will-change: opacity, transform;}
        @keyframes twinkle{from{opacity:0.2;transform:scale(0.85)} to{opacity:0.9;transform:scale(1.05)}}
        `;
            const s = document.createElement('style');
            s.setAttribute('data-generated', 'stars');
            s.innerHTML = css;
            document.head.appendChild(s);
        }

        function populateStars() {
            if (!skyEl) return;
            injectStarStyles();
            const fragment = document.createDocumentFragment();
            for (let i = 0; i < STAR_COUNT; i++) {
                fragment.appendChild(makeStar());
            }
            skyEl.appendChild(fragment);
        }

        let lastX = 0;
        let lastY = 0;
        let ticking = false;

        function updateParallax() {
            if (prefersReduced || isMobile) return;
            const cx = window.innerWidth / 2;
            const cy = window.innerHeight / 2;
            const dx = (lastX - cx) / cx;
            const dy = (lastY - cy) / cy;

            if (mosque) {
                mosque.style.transform = `translate3d(${dx * 8}px, ${dy * 8}px, 0)`;
            }

            if (moon) {
                moon.style.transform = `translate3d(${dx * 5}px, ${dy * 3}px, 0)`;
            }
            ticking = false;
        }

        function handlePointerMove(e: PointerEvent) {
            lastX = e.clientX;
            lastY = e.clientY;
            if (!ticking) {
                rafId = requestAnimationFrame(updateParallax);
                ticking = true;
            }
        }

        function handleResize() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                if (!skyEl) return;
                const old = skyEl.querySelectorAll('.star');
                old.forEach(n => n.remove());
                const isMobileNow = window.matchMedia('(max-width: 768px)').matches;
                const newCount = isMobileNow ? 30 : Math.min(60, Math.floor(window.innerWidth / 30));
                const fragment = document.createDocumentFragment();
                for (let i = 0; i < newCount; i++) {
                    fragment.appendChild(makeStar());
                }
                skyEl.appendChild(fragment);
            }, 300);
        }

        // Create the sky container
        skyEl = document.createElement('div');
        skyEl.className = 'sky';
        skyEl.setAttribute('aria-hidden', 'true');
        document.body.prepend(skyEl);

        populateStars();
        window.addEventListener('pointermove', handlePointerMove, { passive: true });
        window.addEventListener('resize', handleResize, { passive: true });

        return () => {
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(rafId);
            clearTimeout(resizeTimer);
            skyEl?.remove();
            const styleSheet = document.querySelector('[data-generated="stars"]');
            styleSheet?.remove();
            isInitialized.current = false;
        };

    }, []);

    return null;
}
