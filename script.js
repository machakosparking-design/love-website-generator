// Interactive Script for Soud & Aliyaah's Love Website
document.addEventListener("DOMContentLoaded", () => {
    const cfg = window.CONFIG || {};

    // 1. Apply config text & photo sources safely
    function setText(id, value) {
        const el = document.getElementById(id);
        if (el && typeof value === "string") {
            el.textContent = value;
        }
    }

    function bindPhotoFrame(frameEl, imgEl, src, alt, placeholderLabel) {
        if (!frameEl || !imgEl) return;

        const labelEl = frameEl.querySelector(".placeholder-title");
        if (labelEl && placeholderLabel) {
            labelEl.textContent = placeholderLabel;
        }

        if (!src) {
            frameEl.classList.add("awaiting-photo");
            frameEl.classList.remove("has-photo");
            return;
        }

        imgEl.alt = alt || "";
        imgEl.onload = () => {
            frameEl.classList.add("has-photo");
            frameEl.classList.remove("awaiting-photo");
        };
        imgEl.onerror = () => {
            frameEl.classList.add("awaiting-photo");
            frameEl.classList.remove("has-photo");
        };
        imgEl.src = src;

        if (imgEl.complete && imgEl.naturalWidth > 0) {
            frameEl.classList.add("has-photo");
            frameEl.classList.remove("awaiting-photo");
        }
    }

    function applyConfig() {
        if (cfg.pageTitle) {
            document.title = cfg.pageTitle;
        }

        setText("coupleLabel", cfg.coupleLabel || `${cfg.yourName} & ${cfg.partnerName}`);
        setText("heroEyebrow", cfg.hero?.eyebrow);
        setText("heroTitle", cfg.hero?.title || `For ${cfg.partnerName}`);
        setText("heroSubtitle", cfg.hero?.subtitle);
        setText("heroCta", cfg.hero?.ctaText);
        setText("heroPhotoCaption", cfg.photos?.hero?.caption);

        setText("partnerName", `${cfg.partnerName || "Aliyaah"} 💕`);
        setText("partnerDescription", cfg.characters?.partnerRole);
        setText("yourName", `${cfg.yourName || "Soud"} ❤️`);
        setText("yourDescription", cfg.characters?.youRole);

        setText("loveMeterTitle", cfg.loveMeter?.title);
        setText("loveMeterValue", cfg.loveMeter?.value);
        setText("loveMeterCaption", cfg.loveMeter?.caption);

        setText("kissTitle", cfg.kissCounter?.title);
        setText("kissButton", cfg.kissCounter?.buttonText);

        setText("songKicker", cfg.song?.kicker);
        setText("songSectionTitle", cfg.song?.sectionTitle);
        setText("songTitle", cfg.song?.title);
        setText("songArtist", cfg.song?.artist);
        setText("songNote", cfg.song?.note);

        setText("letterSectionTitle", cfg.loveLetter?.sectionTitle);
        setText("envelopeLabel", cfg.loveLetter?.envelopeLabel);
        setText("letterGreeting", cfg.loveLetter?.greeting);
        setText("letterClosing", cfg.loveLetter?.closing);
        setText("letterSignature", cfg.loveLetter?.signature || cfg.yourName);

        setText("tangledKicker", cfg.tangled?.kicker);
        setText("tangledTitle", cfg.tangled?.title);
        setText("tangledQuote", cfg.tangled?.quote);
        setText("tangledMessage", cfg.tangled?.message);
        setText("lanternButton", cfg.tangled?.buttonText);

        setText("youngerKicker", cfg.youngerMe?.kicker);
        setText("youngerTitle", cfg.youngerMe?.title);
        setText("youngerQuote", cfg.youngerMe?.quote);
        setText("youngerPhotoCaption", cfg.photos?.younger?.caption);
        setText("youngerButton", cfg.youngerMe?.buttonText);

        setText(
            "footerText",
            `Made with all my love for ${cfg.partnerName || "Aliyaah"}, from ${cfg.yourName || "Soud"} ❤️`
        );

        // Bind hero, portrait, Tangled, and childhood photos
        bindPhotoFrame(
            document.querySelector('[data-photo-key="hero"]'),
            document.getElementById("heroPhoto"),
            cfg.photos?.hero?.src,
            cfg.photos?.hero?.alt,
            cfg.photos?.hero?.placeholderLabel
        );
        bindPhotoFrame(
            document.querySelector('[data-photo-key="partner"]'),
            document.getElementById("partnerPhoto"),
            cfg.photos?.partner?.src,
            cfg.photos?.partner?.alt,
            cfg.photos?.partner?.placeholderLabel
        );
        bindPhotoFrame(
            document.querySelector('[data-photo-key="you"]'),
            document.getElementById("youPhoto"),
            cfg.photos?.you?.src,
            cfg.photos?.you?.alt,
            cfg.photos?.you?.placeholderLabel
        );
        bindPhotoFrame(
            document.querySelector('[data-photo-key="rapunzel"]'),
            document.getElementById("rapunzelPhoto"),
            cfg.photos?.rapunzel?.src,
            cfg.photos?.rapunzel?.alt,
            cfg.photos?.rapunzel?.placeholderLabel
        );
        bindPhotoFrame(
            document.querySelector('[data-photo-key="younger"]'),
            document.getElementById("youngerPhoto"),
            cfg.photos?.younger?.src,
            cfg.photos?.younger?.alt,
            cfg.photos?.younger?.placeholderLabel
        );

        // Render younger me paragraphs
        const youngerBody = document.getElementById("youngerBody");
        if (youngerBody && Array.isArray(cfg.youngerMe?.paragraphs)) {
            youngerBody.innerHTML = "";
            cfg.youngerMe.paragraphs.forEach((text) => {
                const p = document.createElement("p");
                p.textContent = text;
                youngerBody.appendChild(p);
            });
        }

        // Render memories
        renderMemories(cfg.memories || []);

        // Render reasons
        renderReasons(cfg.reasons || []);

        // Render letter paragraphs
        const letterBody = document.getElementById("letterBody");
        if (letterBody && Array.isArray(cfg.loveLetter?.paragraphs)) {
            letterBody.innerHTML = "";
            cfg.loveLetter.paragraphs.forEach((text) => {
                const p = document.createElement("p");
                p.textContent = text;
                letterBody.appendChild(p);
            });
        }

        // Render Our Song section
        const songSpotifyWrap = document.getElementById("songSpotifyContainer");
        if (songSpotifyWrap && cfg.song?.spotifyEmbedUrl) {
            songSpotifyWrap.innerHTML = "";
            const iframe = document.createElement("iframe");
            iframe.style.borderRadius = "14px";
            iframe.src = cfg.song.spotifyEmbedUrl;
            iframe.title = cfg.song.title || "Our Song";
            iframe.width = "100%";
            iframe.height = "152";
            iframe.frameBorder = "0";
            iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
            iframe.loading = "lazy";
            songSpotifyWrap.appendChild(iframe);
            songSpotifyWrap.hidden = false;
        }

        const spotifyLink = document.getElementById("songSpotifyLink");
        if (spotifyLink && cfg.song?.spotifyUrl) {
            spotifyLink.href = cfg.song.spotifyUrl;
        }
        const youtubeLink = document.getElementById("songYoutubeLink");
        if (youtubeLink && cfg.song?.youtubeUrl) {
            youtubeLink.href = cfg.song.youtubeUrl;
        }

        // Optional Spotify embed inside letter
        const spotifyWrap = document.getElementById("spotifyContainer");
        if (spotifyWrap && cfg.loveLetter?.spotifyEmbedUrl) {
            const iframe = document.createElement("iframe");
            iframe.style.borderRadius = "14px";
            iframe.src = cfg.loveLetter.spotifyEmbedUrl;
            iframe.width = "100%";
            iframe.height = "152";
            iframe.frameBorder = "0";
            iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
            iframe.loading = "lazy";
            spotifyWrap.appendChild(iframe);
            spotifyWrap.hidden = false;
        }
    }

    // 2. Render Memories & Lightbox
    function renderMemories(memories) {
        const grid = document.getElementById("memoriesGrid");
        if (!grid) return;
        grid.innerHTML = "";

        memories.forEach((memory, index) => {
            const card = document.createElement("button");
            card.type = "button";
            card.className = "memory-card";

            const frame = document.createElement("div");
            frame.className = "photo-frame awaiting-photo";

            const img = document.createElement("img");
            if (memory.objectPosition) {
                img.style.objectPosition = memory.objectPosition;
            }
            const placeholder = document.createElement("div");
            placeholder.className = "photo-placeholder";

            const icon = document.createElement("span");
            icon.className = "placeholder-icon";
            icon.textContent = "📷";

            const pTitle = document.createElement("span");
            pTitle.className = "placeholder-title";
            pTitle.textContent = memory.title || `Memory ${index + 1}`;

            const pHint = document.createElement("span");
            pHint.className = "placeholder-hint";
            pHint.textContent = `Add ${memory.src}`;

            placeholder.append(icon, pTitle, pHint);
            frame.append(img, placeholder);
            bindPhotoFrame(frame, img, memory.src, memory.alt || memory.title, memory.title);

            const tag = document.createElement("span");
            tag.className = "memory-tag";
            tag.textContent = memory.tag || "Memory";

            const title = document.createElement("h3");
            title.textContent = memory.title || "";

            const caption = document.createElement("p");
            caption.textContent = memory.caption || "";

            card.append(frame, tag, title, caption);
            card.addEventListener("click", () => {
                openMemoryModal(memory);
                if (memory.reaction) {
                    showToast(memory.reaction);
                }
                spawnParticles(["✨", "💕", "💖"], 8);
            });

            grid.appendChild(card);
        });
    }

    function renderReasons(reasons) {
        const grid = document.getElementById("reasonsGrid");
        if (!grid) return;
        grid.innerHTML = "";

        reasons.forEach((reason) => {
            const card = document.createElement("div");
            card.className = "reason-card";

            const icon = document.createElement("div");
            icon.className = "reason-icon";
            icon.textContent = reason.icon || "❤️";

            const title = document.createElement("h3");
            title.textContent = reason.title || "";

            const desc = document.createElement("p");
            desc.textContent = reason.description || "";

            card.append(icon, title, desc);
            grid.appendChild(card);
        });
    }

    // 3. Relationship Counter (if start date is configured)
    function initJourneyCounter() {
        const rawDate = cfg.relationshipStartDate;
        if (!rawDate) return;

        const start = new Date(rawDate).getTime();
        if (Number.isNaN(start)) return;

        const container = document.getElementById("journeyContent");
        setText("journeyTitle", "Counting Every Moment Together");
        if (!container) return;

        function update() {
            const diff = Math.max(0, Date.now() - start);
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const mins = Math.floor((diff / (1000 * 60)) % 60);
            const secs = Math.floor((diff / 1000) % 60);

            container.className = "timer-grid";
            container.innerHTML = "";
            [
                [days, "Days"],
                [hours, "Hours"],
                [mins, "Minutes"],
                [secs, "Seconds"]
            ].forEach(([val, label]) => {
                const box = document.createElement("div");
                box.className = "timer-unit";

                const v = document.createElement("span");
                v.className = "timer-value";
                v.textContent = String(val);

                const l = document.createElement("span");
                l.className = "timer-label";
                l.textContent = label;

                box.append(v, l);
                container.appendChild(box);
            });
        }

        update();
        setInterval(update, 1000);
    }

    // 4. Memory Modal Lightbox
    const modal = document.getElementById("memoryModal");
    const modalClose = document.getElementById("modalClose");

    function openMemoryModal(memory) {
        if (!modal) return;
        const frame = document.getElementById("modalPhotoFrame");
        const img = document.getElementById("modalImage");

        bindPhotoFrame(frame, img, memory.src, memory.alt || memory.title, memory.title);
        setText("modalTag", memory.tag || "");
        setText("modalTitle", memory.title || "");
        setText("modalCaption", memory.caption || "");

        modal.hidden = false;
    }

    function closeMemoryModal() {
        if (modal) modal.hidden = true;
    }

    modalClose?.addEventListener("click", closeMemoryModal);
    modal?.addEventListener("click", (e) => {
        if (e.target === modal) closeMemoryModal();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeMemoryModal();
    });

    // 5. Couple Cards Interactions
    document.getElementById("partnerCard")?.addEventListener("click", () => {
        showToast(cfg.characters?.partnerPopup || "You mean everything to me. 💕");
        spawnParticles(["💕", "🌸", "💖"], 10);
    });

    document.getElementById("youCard")?.addEventListener("click", () => {
        showToast(cfg.characters?.youPopup || "Forever grateful for you. ❤️");
        spawnParticles(["❤️", "✨", "💫"], 10);
    });

    // 5b. Real Tangled Sky Lanterns Release
    const lanternSky = document.getElementById("lanternSky");
    let lanternCounter = 0;
    let skyGlowTimer = null;

    function createSkyLanternElement(index) {
        const lantern = document.createElement("div");
        lantern.className = "sky-lantern";

        const uid = `lantern-${++lanternCounter}-${index}`;
        const size = 34 + Math.random() * 44; // 34px to 78px depth range
        const leftPct = 4 + Math.random() * 90;
        const driftX = (Math.random() - 0.5) * 140;
        const duration = 7.5 + Math.random() * 5.5;
        const delay = index * 0.16 + Math.random() * 0.35;
        const opacity = 0.78 + Math.random() * 0.22;
        const tiltA = `${(Math.random() - 0.5) * 6}deg`;
        const tiltB = `${(Math.random() - 0.5) * 6}deg`;

        lantern.style.left = `${leftPct}%`;
        lantern.style.setProperty("--lantern-size", `${size.toFixed(1)}px`);
        lantern.style.setProperty("--drift-x", `${driftX.toFixed(1)}px`);
        lantern.style.setProperty("--rise-duration", `${duration.toFixed(2)}s`);
        lantern.style.setProperty("--rise-delay", `${delay.toFixed(2)}s`);
        lantern.style.setProperty("--lantern-opacity", opacity.toFixed(2));
        lantern.style.setProperty("--tilt-start", tiltA);
        lantern.style.setProperty("--tilt-mid", tiltB);
        lantern.style.setProperty("--tilt-end", tiltA);

        const ns = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(ns, "svg");
        svg.setAttribute("viewBox", "0 0 80 112");

        const defs = document.createElementNS(ns, "defs");

        const bodyGrad = document.createElementNS(ns, "linearGradient");
        bodyGrad.setAttribute("id", `${uid}-body`);
        bodyGrad.setAttribute("x1", "0%");
        bodyGrad.setAttribute("y1", "0%");
        bodyGrad.setAttribute("x2", "0%");
        bodyGrad.setAttribute("y2", "100%");
        [
            ["0%", "#c95b12"],
            ["42%", "#f19329"],
            ["78%", "#ffcf5c"],
            ["100%", "#fff4b8"]
        ].forEach(([offset, color]) => {
            const stop = document.createElementNS(ns, "stop");
            stop.setAttribute("offset", offset);
            stop.setAttribute("stop-color", color);
            bodyGrad.appendChild(stop);
        });

        const glowGrad = document.createElementNS(ns, "radialGradient");
        glowGrad.setAttribute("id", `${uid}-glow`);
        glowGrad.setAttribute("cx", "50%");
        glowGrad.setAttribute("cy", "82%");
        glowGrad.setAttribute("r", "55%");
        [
            ["0%", "#ffffff", "0.95"],
            ["38%", "#ffe382", "0.65"],
            ["100%", "#f59e2d", "0"]
        ].forEach(([offset, color, stopOpacity]) => {
            const stop = document.createElementNS(ns, "stop");
            stop.setAttribute("offset", offset);
            stop.setAttribute("stop-color", color);
            stop.setAttribute("stop-opacity", stopOpacity);
            glowGrad.appendChild(stop);
        });

        defs.append(bodyGrad, glowGrad);

        // Tapered rounded sky lantern silhouette
        const body = document.createElementNS(ns, "path");
        body.setAttribute("d", "M16 20 C16 8, 64 8, 64 20 L70 52 C71 67, 62 84, 55 92 L25 92 C18 84, 9 67, 10 52 Z");
        body.setAttribute("fill", `url(#${uid}-body)`);

        // Soft inner candle illumination
        const innerGlow = document.createElementNS(ns, "path");
        innerGlow.setAttribute("d", "M16 20 C16 8, 64 8, 64 20 L70 52 C71 67, 62 84, 55 92 L25 92 C18 84, 9 67, 10 52 Z");
        innerGlow.setAttribute("fill", `url(#${uid}-glow)`);

        // Paper ribs for authentic sky lantern depth
        const ribLeft = document.createElementNS(ns, "path");
        ribLeft.setAttribute("d", "M30 13 C26 40, 27 68, 31 92");
        ribLeft.setAttribute("fill", "none");
        ribLeft.setAttribute("stroke", "rgba(154, 62, 10, 0.28)");
        ribLeft.setAttribute("stroke-width", "1.3");

        const ribRight = document.createElementNS(ns, "path");
        ribRight.setAttribute("d", "M50 13 C54 40, 53 68, 49 92");
        ribRight.setAttribute("fill", "none");
        ribRight.setAttribute("stroke", "rgba(154, 62, 10, 0.28)");
        ribRight.setAttribute("stroke-width", "1.3");

        // Bottom rim opening
        const rim = document.createElementNS(ns, "ellipse");
        rim.setAttribute("cx", "40");
        rim.setAttribute("cy", "92");
        rim.setAttribute("rx", "15");
        rim.setAttribute("ry", "3.5");
        rim.setAttribute("fill", "#8c3b0b");

        // Glowing flame inside bottom opening
        const flame = document.createElementNS(ns, "ellipse");
        flame.setAttribute("class", "lantern-flame");
        flame.setAttribute("cx", "40");
        flame.setAttribute("cy", "89");
        flame.setAttribute("rx", "5.5");
        flame.setAttribute("ry", "8");
        flame.setAttribute("fill", "#fffbe0");

        svg.append(defs, body, innerGlow, ribLeft, ribRight, rim, flame);
        lantern.appendChild(svg);

        return lantern;
    }

    function releaseSkyLanterns(count = 24) {
        if (!lanternSky) return;

        // Cap active DOM lanterns so repeated clicks stay smooth
        while (lanternSky.children.length > 60) {
            lanternSky.firstElementChild?.remove();
        }

        lanternSky.classList.add("active");
        clearTimeout(skyGlowTimer);
        skyGlowTimer = setTimeout(() => {
            if (lanternSky.children.length === 0) {
                lanternSky.classList.remove("active");
            }
        }, 18500);

        for (let i = 0; i < count; i += 1) {
            const el = createSkyLanternElement(i);
            el.addEventListener("animationend", (e) => {
                if (e.target !== el) return;
                el.remove();
                if (lanternSky.children.length === 0) {
                    lanternSky.classList.remove("active");
                }
            });
            lanternSky.appendChild(el);
        }
    }

    document.getElementById("lanternButton")?.addEventListener("click", () => {
        showToast(cfg.tangled?.toastMessage || "You are my new dream, Aliyaah ✨");
        releaseSkyLanterns(24);
    });

    // 5c. Younger Me Interaction
    document.getElementById("youngerButton")?.addEventListener("click", () => {
        showToast(cfg.youngerMe?.toastMessage || "Little Soud says: Take good care of Aliyaah, big me 🥰❤️");
        spawnParticles(["🎂", "💕", "✨", "❤️"], 12);
    });

    // 6. Kiss Counter
    let kissCount = 0;
    const kissButton = document.getElementById("kissButton");
    const kissCountEl = document.getElementById("kissCount");
    const kissEffects = document.querySelector(".kiss-effects");

    kissButton?.addEventListener("click", () => {
        kissCount += 1;
        if (kissCountEl) kissCountEl.textContent = String(kissCount);

        if (kissEffects) {
            const symbols = ["💋", "💕", "💖", "😘"];
            for (let i = 0; i < 4; i += 1) {
                const particle = document.createElement("span");
                particle.className = "kiss-particle";
                particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
                particle.style.left = `${15 + Math.random() * 70}%`;
                particle.style.bottom = "20px";
                kissEffects.appendChild(particle);
                setTimeout(() => particle.remove(), 1500);
            }
        }

        const milestone = cfg.kissCounter?.milestones?.[kissCount];
        if (milestone) {
            showToast(milestone);
            spawnParticles(["💋", "💘", "❤️"], 14);
        }
    });

    // 7. Secret Envelope Open
    const envelopeBtn = document.getElementById("envelopeButton");
    const secretLetter = document.getElementById("secretLetter");

    envelopeBtn?.addEventListener("click", () => {
        if (!secretLetter) return;
        envelopeBtn.hidden = true;
        envelopeBtn.setAttribute("aria-expanded", "true");
        secretLetter.hidden = false;
        spawnParticles(["💌", "❤️", "✨"], 14);
        setTimeout(() => {
            secretLetter.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 120);
    });

    // 8. Theme Toggle (Daylight / Candlelight)
    const themeToggle = document.getElementById("themeToggle");
    themeToggle?.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("candlelight");
        themeToggle.textContent = isDark ? "☀️" : "🌙";
        showToast(isDark ? "Candlelight mode on 🕯️" : "Daylight blush mode on 🌸");
    });

    // 9. Music Playback: Sasa Hivi Refix (feat. Nandy)
    const musicToggle = document.getElementById("musicToggle");
    const songPlayButton = document.getElementById("songPlayButton");
    const bgMusic = document.getElementById("bgMusic");
    const songYoutubeWrap = document.getElementById("songYoutubeWrap");

    let isPlaying = false;
    let activeEngine = null; // "audio" | "youtube"
    let ytPlayer = null;
    let ytReady = false;
    let ytFailed = false;

    function syncPlayUI(playing) {
        isPlaying = playing;
        if (musicToggle) {
            musicToggle.textContent = playing ? "🔊" : "🎵";
            musicToggle.classList.toggle("active", playing);
        }
        if (songPlayButton) {
            songPlayButton.textContent = playing
                ? "Pause Sasa Hivi Refix ⏸️"
                : "Play Sasa Hivi Refix 🎵";
        }
    }

    // Initialize full-track YouTube IFrame Player when running over http/https
    function initYoutubePlayer() {
        const videoId = cfg.music?.youtubeVideoId;
        if (!videoId || window.location.protocol === "file:" || !document.getElementById("ytPlayer")) {
            return;
        }

        window.onYouTubeIframeAPIReady = () => {
            if (!window.YT || !window.YT.Player) return;
            ytPlayer = new window.YT.Player("ytPlayer", {
                height: "220",
                width: "100%",
                videoId,
                playerVars: {
                    rel: 0,
                    modestbranding: 1,
                    playsinline: 1
                },
                events: {
                    onReady: () => {
                        ytReady = true;
                        if (songYoutubeWrap) songYoutubeWrap.hidden = false;
                        const sp = document.getElementById("songSpotifyContainer");
                        if (sp) sp.hidden = true;
                    },
                    onStateChange: (event) => {
                        if (!window.YT || !window.YT.PlayerState) return;
                        if (event.data === window.YT.PlayerState.PLAYING) {
                            activeEngine = "youtube";
                            bgMusic?.pause();
                            syncPlayUI(true);
                        } else if (event.data === window.YT.PlayerState.PAUSED) {
                            if (activeEngine === "youtube") syncPlayUI(false);
                        } else if (event.data === window.YT.PlayerState.ENDED) {
                            // Loop the song smoothly
                            ytPlayer?.playVideo();
                        }
                    },
                    onError: () => {
                        ytFailed = true;
                        if (songYoutubeWrap) songYoutubeWrap.hidden = true;
                        const sp = document.getElementById("songSpotifyContainer");
                        if (sp && sp.children.length > 0) sp.hidden = false;
                        if (activeEngine === "youtube") {
                            activeEngine = null;
                            playAudioFallback(true);
                        }
                    }
                }
            });
        };

        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        tag.async = true;
        document.head.appendChild(tag);
    }

    function playAudioFallback(showNotice) {
        const audioSrc = cfg.music?.localSrc || cfg.music?.streamSrc;
        if (!bgMusic || !audioSrc) return false;

        if (bgMusic.getAttribute("src") !== audioSrc) {
            bgMusic.src = audioSrc;
        }

        const playPromise = bgMusic.play();
        if (playPromise && typeof playPromise.then === "function") {
            playPromise
                .then(() => {
                    activeEngine = "audio";
                    syncPlayUI(true);
                    if (showNotice) {
                        showToast(`Playing ${cfg.music?.trackLabel || "Our Song"} 🎶`);
                    }
                })
                .catch(() => {
                    syncPlayUI(false);
                    showToast("Tap Play on the song player below to listen 🎶");
                });
        } else {
            activeEngine = "audio";
            syncPlayUI(true);
        }
        return true;
    }

    function toggleSongPlayback() {
        if (isPlaying) {
            if (activeEngine === "youtube" && ytPlayer && typeof ytPlayer.pauseVideo === "function") {
                ytPlayer.pauseVideo();
            }
            bgMusic?.pause();
            syncPlayUI(false);
            return;
        }

        // Priority 1: custom local file if user configured one
        if (cfg.music?.localSrc) {
            playAudioFallback(true);
            return;
        }

        // Priority 2: full-length YouTube player when available over http/https
        if (ytReady && !ytFailed && ytPlayer && typeof ytPlayer.playVideo === "function") {
            activeEngine = "youtube";
            ytPlayer.playVideo();
            syncPlayUI(true);
            showToast(`Playing ${cfg.music?.trackLabel || "Our Song"} 🎶`);
            return;
        }

        // Priority 3: direct audio stream (works everywhere including file://)
        playAudioFallback(true);
    }

    musicToggle?.addEventListener("click", toggleSongPlayback);
    songPlayButton?.addEventListener("click", toggleSongPlayback);
    initYoutubePlayer();

    // 10. Toast & Floating Hearts Helpers
    let toastTimer = null;
    const toastEl = document.getElementById("loveToast");

    function showToast(message) {
        if (!toastEl || !message) return;
        toastEl.textContent = message;
        toastEl.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.classList.remove("show");
        }, 3200);
    }

    function spawnParticles(symbols, count) {
        const container = document.querySelector(".hearts-container");
        if (!container) return;

        for (let i = 0; i < count; i += 1) {
            const el = document.createElement("span");
            el.className = "floating-heart";
            el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
            el.style.left = `${Math.random() * 100}%`;
            el.style.fontSize = `${14 + Math.random() * 14}px`;
            el.style.animationDuration = `${4 + Math.random() * 4}s`;
            el.style.animationDelay = `${Math.random() * 0.4}s`;
            container.appendChild(el);
            setTimeout(() => el.remove(), 8000);
        }
    }

    function createAmbientHearts() {
        const container = document.querySelector(".hearts-container");
        if (!container) return;
        const symbols = ["💕", "❤️", "✨", "🌸"];
        for (let i = 0; i < 14; i += 1) {
            const heart = document.createElement("span");
            heart.className = "floating-heart";
            heart.textContent = symbols[i % symbols.length];
            heart.style.left = `${Math.random() * 100}%`;
            heart.style.fontSize = `${12 + Math.random() * 12}px`;
            heart.style.animationDuration = `${12 + Math.random() * 10}s`;
            heart.style.animationDelay = `${Math.random() * 8}s`;
            container.appendChild(heart);
        }
    }

    applyConfig();
    initJourneyCounter();
    createAmbientHearts();
});
