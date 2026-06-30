// Smooth scroll para links de navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Adicionar efeito de scroll na navbar
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }
});

// Animar números quando a seção fica visível
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInUp 0.8s ease forwards';
        }
    });
}, observerOptions);

// Observar cards
document.querySelectorAll('.skill-card, .project-card, .info-box').forEach(el => {
    observer.observe(el);
});

// Validação básica do formulário
const form = document.querySelector('.contato-form');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const inputs = form.querySelectorAll('input, textarea');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#ef4444';
            } else {
                input.style.borderColor = '#e2e8f0';
            }
        });
        
        if (isValid) {
            alert('Obrigado pela sua mensagem! Entraremos em contato em breve.');
            form.reset();
        } else {
            alert('Por favor, preencha todos os campos!');
        }
    });
}

// Adicionar efeito ao clicar nos botões
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.background = 'rgba(255, 255, 255, 0.7)';
        ripple.style.borderRadius = '50%';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s ease-out';
        ripple.style.pointerEvents = 'none';
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        const rect = this.getBoundingClientRect();
        ripple.style.width = ripple.style.height = Math.max(rect.width, rect.height) + 'px';
        ripple.style.left = (e.clientX - rect.left - ripple.offsetWidth / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - ripple.offsetHeight / 2) + 'px';
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Adicionar animação de digitação no título
const titles = ['Desenvolvedor Web', 'Criador de Interfaces', 'Especialista em Frontend'];
let currentTitleIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;

function typeAnimation() {
    const titleElement = document.querySelector('.hero-content h2');
    if (!titleElement) return;
    
    const currentTitle = titles[currentTitleIndex];
    
    if (!isDeleting && currentCharIndex < currentTitle.length) {
        currentCharIndex++;
        titleElement.textContent = currentTitle.substring(0, currentCharIndex);
        setTimeout(typeAnimation, 100);
    } else if (isDeleting && currentCharIndex > 0) {
        currentCharIndex--;
        titleElement.textContent = currentTitle.substring(0, currentCharIndex);
        setTimeout(typeAnimation, 50);
    } else if (!isDeleting && currentCharIndex === currentTitle.length) {
        isDeleting = true;
        setTimeout(typeAnimation, 2000);
    } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentTitleIndex = (currentTitleIndex + 1) % titles.length;
        setTimeout(typeAnimation, 500);
    }
}

// Iniciar animação após o carregamento
document.addEventListener('DOMContentLoaded', function() {
    // typeAnimation(); // Descomente para ativar a animação de digitação
});

// Adicionar estilos para a animação ripple
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Scroll revelação de elementos
const revealElements = document.querySelectorAll('.skill-card, .project-card');
const revealOnScroll = () => {
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

revealElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'all 0.6s ease';
});

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Chamar ao carregar
