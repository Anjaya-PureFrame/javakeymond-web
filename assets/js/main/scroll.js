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
                scrollIndicator.addEventListener("click", (event) => {
                    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
                        return;
                    }

                    event.preventDefault();
                    event.stopPropagation();

                    if (window.location.hash !== `#${aboutSection.id}`) {
                        window.history.pushState(null, "", `#${aboutSection.id}`);
                    }

                    locomotiveScroll.scrollTo(aboutSection, {
                        duration: 1.2,
                        easing: (t) => 1 - Math.pow(1 - t, 3)
                    });
                });
            }

            window.addEventListener("pagehide", () => locomotiveScroll.destroy(), { once: true });
        } else {
            console.error("Locomotive Scroll failed to load; native browser scrolling remains active.");
        }
