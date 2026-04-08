"use client";
import { useEffect } from "react";

export default function ScrollReveal() {
    useEffect(() => {
        // ── 1. SCROLL PROGRESS BAR ────────────────────────────────────
        let progressBar = document.querySelector<HTMLElement>(".scroll-progress");
        if (!progressBar) {
            progressBar = document.createElement("div");
            progressBar.className = "scroll-progress";
            document.body.prepend(progressBar);
        }
        const pb = progressBar;

        // ── 2. REVEAL ON SCROLL ───────────────────────────────────────
        const observeReveal = () => {
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        const el = entry.target as HTMLElement;
                        const delay = parseInt(el.dataset.revealDelay || "0", 10);
                        setTimeout(() => {
                            el.classList.add("revealed");
                            if (el.dataset.count !== undefined && !el.dataset.counted) animateCounter(el);
                        }, delay);
                        observer.unobserve(el);
                    });
                },
                { threshold: 0.07, rootMargin: "0px 0px -50px 0px" }
            );
            document.querySelectorAll("[data-reveal]:not(.revealed), [data-count]:not(.counted)").forEach((el) => observer.observe(el));
            return observer;
        };

        // ── 3. COUNTER ANIMATION ──────────────────────────────────────
        const animateCounter = (el: HTMLElement) => {
            const target = parseFloat(el.dataset.count || "0");
            const duration = parseInt(el.dataset.countDuration || "2000", 10);
            const suffix = el.dataset.countSuffix || "";
            const start = performance.now();

            const tick = (now: number) => {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                // Ease out cubic
                const eased = 1 - Math.pow(1 - progress, 3);
                const value = target * eased;
                el.textContent = (Number.isInteger(target) ? Math.round(value) : value.toFixed(1)) + suffix;
                if (progress < 1) requestAnimationFrame(tick);
                else el.dataset.counted = "true";
            };

            requestAnimationFrame(tick);
        };

        // ── 4. PARALLAX ───────────────────────────────────────────────
        const parallaxEls = () => document.querySelectorAll<HTMLElement>("[data-parallax]");

        const updateParallax = () => {
            const scrollY = window.scrollY;
            parallaxEls().forEach((el) => {
                const speed   = parseFloat(el.dataset.parallax || "0.3");
                const rect    = el.getBoundingClientRect();
                const centerY = rect.top + rect.height / 2;
                const offset  = (window.innerHeight / 2 - centerY) * speed;
                el.style.setProperty("--parallax-offset", String(offset.toFixed(2)));
            });
        };

        // ── 5. SCROLL PROGRESS UPDATE ─────────────────────────────────
        const onScroll = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            pb.style.width = pct.toFixed(2) + "%";
            updateParallax();
        };

        // ── 6. SMOOTH SCROLL for anchor links ─────────────────────────
        const onAnchorClick = (e: MouseEvent) => {
            const target = (e.target as HTMLElement).closest("a[href^='#']");
            if (!target) return;
            const href = target.getAttribute("href")!;
            const dest = document.querySelector(href);
            if (dest) {
                e.preventDefault();
                dest.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        };

        // ── 7. CHAR-BY-CHAR REVEAL ────────────────────────────────────
        const initCharReveal = () => {
            document.querySelectorAll<HTMLElement>("[data-reveal='chars']").forEach((el) => {
                if (el.dataset.charsInit) return;
                el.dataset.charsInit = "1";
                const text = el.textContent || "";
                el.innerHTML = text.split("").map((char, i) => (
                    `<span style="display:inline-block;overflow:hidden;"><span style="display:inline-block;animation:none;transition:transform 0.5s cubic-bezier(0.16,1,0.3,1) ${i * 0.03}s, opacity 0.5s ease ${i * 0.03}s;transform:translateY(110%);opacity:0;" class="char-inner">${char === " " ? "&nbsp;" : char}</span></span>`
                )).join("");

                const charObserver = new IntersectionObserver((entries) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        el.querySelectorAll<HTMLElement>(".char-inner").forEach((span) => {
                            span.style.transform = "translateY(0)";
                            span.style.opacity = "1";
                        });
                        charObserver.unobserve(el);
                    });
                }, { threshold: 0.5 });
                charObserver.observe(el);
            });
        };

        // ── 8. STAGGER CHILDREN ───────────────────────────────────────
        const initStagger = () => {
            document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((parent) => {
                if (parent.dataset.staggerInit) return;
                parent.dataset.staggerInit = "1";
                const children = Array.from(parent.children) as HTMLElement[];
                const baseDelay = parseInt(parent.dataset.staggerDelay || "80", 10);

                children.forEach((child, i) => {
                    child.style.opacity = "0";
                    child.style.transform = "translateY(20px)";
                    child.style.transition = `opacity 0.6s ease ${i * baseDelay}ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${i * baseDelay}ms`;
                });

                const staggerObserver = new IntersectionObserver((entries) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        (Array.from(entry.target.children) as HTMLElement[]).forEach((child) => {
                            child.style.opacity = "1";
                            child.style.transform = "none";
                        });
                        staggerObserver.unobserve(entry.target);
                    });
                }, { threshold: 0.1 });
                staggerObserver.observe(parent);
            });
        };

        // ── INIT ──────────────────────────────────────────────────────
        let revealObserver = observeReveal();
        initCharReveal();
        initStagger();
        updateParallax();

        // Run again after hydration settles
        const t1 = setTimeout(() => { revealObserver = observeReveal(); initCharReveal(); initStagger(); }, 300);
        const t2 = setTimeout(() => { revealObserver = observeReveal(); }, 800);

        // Watch DOM for dynamically added elements
        const mutationObserver = new MutationObserver(() => {
            document.querySelectorAll("[data-reveal]:not(.revealed)").forEach((el) => revealObserver.observe(el));
            initCharReveal();
            initStagger();
        });
        mutationObserver.observe(document.body, { childList: true, subtree: true });

        // Event listeners
        window.addEventListener("scroll", onScroll, { passive: true });
        document.addEventListener("click", onAnchorClick);

        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
            revealObserver.disconnect();
            mutationObserver.disconnect();
            window.removeEventListener("scroll", onScroll);
            document.removeEventListener("click", onAnchorClick);
        };
    }, []);

    return null;
}
