// Datos de proyectos con reels y estadísticas
const projectsData = {
    proyecto1: {
        title: "Reels de Marketing",
        reels: [
            { 
                title: "Campaña Social Media", 
                views: 450000,
                likes: 35000,
                engagement: 7.8,
                emoji: "📱"
            },
            { 
                title: "Promoción de Producto", 
                views: 320000,
                likes: 28500,
                engagement: 8.9,
                emoji: "🎯"
            },
            { 
                title: "Tendencias Virales", 
                views: 580000,
                likes: 52000,
                engagement: 9.0,
                emoji: "⚡"
            }
        ]
    },
    proyecto2: {
        title: "Contenido Corporativo",
        reels: [
            { 
                title: "Presentación Empresa", 
                views: 125000,
                likes: 8900,
                engagement: 7.1,
                emoji: "🏢"
            },
            { 
                title: "Testimonios Clientes", 
                views: 98000,
                likes: 7200,
                engagement: 7.3,
                emoji: "💬"
            },
            { 
                title: "Detrás de Cámaras", 
                views: 145000,
                likes: 11500,
                engagement: 7.9,
                emoji: "🎬"
            }
        ]
    },
    proyecto3: {
        title: "Contenido Creativo",
        reels: [
            { 
                title: "Animaciones 3D", 
                views: 275000,
                likes: 32000,
                engagement: 11.6,
                emoji: "🎨"
            },
            { 
                title: "Transiciones Épicas", 
                views: 195000,
                likes: 18900,
                engagement: 9.7,
                emoji: "✨"
            },
            { 
                title: "Efectos Visuales", 
                views: 310000,
                likes: 28500,
                engagement: 9.2,
                emoji: "🌟"
            }
        ]
    }
};

// Función para formatear números grandes
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

// Función para crear el HTML de un reel
function createReelHTML(reel) {
    return `
        <div class="reel-item">
            <div class="reel-header">
                <h3 class="reel-title">${reel.title}</h3>
            </div>
            <div class="reel-video">${reel.emoji}</div>
            <div class="reel-stats">
                <div class="stat">
                    <span class="stat-value views-count">${formatNumber(reel.views)}</span>
                    <span class="stat-label">Vistas</span>
                </div>
                <div class="stat">
                    <span class="stat-value likes-count">${formatNumber(reel.likes)}</span>
                    <span class="stat-label">Likes</span>
                </div>
                <div class="stat">
                    <span class="stat-value engagement-value">${reel.engagement.toFixed(1)}</span>
                    <span class="stat-label">Engagement %</span>
                </div>
            </div>
            <div class="engagement-bar">
                <div class="engagement-fill" style="width: ${reel.engagement}%"></div>
            </div>
        </div>
    `;
}

// Abrir modal al hacer click en una tarjeta de proyecto
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', function() {
        const projectId = this.getAttribute('data-project');
        const projectData = projectsData[projectId];
        
        if (projectData) {
            document.getElementById('modalTitle').textContent = projectData.title;
            
            const reelsHTML = projectData.reels.map(reel => createReelHTML(reel)).join('');
            document.getElementById('reelsContainer').innerHTML = reelsHTML;
            
            document.getElementById('projectModal').classList.add('active');
        }
    });
});

// Cerrar modal
document.querySelector('.modal-close').addEventListener('click', function() {
    document.getElementById('projectModal').classList.remove('active');
});

// Cerrar modal al hacer click en el overlay
document.querySelector('.modal-overlay').addEventListener('click', function() {
    document.getElementById('projectModal').classList.remove('active');
});

// Actualizar vistas en tiempo real cada 3 segundos
setInterval(() => {
    document.querySelectorAll('.views-count').forEach(el => {
        const currentProject = document.getElementById('modalTitle').textContent;
        const projectId = Object.keys(projectsData).find(
            id => projectsData[id].title === currentProject
        );
        
        if (projectId) {
            const reelIndex = Array.from(el.closest('.reel-item').parentElement.children).indexOf(el.closest('.reel-item'));
            const reel = projectsData[projectId].reels[reelIndex];
            
            if (reel) {
                // Incrementar vistas aleatoriamente
                reel.views += Math.floor(Math.random() * 100) + 10;
                el.textContent = formatNumber(reel.views);
            }
        }
    });
}, 3000);

// Smooth scroll para los enlaces de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Manejo del formulario de contacto
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('¡Mensaje enviado! (En producción, aquí conectarías con un servicio de email)');
    this.reset();
});

// Animación al hacer scroll (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplicar animación a las tarjetas de proyectos y contenido "sobre mí"
document.querySelectorAll('.project-card, .about-content').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});