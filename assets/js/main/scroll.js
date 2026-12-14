if (typeof window.LocomotiveScroll === "function") {
            const locomotiveScroll = new window.LocomotiveScroll({
                lenisOptions: {
                    anchors: {
                        duration: 1.2,
                        easing: (t) => 1 - Math.pow(1 - t, 3)
                    },
                    lerp: 0.08,
                    respectReducedMotion: false
                },
                enableTouchSpeed: false
            });

            document.body.classList.add("locomotive-ready");
            window.addEventListener("pagehide", () => locomotiveScroll.destroy(), { once: true });
        } else {
            console.error("Locomotive Scroll failed to load; native browser scrolling remains active.");
        }
