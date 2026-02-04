document.addEventListener('DOMContentLoaded', () => {
    console.log("%c[!] SYSTEM DISCOVERED: MATRIX{hasta_la_vista_baby}", "color: #00f3ff; font-weight: bold; font-size: 14px;");

    // --- Preloader ---
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }, 2500); // Reverted to 2.5s - "Older is better"

    // --- Custom Cursor ---
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Smooth follow
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: 'forwards' });
    });

    // --- Mobile Menu ---
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenuBtn.querySelector('i').classList.toggle('fa-times');
        mobileMenuBtn.querySelector('i').classList.toggle('fa-bars');
    });

    // --- Scroll Progress & Reveal ---
    const scrollProgress = document.querySelector('.scroll-progress-bar');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Progress Bar
        const totalHeight = document.body.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        scrollProgress.style.width = `${progress}%`;

        // Section Reveal
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            if (sectionTop < windowHeight * 0.85) {
                section.classList.add('visible');
            }
        });
    });

    //Trigger reveal on load for hero
    document.querySelector('#home').classList.add('visible');


    // --- Terminal Logic ---
    const terminalInput = document.getElementById('terminal-input');
    const terminalOutput = document.getElementById('terminal-output');
    const terminalBody = document.querySelector('.terminal-body');

    const commands = {
        help: `[+] Available system commands: <br>
               <span class="cmd">whoami</span>    - Display current user info <br>
               <span class="cmd">about</span>     - About Abhinav M S <br>
               <span class="cmd">projects</span>  - List operations <br>
               <span class="cmd">contact</span>   - Contact information <br>
               <span class="cmd">submit</span>    - Submit a CTF Flag (Usage: submit &lt;flag&gt;) <br>
               <span class="cmd">clear</span>     - Clear terminal screen`,
        whoami: "SESSION_USER: ABHINAV M S | ROLE: Offensive Security Specialist | ARCH: Am64",
        about: "IDENTITY: Abhinav M S. <br> MISSION: Uncovering vulnerabilities and hardening critical infrastructure. <br> ARSENAL: Web Pentesting, Network Exploitation, Malware Analysis.",
        projects: "OPERATION_LIST: <br> [!] ERR: Operations encrypted. View 'Operations' section for decryption.",
        contact: "CHANNEL_SECURE: <br> Email: abhinavms1386@gmail.com <br> GitHub: abhinavms404",
        clear: "clear"
    };

    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const rawInput = terminalInput.value.trim();
            const inputParts = rawInput.split(' ');
            const command = inputParts[0].toLowerCase();
            const arg = inputParts.length > 1 ? inputParts[1] : null;

            let response = "";

            if (command === 'submit') {
                if (arg) {
                    response = `Checking flag <span class="highlight">${arg}</span>... <br> <span style="color:red;">[!] Incorrect Flag. Try harder!</span>`;
                    if (arg === "MATRIX{hasta_la_vista_baby}") {
                        response = `Checking flag <span class="highlight">${arg}</span>... <br><br>
                                   <span style="color:#27c93f;">[+] SYSTEM OVERRIDE SUCCESSFUL.</span><br><br>
                                   <span style="color:#27c93f;">[+] Flag Captured. You have excellent enumeration skills.</span><br><br>
                                   <span style="color:#27c93f;">[+] Screenshot this and send it to me for a virtual high-five.</span>`;
                    }
                } else {
                    response = `Usage: submit &lt;flag&gt;`;
                }
            } else if (command !== 'clear') {
                if (commands[command]) {
                    response = commands[command];
                } else if (command === "") {
                    response = "";
                } else {
                    response = `Command not found: ${command}. Type <span class='cmd'>help</span>.`;
                }
            }

            if (command === 'clear') {
                // Proper Clear Logic: Remove all children except the last input-line
                const children = Array.from(terminalBody.children);
                children.forEach(child => {
                    if (!child.classList.contains('input-line')) {
                        terminalBody.removeChild(child);
                    }
                });
                // Add welcome message back
                const welcome = document.createElement('div');
                welcome.className = 'welcome-msg';
                welcome.innerHTML = `<p>Welcome to Abhinav's Terminal v1.0.</p><p>Type '<span class="cmd">help</span>' to see available commands.</p>`;
                terminalBody.insertBefore(welcome, terminalBody.firstChild);
            } else {
                // Append history
                const historyLine = document.createElement('div');
                historyLine.innerHTML = `<span class="prompt"><span class="prompt-user">Matrix</span>@<span class="prompt-host">abhinav-tp</span>:~$</span> ${terminalInput.value}`;

                const outputDiv = document.createElement('div');
                outputDiv.innerHTML = response;
                outputDiv.style.marginBottom = "10px";
                outputDiv.style.marginTop = "5px";

                const inputContainer = document.querySelector('.input-line');

                terminalBody.insertBefore(historyLine, inputContainer);
                if (response) terminalBody.insertBefore(outputDiv, inputContainer);
            }

            terminalInput.value = '';
            terminalBody.scrollTop = terminalBody.scrollHeight;
        }
    });

    // Make sure input is always focused when clicking terminal
    document.querySelector('.terminal-window').addEventListener('click', () => {
        terminalInput.focus();
    });

    // --- Hacker Text Scramble Effect ---
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";

    document.querySelectorAll(".glitch, .hover-link").forEach(element => {
        // Initialize hover count
        element.dataset.hoverCount = "0";
        const originalHTML = element.innerHTML;
        const originalText = element.innerText;

        element.addEventListener("mouseover", event => {
            let count = parseInt(element.dataset.hoverCount);
            if (count >= 2) return; // Limit to 2 hovers

            let iteration = 0;
            clearInterval(element.interval);

            element.interval = setInterval(() => {
                element.innerText = originalText
                    .split("")
                    .map((letter, index) => {
                        if (index < iteration) {
                            return originalText[index];
                        }
                        return letters[Math.floor(Math.random() * 46)];
                    })
                    .join("");

                if (iteration >= originalText.length) {
                    clearInterval(element.interval);
                    element.innerHTML = originalHTML; // Restore full HTML (dot color etc)
                    element.dataset.hoverCount = (count + 1).toString();
                }

                iteration += 1 / 2;
            }, 30);
        });
    });


    // --- Particle Background ---
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particlesArray;

    class Particle {
        constructor(x, y, directionX, directionY, size, color) {
            this.x = x;
            this.y = y;
            this.directionX = directionX;
            this.directionY = directionY;
            this.size = size;
            this.color = color;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = '#00f3ff';
            ctx.fill();
        }
        update() {
            if (this.x > canvas.width || this.x < 0) {
                this.directionX = -this.directionX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.directionY = -this.directionY;
            }
            this.x += this.directionX;
            this.y += this.directionY;
            this.draw();
        }
    }

    function initParticles() {
        particlesArray = [];
        let numberOfParticles = (canvas.height * canvas.width) / 9000;
        for (let i = 0; i < numberOfParticles; i++) {
            let size = (Math.random() * 2) + 1;
            let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
            let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
            let directionX = (Math.random() * 0.4) - 0.2;
            let directionY = (Math.random() * 0.4) - 0.2;
            let color = '#00f3ff';

            particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
        }
    }

    function connect() {
        let opacityValue = 1;
        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x)) +
                    ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
                if (distance < (canvas.width / 7) * (canvas.height / 7)) {
                    opacityValue = 1 - (distance / 20000);
                    ctx.strokeStyle = 'rgba(0, 243, 255,' + opacityValue + ')';
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animateParticles() {
        requestAnimationFrame(animateParticles);
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
        connect();
    }

    initParticles();
    animateParticles();

    window.addEventListener('resize', () => {
        canvas.width = innerWidth;
        canvas.height = innerHeight;
        initParticles();
    });

    // --- Skill Modal Logic ---
    const skillData = {
        "OWASP Top 10": "Comprehensive understanding of the <strong>Standard awareness document</strong> for developers and web application security. Proficiency in identifying and mitigating: <ul><li>Broken Access Control</li><li>Cryptographic Failures</li><li>Injection flaws</li><li>Insecure Design</li><li>Security Misconfigurations</li></ul>",
        "XSS (Cross-Site Scripting)": "Advanced exploitation of <strong>Stored, Reflected, and DOM-based XSS</strong> vulnerabilities. Focused on bypassing modern sanitization filters and WAFs to execute unauthorized scripts in the context of the user.",
        "SQL Injection": "Expertise in <strong>Manual and Tool-based SQLi</strong>. Proficient in Union-based, Error-based, Blind (Boolean/Time), and Out-of-band exploitation to retrieve sensitive data from databases.",
        "IDOR": "In-depth knowledge of <strong>Insecure Direct Object References</strong>. Skilled at manipulating identifiers to access unauthorized resources, bypassing authorization checks at the data layer.",
        "SSTI": "Exploitation of <strong>Server-Side Template Injection</strong> vulnerabilities in popular engines like Jinja2, Mako, and Twig to achieve Remote Code Execution (RCE).",
        "Auth Bypass": "Techniques for <strong>circumventing authentication mechanisms</strong>, including session hijacking, cookie manipulation, JWT exploitation, and logic flaws in login workflows.",
        "Port Scanning": "Mastery of <strong>Nmap and masscan</strong> for efficient network discovery. Understanding various scan types (TCP Stealth Soft-scan, Connect, UDP) to map attack surfaces stealthily.",
        "Enumeration": "Crucial phase of <strong>Service discovery</strong>. Proficiency in enumerating DNS, SMB, SNMP, and HTTP services to identify specific versions and potential entry points.",
        "Wireshark Analysis": "Deep-packet inspection using <strong>Wireshark and TShark</strong>. Ability to analyze traffic patterns, carve files from streams, and identify insecure protocols or credentials.",
        "MITM Attacks": "Expertise in <strong>Man-In-The-Middle</strong> scenarios using ARP spoofing, DNS poisoning, and SSL stripping (where applicable) to intercept and manipulate network traffic.",
        "Active Directory": "Understanding of <strong>Windows Domain environments</strong>. Knowledge of attack vectors like Kerberoasting, AS-REP Roasting, Pass-the-Hash, and BloodHound for lateral movement.",
        "Linux PrivEsc": "Advanced techniques for <strong>escalating privileges on Linux systems</strong> by exploiting misconfigured SUID bits, kernel vulnerabilities, cron jobs, and sudo rights.",
        "BurpSuite Pro": "Mastery of the industry-standard <strong>Web Proxy</strong>. Proficient in using Intruder, Repeater, Sequencer, and specialized extensions for comprehensive manual security testing.",
        "Nmap": "Expert level usage of the <strong>Network Mapper</strong>. Proficient in writing custom NSE (Nmap Scripting Engine) scripts to automate vulnerability detection during scans.",
        "Metasploit": "Advanced usage of the <strong>Metasploit Framework (MSF)</strong> for payload generation, exploit development, and post-exploitation automation.",
        "Ghidra": "Proficiency in <strong>Reverse Engineering</strong> binary files using the NSA's Ghidra tool. Skilled at decompilation analysis to identify logic flaws and buffer overflows.",
        "Python Scripting": "Development of <strong>custom security tools and exploits</strong> using Python. Proficiency with libraries like Scapy, Requests, and PwnTools for rapid prototype development.",
        "Bash Automation": "Mastery of the <strong>Linux command line</strong> for automating repetitive tasks, chaining tools together, and processing large datasets during enumeration."
    };

    const modal = document.getElementById('skill-modal');
    const modalTitle = document.getElementById('modal-skill-title');
    const modalDesc = document.getElementById('modal-skill-desc');
    const closeModal = document.querySelector('.close-modal');

    document.querySelectorAll('.skill-item').forEach(item => {
        item.addEventListener('click', () => {
            const skillName = item.innerText.trim();
            if (skillData[skillName]) {
                modalTitle.innerText = skillName;
                modalDesc.innerHTML = skillData[skillName];
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent scroll
            }
        });
    });

    const closeSkillModal = () => {
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto'; // Restore scroll
        }
    };

    if (closeModal) {
        closeModal.addEventListener('click', closeSkillModal);
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeSkillModal();
        }
    });

    // Close on Escape key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
            closeSkillModal();
        }
    });

    // --- Logo Easter Egg ---
    const logoM = document.getElementById('easter-egg-m');
    if (logoM) {
        logoM.addEventListener('dblclick', (e) => {
            console.log("%c[!] EASTER_EGG: MATRIX_PORTAL_ACTIVATED", "color: #ff3333; font-weight: bold;");
            logoM.classList.add('activated');

            // Brief delay to show the red color before jumping to matrix page
            setTimeout(() => {
                window.location.href = 'matrix.html';
            }, 1000);
        });
    }

    // --- Password Protected Hidden Room Logic ---
    const secretKeyTrigger = document.getElementById('secret-key-trigger');
    const passModal = document.getElementById('password-modal');
    const passInput = document.getElementById('pass-input');
    const authBtn = document.getElementById('auth-btn');
    const cancelBtn = document.getElementById('cancel-btn');
    const passError = document.getElementById('error-msg');

    if (secretKeyTrigger) {
        secretKeyTrigger.addEventListener('click', (e) => {
            e.preventDefault();
            console.log("%c[!] AUTH_REQUEST: HIDDEN_ROOM_ACCESS", "color: #00f3ff; font-weight: bold;");
            if (passModal) {
                passModal.classList.add('active');
                if (passInput) passInput.focus();
            }
        });
    }

    const closePassModal = () => {
        if (passModal) {
            passModal.classList.remove('active');
            if (passInput) passInput.value = '';
            if (passError) passError.style.display = 'none';
        }
    };

    if (cancelBtn) cancelBtn.addEventListener('click', closePassModal);

    const checkPassword = () => {
        if (passInput && passInput.value === 'MATRIX_THE_HIDDEN_KEY') {
            console.log("%c[+] ACCESS_GRANTED: REDIRECTING...", "color: #27c93f; font-weight: bold;");
            window.location.href = 'hidden.html';
        } else if (passInput) {
            console.log("%c[-] ACCESS_DENIED: INCORRECT_PASSWORD", "color: #ff3333; font-weight: bold;");
            if (passError) passError.style.display = 'block';
            passInput.value = '';
            passInput.classList.add('shake');
            setTimeout(() => passInput.classList.remove('shake'), 400);
        }
    };

    if (authBtn) authBtn.addEventListener('click', checkPassword);
    if (passInput) {
        passInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') checkPassword();
        });
    }

    // Add Shake Animation to document (if not already added by other logic)
    if (!document.getElementById('shake-style')) {
        const shakeStyle = document.createElement('style');
        shakeStyle.id = 'shake-style';
        shakeStyle.innerHTML = `
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-5px); }
                75% { transform: translateX(5px); }
            }
            .shake { animation: shake 0.4s ease-in-out; }
        `;
        document.head.appendChild(shakeStyle);
    }
});
