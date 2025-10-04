document.addEventListener('DOMContentLoaded', () => {

    // --- Smooth Scroll & Menu Mobile ---
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });
    });

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    // --- Animasi Scroll Dua Arah (dengan Staggered & Progress Bar) ---
    const animatedElements = document.querySelectorAll('.fade-in, .slide-up, .slide-in-right');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const target = entry.target;
            if (entry.isIntersecting) {
                const parentGrid = target.closest('.features-grid, .website-grid, .skills-grid');
                if (parentGrid) {
                    const items = Array.from(parentGrid.children);
                    const index = items.indexOf(target);
                    target.style.transitionDelay = `${index * 150}ms`;
                }
                if (target.classList.contains('skill-item')) {
                    const progressBar = target.querySelector('.progress');
                    progressBar.style.width = progressBar.dataset.progress + '%';
                }
                target.classList.add('is-visible');
            } else {
                target.style.transitionDelay = '0ms';
                if (target.classList.contains('skill-item')) {
                    target.querySelector('.progress').style.width = '0%';
                }
                target.classList.remove('is-visible');
            }
        });
    }, { threshold: 0.1 });
    animatedElements.forEach(element => observer.observe(element));
    
    // --- Galeri 3D Showcase ---
    const cards = document.querySelectorAll('.showcase-card');
    let currentCard = 0;
    function animateShowcase() {
        if (cards.length === 0) return;
        cards.forEach((card, index) => {
            const offset = (index - currentCard + cards.length) % cards.length;
            const isVisible = offset <= 1;
            card.style.transform = `rotateY(${offset * -10}deg) translateX(${offset * 10}%) translateZ(${offset * -150}px)`;
            card.style.opacity = isVisible ? '1' : '0';
            card.style.zIndex = cards.length - offset;
        });
        currentCard = (currentCard + 1) % cards.length;
    }
    if (cards.length > 0) {
        animateShowcase();
        setInterval(animateShowcase, 4000);
    }

    // --- Efek Reaksi (Ripple) ---
    const rippleElements = document.querySelectorAll('.btn, .website-card, .feature-item, .btn-light');
    rippleElements.forEach(element => {
        element.addEventListener('click', function(e) {
            if (e.target.tagName === 'A' && e.target !== this) return;
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            this.appendChild(ripple);
            setTimeout(() => { ripple.remove(); }, 600);
        });
    });

    // --- Light/Dark Mode Toggle ---
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    const applyTheme = (theme) => {
        body.classList.toggle('light-mode', theme === 'light');
    };
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        applyTheme(savedTheme);
    }
    themeToggle.addEventListener('click', () => {
        const isLight = body.classList.toggle('light-mode');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });
    
    // --- Tombol Back to Top ---
    const backToTopBtn = document.getElementById('backToTopBtn');
    window.addEventListener('scroll', () => {
        backToTopBtn.classList.toggle('visible', window.scrollY > 300);
    });

    // --- Testimonial Slider ---
    const slider = document.querySelector('.testimonial-slider');
    if (slider) {
        const slidesContainer = slider.querySelector('.testimonial-slides');
        const slides = slider.querySelectorAll('.testimonial-slide');
        const prevBtn = slider.querySelector('.slider-nav.prev');
        const nextBtn = slider.querySelector('.slider-nav.next');
        const dotsContainer = slider.querySelector('.slider-dots');
        let currentIndex = 0;
        let slideInterval;
        slides.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => { goToSlide(i); resetInterval(); });
            dotsContainer.appendChild(dot);
        });
        const dots = dotsContainer.querySelectorAll('.dot');
        const goToSlide = (index) => {
            slidesContainer.style.transform = `translateX(-${index * 100}%)`;
            dots.forEach(dot => dot.classList.remove('active'));
            dots[index].classList.add('active');
            currentIndex = index;
        };
        const nextSlide = () => goToSlide((currentIndex + 1) % slides.length);
        const prevSlide = () => goToSlide((currentIndex - 1 + slides.length) % slides.length);
        const startInterval = () => { slideInterval = setInterval(nextSlide, 5000); };
        const resetInterval = () => { clearInterval(slideInterval); startInterval(); };
        nextBtn.addEventListener('click', () => { nextSlide(); resetInterval(); });
        prevBtn.addEventListener('click', () => { prevSlide(); resetInterval(); });
        startInterval();
    }

    // --- Project Detail Modal ---
    const projectCards = document.querySelectorAll('.website-card');
    const modal = document.getElementById('projectModal');
    if (modal) {
        const modalCloseBtn = document.getElementById('modalCloseBtn');
        const modalImage = document.getElementById('modalImage');
        const modalTitle = document.getElementById('modalTitle');
        const modalDescription = document.getElementById('modalDescription');
        const modalLink = document.getElementById('modalLink');
        projectCards.forEach(card => {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                modalImage.src = card.dataset.image;
                modalTitle.textContent = card.dataset.title;
                modalDescription.textContent = card.dataset.description;
                modalLink.href = card.dataset.link;
                modal.classList.add('active');
            });
        });
        const closeModal = () => modal.classList.remove('active');
        modalCloseBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }
    
    // --- Interactive Contact Form ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const formEmail = document.getElementById('formEmail');
        const formStatus = document.getElementById('formStatus');
        const validateEmail = (email) => {
            const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
            return re.test(String(email).toLowerCase());
        };
        formEmail.addEventListener('input', () => {
            const emailError = formEmail.nextElementSibling;
            if (formEmail.value && !validateEmail(formEmail.value)) {
                formEmail.classList.add('invalid');
                emailError.textContent = 'Format email tidak valid.';
            } else {
                formEmail.classList.remove('invalid');
                emailError.textContent = '';
            }
        });
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            formStatus.style.display = 'none';
            let isValid = true;
            if (!validateEmail(formEmail.value)) {
                formEmail.classList.add('invalid');
                formEmail.nextElementSibling.textContent = 'Tolong masukkan email yang valid sebelum mengirim.';
                isValid = false;
            }
            if (!isValid) return;
            const submitButton = contactForm.querySelector('button[type="submit"]');
            submitButton.textContent = 'Mengirim...';
            submitButton.disabled = true;
            setTimeout(() => {
                formStatus.textContent = 'Pesan Anda berhasil disimulasikan terkirim!';
                formStatus.className = 'success';
                formStatus.style.display = 'block';
                submitButton.textContent = 'Kirim Pesan';
                submitButton.disabled = false;
                contactForm.reset();
                formEmail.classList.remove('invalid');
                formEmail.nextElementSibling.textContent = '';
            }, 1500);
        });
    }

    // --- Device Status (Baterai, Jaringan & IP) ---
    const batteryCard = document.getElementById('battery-card');
    const chargingCard = document.getElementById('charging-card');
    const networkCard = document.getElementById('network-card');
    const ipCard = document.getElementById('ip-card');

    async function getBatteryStatus() {
        if (!('getBattery' in navigator)) {
            if(batteryCard) batteryCard.style.display = 'none';
            if(chargingCard) chargingCard.style.display = 'none';
            return;
        }
        try {
            const battery = await navigator.getBattery();
            const batteryLevelEl = document.getElementById('battery-level');
            const chargingStatusEl = document.getElementById('charging-status');
            const chargingIcon = chargingCard.querySelector('.icon-charging');
            const notChargingIcon = chargingCard.querySelector('.icon-not-charging');

            const updateBatteryInfo = () => {
                const level = Math.floor(battery.level * 100);
                batteryLevelEl.textContent = `${level}%`;
                chargingStatusEl.textContent = battery.charging ? 'Mengisi Daya' : 'Tidak Mengisi Daya';
                chargingIcon.classList.toggle('hidden', !battery.charging);
                notChargingIcon.classList.toggle('hidden', battery.charging);
            };
            updateBatteryInfo();
            battery.addEventListener('chargingchange', updateBatteryInfo);
            battery.addEventListener('levelchange', updateBatteryInfo);
        } catch (error) {
            if(batteryCard) batteryCard.style.display = 'none';
            if(chargingCard) chargingCard.style.display = 'none';
        }
    }

    async function getIpAddress() {
        if (!ipCard) return;
        try {
            const ipAddressEl = document.getElementById('ip-address');
            const response = await fetch('https://api.ipify.org?format=json');
            if (!response.ok) throw new Error('Network response was not ok');
            const data = await response.json();
            ipAddressEl.textContent = data.ip;
        } catch (error) {
            ipCard.style.display = 'none';
        }
    }

    function updateNetworkStatus() {
        if (!networkCard) return;
        const statusEl = document.getElementById('network-status');
        const onlineIcon = networkCard.querySelector('.icon-online');
        const offlineIcon = networkCard.querySelector('.icon-offline');
        
        if (navigator.onLine) {
            statusEl.textContent = 'Online';
            statusEl.style.color = 'var(--discord-green)';
            onlineIcon.classList.remove('hidden');
            offlineIcon.classList.add('hidden');
        } else {
            statusEl.textContent = 'Offline';
            statusEl.style.color = 'var(--discord-red)';
            onlineIcon.classList.add('hidden');
            offlineIcon.classList.remove('hidden');
        }
    }

    getBatteryStatus();
    getIpAddress();
    updateNetworkStatus();
    window.addEventListener('online', updateNetworkStatus);
    window.addEventListener('offline', updateNetworkStatus);
    
    // --- Typing Animation ---
    const typingTextElement = document.getElementById('typing-text');
    if (typingTextElement) {
        const textToType = "XyKall PAGE";
        let charIndex = 0;
        const cursor = document.querySelector('.cursor');

        function typeWriter() {
            if (charIndex < textToType.length) {
                typingTextElement.textContent += textToType.charAt(charIndex);
                charIndex++;
                setTimeout(typeWriter, 120);
            } else {
                if(cursor) cursor.style.display = 'none';
            }
        }
        setTimeout(typeWriter, 1000);
    }

});