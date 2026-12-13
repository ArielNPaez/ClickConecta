 tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['"Inter"', 'sans-serif'],
                        display: ['"Plus Jakarta Sans"', 'sans-serif'],
                        mono: ['"JetBrains Mono"', 'monospace'],
                    },
                    colors: {
                        navy: {
                            950: '#070B14',
                            900: '#0B1120', // Fondo principal
                            850: '#0F172A', // Secciones alternas
                            800: '#131C31', // Tarjetas
                        },
                        electric: '#00D2FF', // Cyan Eléctrico
                        conecta: '#2563EB',  // Azul Conecta
                    },
                    boxShadow: {
                        'glow': '0 0 35px -5px rgba(0, 210, 255, 0.22)',
                        'glow-blue': '0 10px 30px -5px rgba(37, 99, 235, 0.35)',
                        'card-dark': '0 20px 40px -15px rgba(0, 0, 0, 0.5)',
                    }
                }
            }
        }


        const CONFIG_CLICKCONECTA = {
            // Tu número de WhatsApp con código de país (Argentina: 549 + 2901 + número sin 15)
            whatsappNumero: "5493815454742",
            mensajeInicial: "Hola Ariel! Vi tu web de ClickConecta y quiero consultar por el desarrollo de mi marca y página web.",
            // Ruta de tu foto en tu espacio de trabajo (subila a tu repo de GitHub como 'ariel-workspace.jpg')
            rutaFotoWorkspace: "./images/ariel-workspace.jpeg",
            // Tu correo y GitHub
            email: "contacto@clickconecta.net",
            githubUrl: "https://github.com/arielnpaez",
            dominio: "clickconecta.net"
        };

       document.addEventListener('DOMContentLoaded', () => {
            // 1. Configurar enlaces globales de WhatsApp, Email y GitHub desde CONFIG_CLICKCONECTA
            const waUrl = `https://wa.me/${CONFIG_CLICKCONECTA.whatsappNumero}?text=${encodeURIComponent(CONFIG_CLICKCONECTA.mensajeInicial)}`;
            document.querySelectorAll('[data-wa-link]').forEach(link => {
                link.setAttribute('href', waUrl);
                link.setAttribute('target', '_blank');
                link.setAttribute('rel', 'noopener noreferrer');
            });

            const emailLink = document.getElementById('contact-email-link');
            if (emailLink && CONFIG_CLICKCONECTA.email) {
                emailLink.href = `mailto:${CONFIG_CLICKCONECTA.email}`;
                emailLink.textContent = CONFIG_CLICKCONECTA.email;
            }

            const githubLink = document.getElementById('contact-github-link');
            if (githubLink && CONFIG_CLICKCONECTA.githubUrl) {
                githubLink.href = CONFIG_CLICKCONECTA.githubUrl;
            }

            // 2. Configurar ruta inicial de foto de Ariel en ambos contenedores
            const heroImg = document.getElementById('hero-ariel-img');
            const aboutImg = document.getElementById('about-ariel-img');
            if (CONFIG_CLICKCONECTA.rutaFotoWorkspace) {
                if (heroImg) heroImg.src = CONFIG_CLICKCONECTA.rutaFotoWorkspace;
                if (aboutImg) aboutImg.src = CONFIG_CLICKCONECTA.rutaFotoWorkspace;
            }

            // 3. Permitir previsualizar la foto real de Ariel en ambos espacios simultáneamente
            function aplicarFotoLocal(file) {
                if (!file) return;
                const reader = new FileReader();
                reader.onload = (ev) => {
                    const dataUrl = ev.target.result;
                    if (heroImg) {
                        heroImg.src = dataUrl;
                        heroImg.style.display = 'block';
                        const fb1 = document.getElementById('hero-workspace-fallback');
                        if (fb1) fb1.classList.add('hidden');
                    }
                    if (aboutImg) {
                        aboutImg.src = dataUrl;
                        aboutImg.style.display = 'block';
                        const fb2 = document.getElementById('about-workspace-fallback');
                        if (fb2) fb2.classList.add('hidden');
                    }
                };
                reader.readAsDataURL(file);
            }

            const upload1 = document.getElementById('upload-ariel-photo');
            const upload2 = document.getElementById('upload-ariel-photo-2');
            if (upload1) upload1.addEventListener('change', (e) => aplicarFotoLocal(e.target.files[0]));
            if (upload2) upload2.addEventListener('change', (e) => aplicarFotoLocal(e.target.files[0]));

            // 4. Formulario Generador de Mensaje Personalizado para WhatsApp
            const waForm = document.getElementById('whatsapp-builder-form');
            if (waForm) {
                waForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const nombre = document.getElementById('client-name').value.trim();
                    const tipo = document.getElementById('project-type').value;
                    const detalle = document.getElementById('project-detail').value.trim();

                    let texto = `Hola Ariel! Soy *${nombre}*. Vi tu web de ClickConecta y me interesa cotizar: *${tipo}*.`;
                    if (detalle) {
                        texto += `\n\nDetalles de mi proyecto: ${detalle}`;
                    }

                    const customWaUrl = `https://wa.me/${CONFIG_CLICKCONECTA.whatsappNumero}?text=${encodeURIComponent(texto)}`;
                    window.open(customWaUrl, '_blank', 'noopener,noreferrer');
                });
            }

            // 5. Menú Móvil Toggle
            const mobileBtn = document.getElementById('mobile-menu-btn');
            const mobileMenu = document.getElementById('mobile-menu');
            if (mobileBtn && mobileMenu) {
                mobileBtn.addEventListener('click', () => {
                    mobileMenu.classList.toggle('hidden');
                });
                mobileMenu.querySelectorAll('a').forEach(a => {
                    a.addEventListener('click', () => mobileMenu.classList.add('hidden'));
                });
            }

            // 6. Animación Reveal al hacer scroll
            const reveals = document.querySelectorAll('.reveal');
            const revealOnScroll = () => {
                const windowHeight = window.innerHeight;
                reveals.forEach(el => {
                    const elementTop = el.getBoundingClientRect().top;
                    if (elementTop < windowHeight - 60) {
                        el.classList.add('active');
                    }
                });
            };
            window.addEventListener('scroll', revealOnScroll);
            revealOnScroll();

            // 7. Canvas de partículas conectadas en Cyan Eléctrico (#00D2FF)
            iniciarCanvasNodos();
        });

        function iniciarCanvasNodos() {
            const canvas = document.getElementById('network-canvas');
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            let width, height, particles;

            function resize() {
                width = canvas.width = canvas.parentElement.offsetWidth;
                height = canvas.height = canvas.parentElement.offsetHeight;
                crearParticulas();
            }

            function crearParticulas() {
                const count = Math.min(Math.floor(width / 32), 40);
                particles = [];
                for (let i = 0; i < count; i++) {
                    particles.push({
                        x: Math.random() * width,
                        y: Math.random() * height,
                        vx: (Math.random() - 0.5) * 0.45,
                        vy: (Math.random() - 0.5) * 0.45,
                        r: Math.random() * 2 + 1.2
                    });
                }
            }

            function animate() {
                ctx.clearRect(0, 0, width, height);
                for (let i = 0; i < particles.length; i++) {
                    const p = particles[i];
                    p.x += p.vx;
                    p.y += p.vy;

                    if (p.x < 0 || p.x > width) p.vx *= -1;
                    if (p.y < 0 || p.y > height) p.vy *= -1;

                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                    ctx.fillStyle = 'rgba(0, 210, 255, 0.35)';
                    ctx.fill();

                    for (let j = i + 1; j < particles.length; j++) {
                        const p2 = particles[j];
                        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                        if (dist < 140) {
                            ctx.beginPath();
                            ctx.moveTo(p.x, p.y);
                            ctx.lineTo(p2.x, p2.y);
                            ctx.strokeStyle = `rgba(0, 210, 255, ${0.16 * (1 - dist / 140)})`;
                            ctx.lineWidth = 1;
                            ctx.stroke();
                        }
                    }
                }
                requestAnimationFrame(animate);
            }

            window.addEventListener('resize', resize);
            resize();
            animate();
        }