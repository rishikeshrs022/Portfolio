document.addEventListener('DOMContentLoaded', () => {

    /* ========================================================================= */
    /* 1. HERO SECTION TYPING ANIMATION                                          */
    /* ========================================================================= */
    const textWords = [
        "B.Sc. Information Technology Student",
        "Java Programmer",
        "AI & Computer Vision Enthusiast",
        "Problem Solver"
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingDelay = 100;
    const erasingDelay = 50;
    const newWordDelay = 2000;
    const typingSpan = document.getElementById("hero-subtitle");

    function typeEffect() {
        if (!typingSpan) return;
        const currentWord = textWords[wordIndex];
        
        if (isDeleting) {
            typingSpan.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingSpan.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? erasingDelay : typingDelay;

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = newWordDelay;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % textWords.length;
            typeSpeed = 500;
        }

        setTimeout(typeEffect, typeSpeed);
    }
    
    // Start typing effect
    setTimeout(typeEffect, 1000);


    /* ========================================================================= */
    /* 2. SCROLL EVENTS & NAVIGATION SPY                                         */
    /* ========================================================================= */
    const header = document.getElementById('header');
    const backToTop = document.getElementById('back-to-top');
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY;

        // Sticky Header Glassmorphism
        if (scrollPos > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Back to top visibility
        if (scrollPos > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }

        // Scroll Spy active nav link
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // Scroll to Top action
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Mobile Navigation Toggle
    const mobileToggle = document.getElementById('mobile-nav-toggle');
    const navLinksList = document.getElementById('nav-links');

    if (mobileToggle && navLinksList) {
        mobileToggle.addEventListener('click', () => {
            navLinksList.classList.toggle('show');
            const icon = mobileToggle.querySelector('i');
            if (navLinksList.classList.contains('show')) {
                icon.className = 'fa-solid fa-xmark';
                navLinksList.style.display = 'flex';
                navLinksList.style.flexDirection = 'column';
                navLinksList.style.position = 'absolute';
                navLinksList.style.top = '100%';
                navLinksList.style.left = '0';
                navLinksList.style.width = '100%';
                navLinksList.style.background = 'var(--glass-bg)';
                navLinksList.style.backdropFilter = 'blur(12px)';
                navLinksList.style.padding = '1.5rem';
                navLinksList.style.borderBottom = '1px solid var(--border-color)';
                navLinksList.style.gap = '1.25rem';
            } else {
                icon.className = 'fa-solid fa-bars';
                navLinksList.removeAttribute('style');
            }
        });

        // Close menu on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinksList.classList.remove('show');
                const icon = mobileToggle.querySelector('i');
                icon.className = 'fa-solid fa-bars';
                navLinksList.removeAttribute('style');
            });
        });
    }


    /* ========================================================================= */
    /* 3. CONTACT FORM SUBMISSION MOCK                                           */
    /* ========================================================================= */
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = document.getElementById('btn-submit-form');
            const originalText = submitBtn.innerHTML;
            
            // Show sending state
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';

            // Simulate form submission API response
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                
                // Show Success message
                formStatus.className = 'form-status success';
                formStatus.innerHTML = '<i class="fa-solid fa-circle-check"></i> Message sent successfully! Thank you, I will get back to you soon.';
                
                // Reset form fields
                contactForm.reset();
                
                // Hide status after 5 seconds
                setTimeout(() => {
                    formStatus.style.display = 'none';
                }, 5000);
            }, 1500);
        });
    }


    /* ========================================================================= */
    /* 4. PROJECT DRAWER SWITCHBOARD                                             */
    /* ========================================================================= */
    const demoBtns = document.querySelectorAll('.demo-btn');
    const showcaseDrawer = document.getElementById('project-showcase-drawer');
    const showcaseTitle = document.getElementById('showcase-title');
    const closeShowcase = document.getElementById('close-showcase');
    const widgetCampusAI = document.getElementById('widget-campusai');
    const widgetTrafficEye = document.getElementById('widget-trafficeye');
    let activeProject = null;

    demoBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const projectType = btn.getAttribute('data-project');
            
            // Scroll to the drawer area
            setTimeout(() => {
                showcaseDrawer.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);

            if (activeProject === projectType) {
                // If clicking the active demo button, close it
                closeShowcaseDrawer();
                return;
            }

            // Open the appropriate widget
            openShowcaseDrawer(projectType);
        });
    });

    if (closeShowcase) {
        closeShowcase.addEventListener('click', closeShowcaseDrawer);
    }

    function openShowcaseDrawer(projectType) {
        showcaseDrawer.style.display = 'block';
        activeProject = projectType;

        // Hide all widgets first
        widgetCampusAI.style.display = 'none';
        widgetTrafficEye.style.display = 'none';

        // Reset demo button icons
        demoBtns.forEach(b => {
            const icon = b.querySelector('i');
            icon.className = 'fa-solid fa-chevron-down';
        });

        // Set active button icon
        const activeBtn = document.querySelector(`.demo-btn[data-project="${projectType}"]`);
        if (activeBtn) {
            activeBtn.querySelector('i').className = 'fa-solid fa-chevron-up';
        }

        if (projectType === 'campusai') {
            showcaseTitle.innerHTML = '<i class="fa-solid fa-comments-dollar"></i> Live Demo: CampusAI Assistant';
            widgetCampusAI.style.display = 'grid';
        } else if (projectType === 'trafficeye') {
            showcaseTitle.innerHTML = '<i class="fa-solid fa-traffic-light"></i> Live Simulation: TrafficEye Grid Control';
            widgetTrafficEye.style.display = 'grid';
            // Start traffic simulation canvas
            initTrafficSimulation();
        }
    }

    function closeShowcaseDrawer() {
        showcaseDrawer.style.display = 'none';
        activeProject = null;

        // Hide all widgets
        widgetCampusAI.style.display = 'none';
        widgetTrafficEye.style.display = 'none';

        // Terminate traffic loop
        stopTrafficSimulation();

        // Reset button icons
        demoBtns.forEach(b => {
            const icon = b.querySelector('i');
            icon.className = 'fa-solid fa-chevron-down';
        });
    }


    /* ========================================================================= */
    /* 5. CAMPUSAI INTERACTIVE CHATBOT LOGIC                                     */
    /* ========================================================================= */
    const chatInput = document.getElementById('chat-input');
    const chatSendBtn = document.getElementById('chat-send-btn');
    const chatMessages = document.getElementById('chat-messages');
    const suggestionBtns = document.querySelectorAll('.suggestion-btn');

    if (chatSendBtn && chatInput && chatMessages) {
        chatSendBtn.addEventListener('click', handleUserChatMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleUserChatMessage();
        });

        // Handle quick queries from suggestion chips
        suggestionBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const query = btn.getAttribute('data-query');
                chatInput.value = query;
                handleUserChatMessage();
            });
        });
    }

    function handleUserChatMessage() {
        const text = chatInput.value.trim();
        if (!text) return;

        // Append User Bubble
        appendChatBubble(text, 'user');
        chatInput.value = '';

        // Trigger bot response after a short delay
        triggerBotResponse(text);
    }

    function appendChatBubble(message, sender) {
        const bubble = document.createElement('div');
        bubble.className = `chat-bubble ${sender}`;
        bubble.innerHTML = message;
        chatMessages.appendChild(bubble);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function triggerBotResponse(userMsg) {
        // Create and append typing indicator
        const typingId = document.createElement('div');
        typingId.className = 'chat-bubble bot typing-indicator-wrapper';
        typingId.innerHTML = `
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;
        chatMessages.appendChild(typingId);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        const cleanMsg = userMsg.toLowerCase();
        let reply = "";

        // Intent matching keyword trees
        if (cleanMsg.includes('skill') || cleanMsg.includes('technolog') || cleanMsg.includes('java') || cleanMsg.includes('dsa') || cleanMsg.includes('mysql')) {
            reply = "Rishikesh has a solid foundation in <strong>Java</strong> (HackerRank certified!) and <strong>Data Structures & Algorithms</strong>. In web development, he uses HTML5, CSS3, Javascript, React, and FastAPI, coupled with MySQL database expertise.";
        } else if (cleanMsg.includes('education') || cleanMsg.includes('college') || cleanMsg.includes('school') || cleanMsg.includes('kpr') || cleanMsg.includes('class')) {
            reply = "He is pursuing a <strong>B.Sc. in Information Technology</strong> at KPR College of Arts, Science and Research, Coimbatore (2024 - Present) with an impressive <strong>CGPA of 8.0/10</strong>. Prior to college, he scored 93% in Class XII and 78.6% in Class X at AKN HSS, Avinashi.";
        } else if (cleanMsg.includes('project') || cleanMsg.includes('trafficeye') || cleanMsg.includes('campusai') || cleanMsg.includes('chatbot') || cleanMsg.includes('traffic')) {
            reply = "Rishikesh's key projects include:<br>• <strong>CampusAI</strong>: An intelligent, NLP-powered chatbot answering campus queries.<br>• <strong>TrafficEye</strong>: A computer vision real-time traffic signal optimization solution using YOLO and OpenCV. Try opening the TrafficEye Simulator right here to see it in action!";
        } else if (cleanMsg.includes('contact') || cleanMsg.includes('email') || cleanMsg.includes('phone') || cleanMsg.includes('call') || cleanMsg.includes('reach') || cleanMsg.includes('address')) {
            reply = "You can connect with Rishikesh via:<br>• <strong>Email</strong>: <a href='mailto:rishikeshrs022@gmail.com' style='color: var(--primary-light)'>rishikeshrs022@gmail.com</a><br>• <strong>Phone</strong>: +91 88387 78735<br>• <strong>LinkedIn</strong>: <a href='https://www.linkedin.com/in/rishikesh-r-s-dev/' target='_blank' style='color: var(--primary-light)'>LinkedIn Profile</a><br>• <strong>GitHub</strong>: <a href='https://github.com/rishikeshrs022' target='_blank' style='color: var(--primary-light)'>GitHub Profile</a><br>• <strong>Location</strong>: Coimbatore, Tamil Nadu, India";
        } else if (cleanMsg.includes('achievement') || cleanMsg.includes('certificate') || cleanMsg.includes('sih') || cleanMsg.includes('hackathon') || cleanMsg.includes('contest')) {
            reply = "Rishikesh's certifications & achievements:<br>• <strong>HackerRank Certified</strong>: Java (Basic). View his profile <a href='https://www.hackerrank.com/profile/rishikeshrs022' target='_blank' style='color: var(--primary-light)'>here</a>.<br>• <strong>Smart India Hackathon (SIH) 2025</strong>: Proud participant resolving complex national challenges.<br>• <strong>LeetCode Profile</strong>: Solving data structures & algorithms on <a href='https://leetcode.com/u/rishikeshrs22/' target='_blank' style='color: var(--primary-light)'>LeetCode</a>.";
        } else if (cleanMsg.includes('hello') || cleanMsg.includes('hi') || cleanMsg.includes('hey')) {
            reply = "Hello! I can answer details about Rishikesh's resume. Try asking: 'Show me his skills', 'What is his education background?', 'Tell me about TrafficEye', or 'Get contact info'.";
        } else {
            reply = "I'm not sure about that one! Try asking about my creator's **skills**, **education**, **projects**, **achievements**, or **contact info**.";
        }

        setTimeout(() => {
            // Remove typing indicator
            typingId.remove();
            appendChatBubble(reply, 'bot');
        }, 1000);
    }


    /* ========================================================================= */
    /* 6. TRAFFICEYE ADAPTIVE TRAFFIC SIMULATION                                  */
    /* ========================================================================= */
    let canvas, ctx;
    let animationId = null;
    let simRunning = true;
    
    // Simulation configurations
    const LANE_WIDTH = 60;
    let spawnRate = 2000; // time in ms between car spawns
    let trafficDensityLevel = 2; // 1 = Low, 2 = Medium, 3 = High
    
    // Vehicles arrays
    let vehicles = [];
    let vehicleCount = 0;
    
    // Traffic Light phase state
    // Directions: 0 = North-South Green (East-West Red), 1 = East-West Green (North-South Red)
    let activePhase = 0; 
    let lightTimer = 0;
    let lightDurations = [7000, 7000]; // Adaptive timing. [NS_green_time, EW_green_time]
    let signalState = 'GREEN'; // GREEN, YELLOW, RED
    let yellowDuration = 2000; // 2 seconds yellow light transition
    
    // Telemetry indicators
    const lightNS = document.getElementById('light-ns');
    const lightText = document.getElementById('light-text');
    const telemetryCount = document.getElementById('telemetry-count');
    const telemetryStrategy = document.getElementById('telemetry-strategy');
    const densitySlider = document.getElementById('density-slider');
    const densityVal = document.getElementById('density-val');
    const btnToggleSim = document.getElementById('btn-toggle-sim');
    const btnSpawnEmergency = document.getElementById('btn-spawn-emergency');
    
    // Spawning timer trackers
    let lastSpawnTime = 0;
    let lastTickTime = 0;
    
    // Directions data structure
    const DIRECTIONS = {
        NORTH: { name: 'NORTH', spawnX: 0, spawnY: 0, dx: 0, dy: 1, angle: 90 },
        SOUTH: { name: 'SOUTH', spawnX: 0, spawnY: 0, dx: 0, dy: -1, angle: 270 },
        EAST: { name: 'EAST', spawnX: 0, spawnY: 0, dx: -1, dy: 0, angle: 180 },
        WEST: { name: 'WEST', spawnX: 0, spawnY: 0, dx: 1, dy: 0, angle: 0 }
    };

    function initTrafficSimulation() {
        canvas = document.getElementById('trafficeye-canvas');
        if (!canvas) return;
        
        ctx = canvas.getContext('2d');
        
        // Handle canvas sizing
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Reset variables
        vehicles = [];
        vehicleCount = 0;
        activePhase = 0;
        signalState = 'GREEN';
        lightTimer = Date.now();
        lastSpawnTime = Date.now();
        lastTickTime = Date.now();
        simRunning = true;
        
        // Setup initial spawn points based on canvas width
        updateSpawnPoints();

        // Control Panel Listeners
        if (densitySlider) {
            densitySlider.addEventListener('input', handleDensityChange);
            handleDensityChange(); // Initialize density
        }

        if (btnToggleSim) {
            btnToggleSim.addEventListener('click', toggleSimState);
            btnToggleSim.textContent = "Pause Sim";
            btnToggleSim.classList.remove('active');
        }

        if (btnSpawnEmergency) {
            btnSpawnEmergency.addEventListener('click', triggerEmergencyOverride);
        }

        // Start animation frame loop
        if (animationId) cancelAnimationFrame(animationId);
        animationId = requestAnimationFrame(simulationLoop);
    }

    function stopTrafficSimulation() {
        if (animationId) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
        window.removeEventListener('resize', resizeCanvas);
        if (densitySlider) densitySlider.removeEventListener('input', handleDensityChange);
        if (btnToggleSim) btnToggleSim.removeEventListener('click', toggleSimState);
        if (btnSpawnEmergency) btnSpawnEmergency.removeEventListener('click', triggerEmergencyOverride);
    }

    function resizeCanvas() {
        if (!canvas) return;
        const rect = canvas.parentNode.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
        updateSpawnPoints();
    }

    function updateSpawnPoints() {
        if (!canvas) return;
        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        
        DIRECTIONS.NORTH.spawnX = cx - LANE_WIDTH / 2;
        DIRECTIONS.NORTH.spawnY = -20;
        
        DIRECTIONS.SOUTH.spawnX = cx + LANE_WIDTH / 2;
        DIRECTIONS.SOUTH.spawnY = canvas.height + 20;
        
        DIRECTIONS.EAST.spawnX = canvas.width + 20;
        DIRECTIONS.EAST.spawnY = cy - LANE_WIDTH / 2;
        
        DIRECTIONS.WEST.spawnX = -20;
        DIRECTIONS.WEST.spawnY = cy + LANE_WIDTH / 2;
    }

    function handleDensityChange() {
        trafficDensityLevel = parseInt(densitySlider.value);
        if (trafficDensityLevel === 1) {
            densityVal.textContent = "Low";
            spawnRate = 3500;
        } else if (trafficDensityLevel === 2) {
            densityVal.textContent = "Medium";
            spawnRate = 2000;
        } else {
            densityVal.textContent = "High";
            spawnRate = 900;
        }
    }

    function toggleSimState() {
        simRunning = !simRunning;
        if (simRunning) {
            btnToggleSim.textContent = "Pause Sim";
            btnToggleSim.classList.remove('active');
            lastTickTime = Date.now();
            animationId = requestAnimationFrame(simulationLoop);
        } else {
            btnToggleSim.textContent = "Resume Sim";
            btnToggleSim.classList.add('active');
            if (animationId) {
                cancelAnimationFrame(animationId);
                animationId = null;
            }
        }
    }

    // Spawns a vehicle
    function spawnVehicle(isEmergency = false) {
        const dirs = [DIRECTIONS.NORTH, DIRECTIONS.SOUTH, DIRECTIONS.EAST, DIRECTIONS.WEST];
        // If emergency, pick random direction or direction that has red light to show override
        let chosenDir = dirs[Math.floor(Math.random() * dirs.length)];
        
        if (isEmergency) {
            // Pick N or S if EW is currently Green, otherwise pick E or W
            if (activePhase === 1) { // EW is green
                chosenDir = Math.random() > 0.5 ? DIRECTIONS.NORTH : DIRECTIONS.SOUTH;
            } else {
                chosenDir = Math.random() > 0.5 ? DIRECTIONS.EAST : DIRECTIONS.WEST;
            }
        }

        const size = isEmergency ? 26 : 20; // Size of vehicle
        const speed = isEmergency ? 3.5 : (1.8 + Math.random() * 0.6);
        const color = isEmergency ? '#ef4444' : getRandomVehicleColor();
        
        vehicles.push({
            id: Date.now() + Math.random(),
            x: chosenDir.spawnX,
            y: chosenDir.spawnY,
            direction: chosenDir,
            speed: speed,
            targetSpeed: speed,
            color: color,
            isEmergency: isEmergency,
            size: size,
            length: size * 1.5,
            width: size,
            stopped: false,
            crossedIntersection: false,
            flashTimer: 0 // Flash red/blue lights for emergency vehicles
        });
    }

    function getRandomVehicleColor() {
        const colors = ['#60a5fa', '#34d399', '#facc15', '#a78bfa', '#f472b6', '#fb923c', '#e2e8f0'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    // Emergency vehicle trigger override
    function triggerEmergencyOverride() {
        spawnVehicle(true);
        // Force Adaptive Signal Strategy indicator
        if (telemetryStrategy) {
            telemetryStrategy.textContent = "EMERGENCY PRIORITY";
            telemetryStrategy.style.color = '#ef4444';
            setTimeout(() => {
                if (telemetryStrategy) {
                    telemetryStrategy.textContent = "ADAPTIVE CONTROL";
                    telemetryStrategy.style.color = 'var(--primary-light)';
                }
            }, 6000);
        }
    }

    // Run AI analysis of queue length to adapt timings dynamically
    function runAdaptiveLightOptimization() {
        let nsQueue = 0;
        let ewQueue = 0;

        vehicles.forEach(v => {
            if (!v.crossedIntersection) {
                if (v.direction.name === 'NORTH' || v.direction.name === 'SOUTH') {
                    nsQueue++;
                } else {
                    ewQueue++;
                }
            }
        });

        // Smart adaptive timing formula: allocate light duration based on waiting queue lengths
        const baseGreen = 5000;
        const weightFactor = 1200; // adds 1.2s per vehicle waiting
        
        lightDurations[0] = baseGreen + (nsQueue * weightFactor);
        lightDurations[1] = baseGreen + (ewQueue * weightFactor);
        
        // Cap max green phase to 12s
        lightDurations[0] = Math.min(lightDurations[0], 12000);
        lightDurations[1] = Math.min(lightDurations[1], 12000);
    }

    function updateTrafficLights(now) {
        // Quick Emergency Override detection:
        // If an emergency vehicle is approaching a red light, override phase immediately
        let activeEmergency = vehicles.find(v => v.isEmergency && !v.crossedIntersection);
        
        if (activeEmergency) {
            const emergencyDir = activeEmergency.direction.name;
            const needsNSGreen = (emergencyDir === 'NORTH' || emergencyDir === 'SOUTH');
            
            if (needsNSGreen && activePhase === 1) { // currently EW is green
                // Force transition to NS Green instantly
                activePhase = 0;
                signalState = 'GREEN';
                lightTimer = now;
            } else if (!needsNSGreen && activePhase === 0) { // currently NS is green
                activePhase = 1;
                signalState = 'GREEN';
                lightTimer = now;
            }
            return;
        }

        const elapsed = now - lightTimer;
        const currentGreenDuration = lightDurations[activePhase];

        if (signalState === 'GREEN' && elapsed >= currentGreenDuration) {
            signalState = 'YELLOW';
            lightTimer = now;
        } else if (signalState === 'YELLOW' && elapsed >= yellowDuration) {
            // Swap phase (NS -> EW or EW -> NS)
            activePhase = 1 - activePhase;
            signalState = 'GREEN';
            lightTimer = now;
            
            // Run Adaptive optimization for the new phase
            runAdaptiveLightOptimization();
        }
    }

    function updateVehiclePositions(deltaTime) {
        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        
        // Stop lines coordinates
        const STOP_LINE_N = cy - LANE_WIDTH;
        const STOP_LINE_S = cy + LANE_WIDTH;
        const STOP_LINE_E = cx + LANE_WIDTH;
        const STOP_LINE_W = cx - LANE_WIDTH;

        vehicles.forEach((vehicle, index) => {
            let stopPos;
            let currentPos;
            
            if (vehicle.direction.name === 'NORTH') {
                stopPos = STOP_LINE_N;
                currentPos = vehicle.y + vehicle.length / 2;
            } else if (vehicle.direction.name === 'SOUTH') {
                stopPos = STOP_LINE_S;
                currentPos = vehicle.y - vehicle.length / 2;
            } else if (vehicle.direction.name === 'EAST') {
                stopPos = STOP_LINE_E;
                currentPos = vehicle.x - vehicle.length / 2;
            } else {
                stopPos = STOP_LINE_W;
                currentPos = vehicle.x + vehicle.length / 2;
            }

            // Check if vehicle has already crossed intersection
            if (!vehicle.crossedIntersection) {
                if (vehicle.direction.name === 'NORTH' && vehicle.y > cy) vehicle.crossedIntersection = true;
                if (vehicle.direction.name === 'SOUTH' && vehicle.y < cy) vehicle.crossedIntersection = true;
                if (vehicle.direction.name === 'EAST' && vehicle.x < cx) vehicle.crossedIntersection = true;
                if (vehicle.direction.name === 'WEST' && vehicle.x > cx) vehicle.crossedIntersection = true;
                
                if (vehicle.crossedIntersection) {
                    vehicleCount++;
                    if (telemetryCount) telemetryCount.textContent = vehicleCount;
                }
            }

            // Determine if the light is red for this direction
            let lightIsRed = false;
            if (vehicle.direction.name === 'NORTH' || vehicle.direction.name === 'SOUTH') {
                lightIsRed = (activePhase === 1 || signalState === 'YELLOW'); // NS Red when EW Green/Yellow
            } else {
                lightIsRed = (activePhase === 0 || signalState === 'YELLOW'); // EW Red when NS Green/Yellow
            }

            // Emergency vehicles bypass red lights
            if (vehicle.isEmergency) {
                lightIsRed = false;
            }

            // Queue checks: check if there is a vehicle directly in front
            let distanceToNext = 9999;
            vehicles.forEach(other => {
                if (other.id !== vehicle.id && other.direction.name === vehicle.direction.name) {
                    let d;
                    if (vehicle.direction.name === 'NORTH') d = other.y - vehicle.y;
                    else if (vehicle.direction.name === 'SOUTH') d = vehicle.y - other.y;
                    else if (vehicle.direction.name === 'EAST') d = vehicle.x - other.x;
                    else d = other.x - vehicle.x;
                    
                    if (d > 0 && d < distanceToNext) {
                        distanceToNext = d;
                    }
                }
            });

            // Adjust target speed based on lights and queueing
            let safeDistance = vehicle.length + 15;
            let stopOffset = 10;
            
            if (lightIsRed && !vehicle.crossedIntersection) {
                // Check distance to stop line
                let distToStop;
                if (vehicle.direction.name === 'NORTH') distToStop = stopPos - currentPos;
                else if (vehicle.direction.name === 'SOUTH') distToStop = currentPos - stopPos;
                else if (vehicle.direction.name === 'EAST') distToStop = currentPos - stopPos;
                else distToStop = stopPos - currentPos;

                if (distToStop > 0 && distToStop < 150) {
                    // Decelerate as we approach stop line
                    vehicle.targetSpeed = vehicle.speed * (distToStop / 150);
                    if (distToStop < stopOffset) {
                        vehicle.targetSpeed = 0;
                        vehicle.stopped = true;
                    }
                }
            } else {
                vehicle.targetSpeed = vehicle.isEmergency ? 3.5 : 2.0;
                vehicle.stopped = false;
            }

            // Queue bumper collision stop override
            if (distanceToNext < safeDistance) {
                vehicle.targetSpeed = 0;
                vehicle.stopped = true;
            }

            // Smooth acceleration / deceleration physics
            let speedDiff = vehicle.targetSpeed - vehicle.speed;
            vehicle.speed += speedDiff * 0.1;

            // Move vehicle
            vehicle.x += vehicle.direction.dx * vehicle.speed;
            vehicle.y += vehicle.direction.dy * vehicle.speed;
            
            // Flashing Emergency Lights animation
            if (vehicle.isEmergency) {
                vehicle.flashTimer += deltaTime;
            }
        });

        // Cleanup off-screen vehicles
        vehicles = vehicles.filter(v => {
            if (v.direction.name === 'NORTH' && v.y > canvas.height + 50) return false;
            if (v.direction.name === 'SOUTH' && v.y < -50) return false;
            if (v.direction.name === 'EAST' && v.x < -50) return false;
            if (v.direction.name === 'WEST' && v.x > canvas.width + 50) return false;
            return true;
        });
    }

    function renderSimulation() {
        if (!ctx || !canvas) return;
        
        const w = canvas.width;
        const h = canvas.height;
        const cx = w / 2;
        const cy = h / 2;

        // Clear Canvas
        ctx.fillStyle = '#0f172a'; // Deep Navy Slate road base
        ctx.fillRect(0, 0, w, h);

        // Draw Roads (Grid cross structure)
        ctx.fillStyle = '#1e293b'; // Road asphalt
        // North-South Road
        ctx.fillRect(cx - LANE_WIDTH, 0, LANE_WIDTH * 2, h);
        // East-West Road
        ctx.fillRect(0, cy - LANE_WIDTH, w, LANE_WIDTH * 2);

        // Draw Lanes division lines (Dashed lines)
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 2;
        ctx.setLineDash([15, 15]);
        
        // NS Lanes center divider
        ctx.beginPath();
        ctx.moveTo(cx, 0);
        ctx.lineTo(cx, cy - LANE_WIDTH);
        ctx.moveTo(cx, cy + LANE_WIDTH);
        ctx.lineTo(cx, h);
        ctx.stroke();

        // EW Lanes center divider
        ctx.beginPath();
        ctx.moveTo(0, cy);
        ctx.lineTo(cx - LANE_WIDTH, cy);
        ctx.moveTo(cx + LANE_WIDTH, cy);
        ctx.lineTo(w, cy);
        ctx.stroke();

        // Draw Stop Lines
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 4;
        ctx.setLineDash([]); // Solid lines
        
        ctx.beginPath();
        // North stop line (spawn going south, so stop line is on right lane)
        ctx.moveTo(cx - LANE_WIDTH, cy - LANE_WIDTH);
        ctx.lineTo(cx, cy - LANE_WIDTH);
        // South stop line
        ctx.moveTo(cx, cy + LANE_WIDTH);
        ctx.lineTo(cx + LANE_WIDTH, cy + LANE_WIDTH);
        // East stop line
        ctx.moveTo(cx + LANE_WIDTH, cy - LANE_WIDTH);
        ctx.lineTo(cx + LANE_WIDTH, cy);
        // West stop line
        ctx.moveTo(cx - LANE_WIDTH, cy);
        ctx.lineTo(cx - LANE_WIDTH, cy + LANE_WIDTH);
        ctx.stroke();

        // Render Crosswalks
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 3;
        ctx.setLineDash([5, 5]);
        ctx.strokeRect(cx - LANE_WIDTH, cy - LANE_WIDTH, LANE_WIDTH * 2, LANE_WIDTH * 2);
        ctx.setLineDash([]); // Reset

        // Draw Vehicles
        vehicles.forEach(vehicle => {
            ctx.save();
            ctx.translate(vehicle.x, vehicle.y);
            ctx.rotate(vehicle.direction.angle * Math.PI / 180);
            
            // Vehicle body
            ctx.fillStyle = vehicle.color;
            ctx.beginPath();
            ctx.roundRect(-vehicle.length / 2, -vehicle.width / 4, vehicle.length, vehicle.width / 2, 4);
            ctx.fill();

            // Vehicle windshield
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(vehicle.length / 6, -vehicle.width / 5, vehicle.length / 8, vehicle.width * 2 / 5);

            // Emergency vehicle siren animation (alternating red and blue circles)
            if (vehicle.isEmergency) {
                const flash = Math.floor(vehicle.flashTimer / 100) % 2;
                ctx.fillStyle = flash === 0 ? '#3b82f6' : '#ef4444';
                ctx.beginPath();
                ctx.arc(0, 0, 5, 0, 2 * Math.PI);
                ctx.fill();
                
                // siren glowing overlay
                ctx.fillStyle = flash === 0 ? 'rgba(59, 130, 246, 0.4)' : 'rgba(239, 68, 68, 0.4)';
                ctx.beginPath();
                ctx.arc(0, 0, 12, 0, 2 * Math.PI);
                ctx.fill();
            }
            ctx.restore();
        });

        // Draw Traffic Signal Lights UI overlay
        drawSignalHUD(cx, cy);

        // Update telemetry dashboard UI
        updateTelemetryUI();
    }

    function drawSignalHUD(cx, cy) {
        // Red, Yellow, Green bulbs
        const radius = 6;
        const boxW = 16;
        const boxH = 40;
        const offset = 80;

        // North Traffic Light Box
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(cx - LANE_WIDTH - 25, cy - LANE_WIDTH - offset, boxW, boxH);
        drawBulbs(cx - LANE_WIDTH - 17, cy - LANE_WIDTH - offset + 20, activePhase === 0);

        // South Traffic Light Box
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(cx + LANE_WIDTH + 10, cy + LANE_WIDTH + offset - boxH, boxW, boxH);
        drawBulbs(cx + LANE_WIDTH + 18, cy + LANE_WIDTH + offset - boxH + 20, activePhase === 0);

        // East Traffic Light Box
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(cx + LANE_WIDTH + offset - boxH, cy - LANE_WIDTH - 25, boxH, boxW);
        drawBulbsHorizontal(cx + LANE_WIDTH + offset - boxH + 20, cy - LANE_WIDTH - 17, activePhase === 1);

        // West Traffic Light Box
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(cx - LANE_WIDTH - offset, cy + LANE_WIDTH + 10, boxH, boxW);
        drawBulbsHorizontal(cx - LANE_WIDTH - offset + 20, cy + LANE_WIDTH + 18, activePhase === 1);
    }

    function drawBulbs(x, y, isGreenPhase) {
        // Draw Red Light
        ctx.fillStyle = (!isGreenPhase && signalState === 'GREEN') || signalState === 'YELLOW' ? '#ef4444' : '#450a0a';
        ctx.beginPath(); ctx.arc(x, y - 10, 4, 0, 2 * Math.PI); ctx.fill();

        // Draw Yellow Light
        ctx.fillStyle = signalState === 'YELLOW' ? '#eab308' : '#422006';
        ctx.beginPath(); ctx.arc(x, y, 4, 0, 2 * Math.PI); ctx.fill();

        // Draw Green Light
        ctx.fillStyle = isGreenPhase && signalState === 'GREEN' ? '#22c55e' : '#052e16';
        ctx.beginPath(); ctx.arc(x, y + 10, 4, 0, 2 * Math.PI); ctx.fill();
    }

    function drawBulbsHorizontal(x, y, isGreenPhase) {
        // Draw Red Light
        ctx.fillStyle = (!isGreenPhase && signalState === 'GREEN') || signalState === 'YELLOW' ? '#ef4444' : '#450a0a';
        ctx.beginPath(); ctx.arc(x - 10, y, 4, 0, 2 * Math.PI); ctx.fill();

        // Draw Yellow Light
        ctx.fillStyle = signalState === 'YELLOW' ? '#eab308' : '#422006';
        ctx.beginPath(); ctx.arc(x, y, 4, 0, 2 * Math.PI); ctx.fill();

        // Draw Green Light
        ctx.fillStyle = isGreenPhase && signalState === 'GREEN' ? '#22c55e' : '#052e16';
        ctx.beginPath(); ctx.arc(x + 10, y, 4, 0, 2 * Math.PI); ctx.fill();
    }

    function updateTelemetryUI() {
        if (!lightNS || !lightText) return;
        
        if (activePhase === 0) { // NS is Green
            if (signalState === 'GREEN') {
                lightNS.className = 'light-dot green';
                lightText.textContent = "N-S GREEN";
                lightText.style.color = '#22c55e';
            } else {
                lightNS.className = 'light-dot yellow';
                lightText.textContent = "N-S YELLOW";
                lightText.style.color = '#eab308';
            }
        } else { // EW is Green
            if (signalState === 'GREEN') {
                lightNS.className = 'light-dot red'; // NS is red
                lightText.textContent = "E-W GREEN";
                lightText.style.color = '#60a5fa'; // Blue-green contrast
            } else {
                lightNS.className = 'light-dot yellow';
                lightText.textContent = "E-W YELLOW";
                lightText.style.color = '#eab308';
            }
        }
    }

    function simulationLoop() {
        if (!simRunning) return;
        
        const now = Date.now();
        const deltaTime = now - lastTickTime;
        lastTickTime = now;

        // 1. Spawning rates logic
        if (now - lastSpawnTime > spawnRate) {
            spawnVehicle();
            lastSpawnTime = now;
        }

        // 2. State modifiers
        updateTrafficLights(now);
        updateVehiclePositions(deltaTime);

        // 3. Render Canvas
        renderSimulation();

        // Keep loop going
        animationId = requestAnimationFrame(simulationLoop);
    }
});
