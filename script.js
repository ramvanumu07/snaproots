// Initialize AOS (Animate On Scroll) library
document.addEventListener('DOMContentLoaded', function() {
    // Initialize animations
    AOS.init({
        duration: 1200,
        once: false,
        mirror: true,
        offset: 120,
        easing: 'ease-in-out'
    });

    // Variables for audio handling
    const backgroundMusic = document.getElementById('background-music');
    const bgmToggle = document.getElementById('bgm-toggle');
    let isPlaying = false;
    
    // Background music toggle functionality
    function toggleBackgroundMusic() {
        if (isPlaying) {
            backgroundMusic.pause();
            bgmToggle.innerHTML = '<i class="fas fa-volume-mute"></i>';
            isPlaying = false;
        } else {
            // Try to play music
            const playPromise = backgroundMusic.play();
            
            // Handle the promise to catch autoplay restrictions
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    isPlaying = true;
                    bgmToggle.innerHTML = '<i class="fas fa-volume-up"></i>';
                }).catch(error => {
                    console.log("Autoplay prevented:", error);
                    bgmToggle.innerHTML = '<i class="fas fa-volume-mute"></i>';
                    isPlaying = false;
                });
            }
        }
    }
    
    // Set up music when page loads
    window.addEventListener('load', function() {
        // Make sure music is ready to play
        backgroundMusic.load();
        backgroundMusic.volume = 0.4; // Set volume to 40%
        
        // Try to play background music with a slight delay
        setTimeout(() => {
            const playPromise = backgroundMusic.play();
            
            // Handle the promise to catch autoplay restrictions
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    isPlaying = true;
                    bgmToggle.innerHTML = '<i class="fas fa-volume-up"></i>';
                }).catch(error => {
                    console.log("Autoplay prevented:", error);
                    bgmToggle.innerHTML = '<i class="fas fa-volume-mute"></i>';
                    isPlaying = false;
                });
            }
        }, 1000);
    });
    
    // Background music toggle event
    bgmToggle.addEventListener('click', toggleBackgroundMusic);
    
    // Elder voice recordings functionality
    const audioTracks = {
        'grandma-stories': document.getElementById('grandma-stories'),
        'grandma-advice': document.getElementById('grandma-advice'),
        'love-story': document.getElementById('love-story')
    };
    
    let currentlyPlaying = null;
    
    // Audio player controls
    const playButtons = document.querySelectorAll('.play-btn');
    playButtons.forEach(button => {
        button.addEventListener('click', function() {
            const audioId = this.getAttribute('data-audio');
            const audio = audioTracks[audioId];
            
            // Stop any currently playing audio
            if (currentlyPlaying && currentlyPlaying !== audio) {
                currentlyPlaying.pause();
                currentlyPlaying.currentTime = 0;
                
                // Reset icon of the previous button
                document.querySelector(`[data-audio="${Object.keys(audioTracks).find(key => audioTracks[key] === currentlyPlaying)}"]`).innerHTML = '<i class="fas fa-play"></i>';
            }
            
            // Toggle play/pause
            if (audio.paused) {
                // Lower background music volume when playing voice recordings
                if (isPlaying) {
                    backgroundMusic.volume = 0.1;
                }
                
                audio.play();
                this.innerHTML = '<i class="fas fa-pause"></i>';
                currentlyPlaying = audio;
                
                // Update progress bar
                updateProgressBar(audio, this.closest('.audio-wrapper').querySelector('.progress'));
            } else {
                audio.pause();
                this.innerHTML = '<i class="fas fa-play"></i>';
                currentlyPlaying = null;
                
                // Restore background music volume
                if (isPlaying) {
                    backgroundMusic.volume = 0.4;
                }
            }
        });
    });
    
    // Update progress bar for audio playback
    function updateProgressBar(audio, progressBar) {
        const interval = setInterval(() => {
            if (audio.paused) {
                clearInterval(interval);
                return;
            }
            
            const progress = (audio.currentTime / audio.duration) * 100;
            progressBar.style.width = `${progress}%`;
            
            // Update timestamp
            const timestampElement = progressBar.closest('.audio-wrapper').querySelector('.timestamp');
            timestampElement.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
            
            // When audio ends
            if (audio.ended) {
                clearInterval(interval);
                const button = document.querySelector(`[data-audio="${Object.keys(audioTracks).find(key => audioTracks[key] === audio)}"]`);
                button.innerHTML = '<i class="fas fa-play"></i>';
                
                // Restore background music volume
                if (isPlaying) {
                    backgroundMusic.volume = 0.4;
                }
            }
        }, 100);
    }
    
    // Format time for audio player
    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);
        return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
    }
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get the target section
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            // Scroll to the target section
            window.scrollTo({
                top: targetSection.offsetTop,
                behavior: 'smooth'
            });
            
            // Update active link
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            this.classList.add('active');
            
            // Close mobile menu if open
            const hamburger = document.querySelector('.hamburger-menu');
            const navLinksContainer = document.querySelector('.nav-links');
            if (hamburger && window.innerWidth < 768 && navLinksContainer.style.display === 'flex') {
                navLinksContainer.style.display = 'none';
                hamburger.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    });
    
    // Update active navigation link based on scroll position
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        
        // Add or remove background from navigation based on scroll position
        const nav = document.querySelector('.main-nav');
        if (scrollPosition > 50) {
            nav.style.padding = '0.8rem 5%';
            nav.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
        } else {
            nav.style.padding = '1rem 5%';
            nav.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
        }
        
        // Update active navigation link
        const sections = document.querySelectorAll('.page');
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // Add parallax effect to family photo
    const photoFrame = document.querySelector('.photo-frame');
    window.addEventListener('mousemove', function(e) {
        if (!photoFrame) return;
        
        const mouseX = e.clientX / window.innerWidth - 0.5;
        const mouseY = e.clientY / window.innerHeight - 0.5;
        
        photoFrame.style.transform = `perspective(1000px) rotateY(${mouseX * 5}deg) rotateX(${mouseY * -5}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    // Reset transform when mouse leaves
    if (photoFrame) {
        photoFrame.addEventListener('mouseleave', function() {
            photoFrame.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) scale3d(1, 1, 1)';
        });
    }
    
    // Photo gallery lightbox effect for memories
    const memoryItems = document.querySelectorAll('.memory-item');
    memoryItems.forEach(item => {
        const image = item.querySelector('img');
        
        if (image) {
            image.addEventListener('click', function() {
                // Create lightbox elements
                const lightbox = document.createElement('div');
                lightbox.className = 'lightbox';
                
                const lightboxContent = document.createElement('div');
                lightboxContent.className = 'lightbox-content';
                
                const lightboxImage = document.createElement('img');
                lightboxImage.src = this.src;
                
                const closeButton = document.createElement('span');
                closeButton.className = 'lightbox-close';
                closeButton.innerHTML = '&times;';
                
                // Assemble and add to DOM
                lightboxContent.appendChild(lightboxImage);
                lightboxContent.appendChild(closeButton);
                lightbox.appendChild(lightboxContent);
                document.body.appendChild(lightbox);
                
                // Prevent scrolling when lightbox is open
                document.body.style.overflow = 'hidden';
                
                // Close lightbox on button click
                closeButton.addEventListener('click', function() {
                    document.body.removeChild(lightbox);
                    document.body.style.overflow = 'auto';
                });
                
                // Close lightbox on background click
                lightbox.addEventListener('click', function(e) {
                    if (e.target === lightbox) {
                        document.body.removeChild(lightbox);
                        document.body.style.overflow = 'auto';
                    }
                });
            });
        }
    });
    
    // Contact button functionality
    const contactBtn = document.querySelector('.contact-btn');
    if (contactBtn) {
        contactBtn.addEventListener('click', function() {
            // Create modal
            const modal = document.createElement('div');
            modal.className = 'contact-modal';
            
            const modalContent = document.createElement('div');
            modalContent.className = 'modal-content';
            
            const closeBtn = document.createElement('span');
            closeBtn.className = 'modal-close';
            closeBtn.innerHTML = '&times;';
            
            const heading = document.createElement('h3');
            heading.textContent = 'Create Your Family Legacy';
            
            const form = document.createElement('form');
            form.innerHTML = `
                <div class="form-group">
                    <label for="name">Your Name</label>
                    <input type="text" id="name" placeholder="Enter your name">
                </div>
                <div class="form-group">
                    <label for="email">Email Address</label>
                    <input type="email" id="email" placeholder="Enter your email">
                </div>
                <div class="form-group">
                    <label for="phone">Phone Number</label>
                    <input type="tel" id="phone" placeholder="Enter your phone number">
                </div>
                <div class="form-group">
                    <label for="message">Message</label>
                    <textarea id="message" placeholder="Tell us about your family..."></textarea>
                </div>
                <button type="submit" class="submit-btn">Send Message</button>
            `;
            
            // Assemble and add to DOM
            modalContent.appendChild(closeBtn);
            modalContent.appendChild(heading);
            modalContent.appendChild(form);
            modal.appendChild(modalContent);
            document.body.appendChild(modal);
            
            // Prevent scrolling when modal is open
            document.body.style.overflow = 'hidden';
            
            // Close modal on button click
            closeBtn.addEventListener('click', function() {
                document.body.removeChild(modal);
                document.body.style.overflow = 'auto';
            });
            
            // Close modal on background click
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    document.body.removeChild(modal);
                    document.body.style.overflow = 'auto';
                }
            });
            
            // Form submission
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Show thank you message
                modalContent.innerHTML = `
                    <span class="modal-close">&times;</span>
                    <div class="thank-you-message">
                        <i class="fas fa-check-circle"></i>
                        <h3>Thank You!</h3>
                        <p>We've received your message and will contact you shortly to discuss creating your beautiful family website.</p>
                    </div>
                `;
                
                // Reattach close event listener
                const newCloseBtn = modalContent.querySelector('.modal-close');
                newCloseBtn.addEventListener('click', function() {
                    document.body.removeChild(modal);
                    document.body.style.overflow = 'auto';
                });
            });
        });
    }

    // Add animated typing effect to the welcome message
    const welcomeMessage = document.querySelector('.welcome-message');
    if (welcomeMessage) {
        const text = welcomeMessage.textContent;
        welcomeMessage.textContent = '';
        
        let i = 0;
        function typeWriter() {
            if (i < text.length) {
                welcomeMessage.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }
        
        // Start typing effect after a delay
        setTimeout(typeWriter, 1000);
    }

    // Add different background effects for each page
    initializePageBackgroundEffects();
    
    // Add additional lightbox and modal CSS
    addDynamicStyles();
    
    // Initialize mobile responsiveness
    adjustForMobile();
});

// Add different background effects for each page
function initializePageBackgroundEffects() {
    // 1. Add floating hearts effect on thank you page
    const thankYouPage = document.getElementById('thank-you');
    if (thankYouPage) {
        for (let i = 0; i < 15; i++) {
            createFloatingElement(thankYouPage, 'heart', '<i class="fas fa-heart"></i>');
        }
    }
    
    // // 2. Add subtle star effect to home page
    // const homePage = document.getElementById('home');
    // if (homePage) {
    //     for (let i = 0; i < 20; i++) {
    //         createFloatingElement(homePage, 'star', '<i class="fas fa-star"></i>', true);
    //     }
    // }
    
    // 3. Add bubble effect to journey page
    const journeyPage = document.getElementById('journey');
    if (journeyPage) {
        for (let i = 0; i < 12; i++) {
            createFloatingElement(journeyPage, 'bubble', '', true);
        }
    }
    
    // 4. Add leaf effect to members page
    const membersPage = document.getElementById('members');
    if (membersPage) {
        const leafTypes = ['fas fa-leaf', 'fab fa-canadian-maple-leaf', 'fas fa-seedling'];
        for (let i = 0; i < 10; i++) {
            const leafIcon = leafTypes[Math.floor(Math.random() * leafTypes.length)];
            createFloatingElement(membersPage, 'leaf', `<i class="${leafIcon}"></i>`, true);
        }
    }
    
    // 5. Add sparkle effect to special place page
    const specialPage = document.getElementById('special-place');
    if (specialPage) {
        for (let i = 0; i < 15; i++) {
            createFloatingElement(specialPage, 'sparkle', '<i class="fas fa-sparkles"></i>', true);
        }
    }
    
    // 6. Add note effect to elders page
    const eldersPage = document.getElementById('elders');
    if (eldersPage) {
        const noteTypes = ['fas fa-music', 'fas fa-notes-medical', 'fas fa-note-sticky'];
        for (let i = 0; i < 10; i++) {
            const noteIcon = noteTypes[Math.floor(Math.random() * noteTypes.length)];
            createFloatingElement(eldersPage, 'note', `<i class="${noteIcon}"></i>`, true);
        }
    }
    
    // 7. Add photo effect to memories page
    const memoriesPage = document.getElementById('memories');
    if (memoriesPage) {
        for (let i = 0; i < 8; i++) {
            createFloatingElement(memoriesPage, 'photo', '<i class="fas fa-image"></i>', true);
        }
    }
}

// Create floating elements with different behaviors
function createFloatingElement(container, className, innerHTML, subtle = false) {
    const element = document.createElement('div');
    element.className = `floating-element floating-${className}`;
    element.innerHTML = innerHTML;
    
    // Random position, size and animation duration
    const size = Math.random() * 15 + (subtle ? 5 : 10);
    const left = Math.random() * 100;
    const animationDuration = Math.random() * 10 + (subtle ? 15 : 10);
    const opacity = subtle ? 0.15 + Math.random() * 0.2 : 0.6;
    
    element.style.left = `${left}%`;
    element.style.fontSize = `${size}px`;
    element.style.animationDuration = `${animationDuration}s`;
    element.style.opacity = opacity.toString();
    
    // Add a slight delay before starting animation
    element.style.animationDelay = `${Math.random() * 5}s`;
    
    // Random color - different palettes for different elements
    let colors;
    switch(className) {
        case 'heart':
            colors = ['#dc143c', '#ff6b81', '#d4af37', '#c0c0c0'];
            break;
        case 'star':
            colors = ['#ffd700', '#f8f8ff', '#e6e6fa', '#b0c4de'];
            break;
        case 'bubble':
            colors = ['#87ceeb', '#b0e0e6', '#add8e6', '#e0ffff'];
            element.style.borderRadius = '50%';
            element.style.width = `${size * 2}px`;
            element.style.height = `${size * 2}px`;
            element.style.background = colors[Math.floor(Math.random() * colors.length)];
            break;
        case 'leaf':
            colors = ['#228b22', '#32cd32', '#008000', '#556b2f'];
            break;
        case 'sparkle':
            colors = ['#ffd700', '#ffdf00', '#ffffe0', '#fffacd'];
            break;
        case 'note':
            colors = ['#ff8c00', '#ffa500', '#ff7f50', '#ffdab9'];
            break;
        case 'photo':
            colors = ['#4682b4', '#5f9ea0', '#6495ed', '#87ceeb'];
            break;
        default:
            colors = ['#dc143c', '#ff6b81', '#d4af37', '#c0c0c0'];
    }
    
    element.style.color = colors[Math.floor(Math.random() * colors.length)];
    
    container.appendChild(element);
}

// Add all dynamic CSS styles
function addDynamicStyles() {
    const style = document.createElement('style');
    style.textContent = `
        /* Lightbox CSS */
        .lightbox {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 2000;
        }
        
        .lightbox-content {
            position: relative;
            max-width: 90%;
            max-height: 90%;
        }
        
        .lightbox-content img {
            max-width: 100%;
            max-height: 90vh;
            display: block;
            box-shadow: 0 0 25px rgba(255, 255, 255, 0.1);
        }
        
        .lightbox-close {
            position: absolute;
            top: -40px;
            right: 0;
            color: white;
            font-size: 35px;
            cursor: pointer;
        }
        
        /* Contact modal CSS */
        .contact-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 2000;
        }
        
        .modal-content {
            position: relative;
            background-color: white;
            padding: 2rem;
            border-radius: 8px;
            max-width: 500px;
            width: 90%;
        }
        
        .modal-close {
            position: absolute;
            top: 10px;
            right: 15px;
            font-size: 28px;
            cursor: pointer;
            color: #333;
        }
        
        .form-group {
            margin-bottom: 1.5rem;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 500;
        }
        
        .form-group input,
        .form-group textarea {
            width: 100%;
            padding: 0.75rem;
            border: 1px solid #ddd;
            border-radius: 4px;
            font-family: inherit;
        }
        
        .form-group textarea {
            height: 120px;
            resize: vertical;
        }
        
        .submit-btn {
            background-color: var(--primary-color);
            color: white;
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 4px;
            cursor: pointer;
            font-weight: 500;
            font-family: inherit;
            transition: background-color 0.3s;
        }
        
        .submit-btn:hover {
            background-color: var(--primary-dark);
        }
        
        .thank-you-message {
            text-align: center;
            padding: 1rem;
        }
        
        .thank-you-message i {
            font-size: 3rem;
            color: #4CAF50;
            margin-bottom: 1rem;
        }
        
        /* Floating elements animations */
        .floating-element {
            position: absolute;
            animation: float linear infinite;
            bottom: -20px;
            z-index: 0;
            pointer-events: none;
        }
        
        .floating-heart {
            opacity: 0.6;
        }
        
        .floating-bubble {
            background-color: rgba(255, 255, 255, 0.4);
            border-radius: 50%;
        }
        
        @keyframes float {
            0% {
                bottom: -20px;
                opacity: 0;
            }
            20% {
                opacity: 0.8;
            }
            80% {
                opacity: 0.8;
            }
            100% {
                bottom: 100%;
                opacity: 0;
            }
        }
        
        @keyframes sway {
            0% {
                transform: translateX(0) rotate(0deg);
            }
            25% {
                transform: translateX(10px) rotate(10deg);
            }
            50% {
                transform: translateX(-5px) rotate(-5deg);
            }
            75% {
                transform: translateX(5px) rotate(5deg);
            }
            100% {
                transform: translateX(0) rotate(0deg);
            }
        }
        
        .floating-leaf {
            animation: float linear infinite, sway 5s ease-in-out infinite;
        }
        
        /* Hamburger menu for mobile */
        .hamburger-menu {
            display: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            margin-left: auto;
            margin-right: 1rem;
        }
        
        /* Mobile-specific styles */
        @media (max-width: 768px) {
            .main-nav {
                flex-wrap: wrap;
                justify-content: space-between;
                padding: 0.8rem 5%;
            }
            
            .hamburger-menu {
                display: block;
            }
            
            .nav-links {
                display: none;
                width: 100%;
                flex-direction: column;
                text-align: center;
                padding: 0.5rem 0;
                margin-top: 0.5rem;
                background-color: rgba(0, 0, 0, 0.95);
                border-radius: 0 0 5px 5px;
            }
            
            .nav-links a {
                padding: 0.8rem 0;
                margin: 0;
            }
            
            .timeline::after {
                left: 31px;
            }
            
            .timeline-item {
                width: 100%;
                padding-left: 70px;
                padding-right: 25px;
                margin-bottom: 2rem;
            }
            
            .timeline-item.left,
            .timeline-item.right {
                left: 0;
            }
            
            .timeline-item.left .timeline-date,
            .timeline-item.right .timeline-date {
                left: 0;
            }
            
            .members-container {
                grid-template-columns: 1fr;
            }
            
            .member-card {
                max-width: 100%;
                margin-bottom: 2rem;
            }
            
            .special-place-container {
                flex-direction: column;
            }
            
            .special-place-image, 
            .special-place-description {
                width: 100%;
                padding: 1rem;
            }
            
            .elders-container {
                flex-direction: column;
            }
            
            .elder-photo, 
            .audio-player {
                padding: 1rem;
            }
            
            .memory-gallery {
                grid-template-columns: 1fr;
            }
        }
    `;
    
    document.head.appendChild(style);
}

// Add CSS for mobile responsiveness
window.addEventListener('resize', adjustForMobile);

// Call once on page load
function adjustForMobile() {
    const width = window.innerWidth;
    
    // For small screens
    if (width < 768) {
        // Convert navigation to hamburger menu
        const nav = document.querySelector('.main-nav');
        const navLinks = document.querySelector('.nav-links');
        
        if (nav && !document.querySelector('.hamburger-menu')) {
            // Create hamburger menu button if it doesn't exist
            const hamburger = document.createElement('div');
            hamburger.className = 'hamburger-menu';
            hamburger.innerHTML = '<i class="fas fa-bars"></i>';
            
            // Position the hamburger between logo and audio control
            const audioControl = document.querySelector('.audio-control');
            if (audioControl) {
                nav.insertBefore(hamburger, audioControl);
            } else {
                nav.appendChild(hamburger);
            }
            
            // Add click event to toggle navigation
            hamburger.addEventListener('click', function() {
                if (navLinks.style.display === 'flex') {
                    navLinks.style.display = 'none';
                    this.innerHTML = '<i class="fas fa-bars"></i>';
                } else {
                    navLinks.style.display = 'flex';
                    this.innerHTML = '<i class="fas fa-times"></i>';
                }
            });
        }
        
        // Hide nav links by default on mobile
        if (navLinks) {
            navLinks.style.display = 'none';
        }
        
        // Adjust member cards for mobile
        const memberCards = document.querySelectorAll('.member-card');
        memberCards.forEach(card => {
            card.style.maxWidth = '90%';
            card.style.margin = '0 auto 2rem auto';
        });
        
        // Fix timeline for mobile
        const timelineItems = document.querySelectorAll('.timeline-item');
        timelineItems.forEach(item => {
            item.style.width = '100%';
            item.style.padding = '0 30px 0 70px';
        });
    } else {
        // Reset styles for desktop
        const navLinks = document.querySelector('.nav-links');
        if (navLinks) {
            navLinks.style.display = 'flex';
        }
        
        // Reset member cards for desktop
        const memberCards = document.querySelectorAll('.member-card');
        memberCards.forEach(card => {
            card.style.maxWidth = '';
            card.style.margin = '';
        });
        
        // Reset timeline for desktop
        const timelineItems = document.querySelectorAll('.timeline-item');
        timelineItems.forEach(item => {
            item.style.width = '';
            item.style.padding = '';
        });
    }
}