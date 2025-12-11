
function inicializarBarrasProgreso() {
    const barras = document.querySelectorAll('.progreso-barra-relleno');
    
   
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const barra = entry.target;
                
                setTimeout(() => {
                    barra.classList.add('animada');
                }, 100);
              
                observer.unobserve(barra);
            }
        });
    }, {
        threshold: 0.5 
    });
    
    
    barras.forEach(barra => {
        observer.observe(barra);
    });
}


document.addEventListener('DOMContentLoaded', inicializarBarrasProgreso);