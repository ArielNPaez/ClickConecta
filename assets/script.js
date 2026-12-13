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

            // 2. Formulario Generador de Mensaje Personalizado para WhatsApp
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

            // 3. Menú Móvil Toggle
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

            // 4. Animación Reveal al hacer scroll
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

            // 5. Canvas de partículas conectadas en Cyan Eléctrico (#00D2FF)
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