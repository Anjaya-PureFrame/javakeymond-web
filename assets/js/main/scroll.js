if (typeof window.LocomotiveScroll === "function") {
            const locomotiveScroll = new window.LocomotiveScroll({
                lenisOptions: {
                    anchors: {
                        duration: 1.2,
                        easing: (t) => 1 - Math.pow(1 - t, 3)
                    },
                    lerp: 0.12,
                    respectReducedMotion: true
                },
                enableTouchSpeed: false
            });

            document.body.classList.add("locomotive-ready");
            const scrollIndicator = document.querySelector(".jk-scroll-indicator");
            const aboutSection = document.querySelector("#about-section");

            if (scrollIndicator && aboutSection) {
                let reducedMotionScrollFrame = null;

                const cancelReducedMotionScroll = () => {
                    if (reducedMotionScrollFrame !== null) {
                        cancelAnimationFrame(reducedMotionScrollFrame);
                        reducedMotionScrollFrame = null;
                    }
                };

                scrollIndicator.addEventListener("click", (event) => {
                    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
                        return;
                    }

                    event.preventDefault();
                    event.stopPropagation();

                    if (window.location.hash !== `#${aboutSection.id}`) {
                        window.history.pushState(null, "", `#${aboutSection.id}`);
                    }

                    cancelReducedMotionScroll();

                    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                        const startPosition = window.scrollY;
                        const scrollMarginTop = parseFloat(window.getComputedStyle(aboutSection).scrollMarginTop) || 0;
                        const targetPosition = aboutSection.getBoundingClientRect().top + startPosition - scrollMarginTop;
                        const startTime = performance.now();
                        const duration = 1200;

                        const animateScroll = (time) => {
                            const progress = Math.min((time - startTime) / duration, 1);
                            const easedProgress = 1 - Math.pow(1 - progress, 3);
                            window.scrollTo(window.scrollX, startPosition + (targetPosition - startPosition) * easedProgress);

                            if (progress < 1) {
                                reducedMotionScrollFrame = requestAnimationFrame(animateScroll);
                            } else {
                                reducedMotionScrollFrame = null;
                            }
                        };

                        reducedMotionScrollFrame = requestAnimationFrame(animateScroll);
                        return;
                    }

                    locomotiveScroll.scrollTo(aboutSection, {
                        duration: 1.2,
                        easing: (t) => 1 - Math.pow(1 - t, 3)
                    });
                });

                window.addEventListener("wheel", cancelReducedMotionScroll, { passive: true });
                window.addEventListener("touchstart", cancelReducedMotionScroll, { passive: true });
                window.addEventListener("keydown", cancelReducedMotionScroll);
            }

            window.addEventListener("pagehide", () => locomotiveScroll.destroy(), { once: true });
        } else {
            console.error("Locomotive Scroll failed to load; native browser scrolling remains active.");
        }
