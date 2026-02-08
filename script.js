const TARGET_DATE = new Date('2026-02-06T00:00:00'); // Target Date

document.addEventListener('DOMContentLoaded', () => {
    const loginScreen = document.getElementById('loginApp');
    const envelopeScreen = document.getElementById('envelopeApp');
    const loginBtn = document.getElementById('loginBtn');
    const loginError = document.getElementById('loginError');
    const mainApp = document.getElementById('mainApp');

    // Date Inputs
    const dayInput = document.getElementById('dayInput');
    const monthInput = document.getElementById('monthInput');
    const yearInput = document.getElementById('yearInput');

    // Overlays
    const letterOverlay = document.getElementById('letterOverlay');
    const specialOverlay = document.getElementById('specialMessageOverlay');
    const eidOverlay = document.getElementById('eidMessageOverlay');
    const weddingOverlay = document.getElementById('weddingMessageOverlay');

    // Reveal Buttons
    const specialEnvelope = document.getElementById('specialEnvelope');
    const arrowReveal = document.getElementById('arrowReveal');
    const heartReveal = document.getElementById('heartReveal');

    // Close Buttons
    const closeLetterBtn = document.getElementById('closeLetter');
    const closeEid = document.getElementById('closeEid');
    const closeWedding = document.getElementById('closeWedding');
    const closeSpecial = document.querySelector('.close-special');

    // Correct Date Password: 27/3/2025
    const TARGET_DAY = "27";
    const TARGET_MONTH = "3";
    const TARGET_YEAR = "2025";

    // Login Logic
    const handleLogin = () => {
        const d = dayInput.value.trim();
        const m = monthInput.value.trim();
        const y = yearInput.value.trim();

        if (d === TARGET_DAY && m === TARGET_MONTH && y === TARGET_YEAR) {
            loginScreen.classList.remove('active');
            envelopeScreen.classList.add('active');
            // Try to play immediately session starts
            if (audio) {
                audio.play().then(() => {
                    isMusicPlaying = true;
                    localStorage.setItem('bgMusicPlaying', 'true');
                    if (musicBtn) musicBtn.innerText = '⏸️';
                }).catch(() => {
                    console.log("Immediate play failed, fallback to interaction listener.");
                    startMusicInteraction();
                });
            }
        } else {
            loginError.innerText = "تاريخ غلط يا Ahmad Hany 😜 حاول تاني!";
            loginError.style.animation = "shake 0.5s";
            setTimeout(() => loginError.style.animation = "", 500);
        }
    };

    if (loginBtn) {
        loginBtn.addEventListener('click', handleLogin);
    }

    // Auto-Login Check (for returning from other pages)
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('auth') === 'true') {
        loginScreen.classList.remove('active');
        mainApp.classList.add('active'); // Go straight to main app (skip envelope too if returning)
        // Or go to envelope? User likely wants to see memories directly.
        mainApp.style.display = 'block';
    }


    // Envelope Interaction
    const envelope = document.getElementById('envelope');
    if (envelope) {
        envelope.addEventListener('click', () => {
            if (!envelope.classList.contains('open')) {
                envelope.classList.add('open');
                setTimeout(() => {
                    letterOverlay.classList.remove('active'); // Ensure reset
                    letterOverlay.style.display = 'flex'; // Force display flex for overlay
                    letterOverlay.classList.add('active');
                }, 1000); // Wait for animation
            }
        });
    }

    // Close Letter and Go to Main World
    if (closeLetterBtn) {
        closeLetterBtn.addEventListener('click', () => {
            closeAllOverlays();
        });
    }

    const enterWorldBtn = document.getElementById('enterWorldBtn');
    if (enterWorldBtn) {
        enterWorldBtn.addEventListener('click', () => {
            letterOverlay.classList.remove('active');
            letterOverlay.style.display = 'none';
            envelopeScreen.classList.remove('active');
            mainApp.classList.add('active');
            mainApp.style.display = 'block';
        });
    }

    // Helper to close all romantic messages
    function closeAllOverlays() {
        const allOverlays = document.querySelectorAll('.special-overlay, .overlay-screen');
        allOverlays.forEach(ov => {
            ov.classList.remove('active');
            // Force hide for elements using display: none/flex instead of classes
            ov.style.display = 'none';
        });
    }

    // Add click-to-close for all overlays when clicking the background
    document.querySelectorAll('.special-overlay, .overlay-screen').forEach(ov => {
        ov.addEventListener('click', (e) => {
            if (e.target === ov || e.target.classList.contains('close-special') || e.target.classList.contains('close-btn')) {
                closeAllOverlays();
            }
        });
    });

    if (specialEnvelope) {
        specialEnvelope.addEventListener('click', (e) => {
            e.stopPropagation();
            closeAllOverlays();
            if (specialOverlay) {
                specialOverlay.style.display = 'flex';
                specialOverlay.classList.add('active');
            }
        });
    }

    if (arrowReveal) {
        arrowReveal.addEventListener('click', (e) => {
            e.stopPropagation();
            closeAllOverlays();
            if (eidOverlay) {
                eidOverlay.style.display = 'flex';
                eidOverlay.classList.add('active');
            }
        });
    }

    if (heartReveal) {
        heartReveal.addEventListener('click', (e) => {
            e.stopPropagation();
            closeAllOverlays();
            if (weddingOverlay) {
                weddingOverlay.style.display = 'flex';
                weddingOverlay.classList.add('active');
            }
        });
    }

    // Navigation Logic
    const navBtns = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.section');

    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Check if button is for external link or logout
            if (btn.tagName === 'A') return;

            // Remove active class from all
            navBtns.forEach(b => b.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));

            // Add active to clicked
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            if (targetId && document.getElementById(targetId)) {
                closeAllOverlays(); // Close messages when switching tabs
                document.getElementById(targetId).classList.add('active');
            }
        });
    });

    // Media Logic
    const video = document.getElementById('mainVideo');
    const audio = document.getElementById('bgMusic');
    const musicBtn = document.getElementById('musicToggle');

    // Check if music was playing before
    let isMusicPlaying = localStorage.getItem('bgMusicPlaying') === 'true';

    // Initialize audio state from localStorage
    if (audio) {
        const savedTime = localStorage.getItem('bgMusicTime');
        if (savedTime) audio.currentTime = parseFloat(savedTime);

        if (isMusicPlaying) {
            audio.play().then(() => {
                if (musicBtn) musicBtn.innerText = '⏸️';
            }).catch(() => {
                console.log("Autoplay blocked, waiting for interaction.");
                isMusicPlaying = false;
                localStorage.setItem('bgMusicPlaying', 'false');
                if (musicBtn) musicBtn.innerText = '🎵';
                startMusicInteraction();
            });
        }
    }

    // Periodically save audio time
    setInterval(() => {
        if (audio && !audio.paused) {
            localStorage.setItem('bgMusicTime', audio.currentTime);
        }
    }, 1000);

    function startMusicInteraction() {
        document.body.addEventListener('click', () => {
            if (audio && !isMusicPlaying) {
                audio.play().then(() => {
                    isMusicPlaying = true;
                    localStorage.setItem('bgMusicPlaying', 'true');
                    if (musicBtn) musicBtn.innerText = '⏸️';
                }).catch(e => console.log("Audio auth blocked"));
            }
        }, { once: true });
    }

    if (musicBtn && audio) {
        musicBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (audio.paused) {
                audio.play();
                isMusicPlaying = true;
                localStorage.setItem('bgMusicPlaying', 'true');
                musicBtn.innerText = '⏸️';
            } else {
                audio.pause();
                isMusicPlaying = false;
                localStorage.setItem('bgMusicPlaying', 'false');
                musicBtn.innerText = '🎵';
            }
        });
    }

    if (video && audio) {
        video.addEventListener('play', () => {
            audio.pause();
        });

        video.addEventListener('pause', () => {
            if (isMusicPlaying) audio.play();
        });

        video.addEventListener('ended', () => {
            if (isMusicPlaying) audio.play();
        });
    }

    // Love Counter Logic (Integrated)
    const startDate = new Date('2025-03-27T00:00:00');

    function updateCounter() {
        const yearsEl = document.getElementById('years');
        if (!yearsEl) return;

        const now = new Date();
        let diff = now - startDate;

        if (diff < 0) diff = 0;

        const seconds = Math.floor((diff / 1000) % 60);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const days = Math.floor((diff / (1000 * 60 * 60 * 24)) % 30.44);
        const months = Math.floor((diff / (1000 * 60 * 60 * 24 * 30.44)) % 12);
        const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));

        yearsEl.innerText = years;
        document.getElementById('months').innerText = months;
        document.getElementById('days').innerText = days;
        document.getElementById('hours').innerText = hours;
        document.getElementById('minutes').innerText = minutes;
        document.getElementById('seconds').innerText = seconds;
    }

    setInterval(updateCounter, 1000);
    updateCounter();

});
