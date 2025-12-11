

class CalculadoraDonaciones {
    constructor() {
        this.monto = 1000;
        this.slider = document.getElementById('donacionSlider');
        this.input = document.getElementById('donacionInput');
        this.display = document.getElementById('montoDisplay');
        this.impactoContainer = document.getElementById('impactoContainer');
        this.btnDonar = document.getElementById('btnDonar');
        
        this.inicializar();
    }
    
    inicializar() {
        
        this.slider.addEventListener('input', (e) => this.actualizarMonto(e.target.value));
        this.input.addEventListener('input', (e) => this.actualizarMonto(e.target.value));
        this.btnDonar.addEventListener('click', () => this.procesarDonacion());
        
     
        document.querySelectorAll('.calculadora-btn-rapido').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.calculadora-btn-rapido').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.actualizarMonto(e.target.dataset.monto);
            });
        });
        
       
        this.actualizarMonto(this.monto);
    }
    
    actualizarMonto(valor) {
        this.monto = Math.max(100, Math.min(10000, parseInt(valor) || 100));
        
        this.slider.value = this.monto;
        this.input.value = this.monto;
        this.display.textContent = `$${this.monto.toLocaleString('es-AR')}`;
        
        
        this.mostrarImpacto();
    }
    
    mostrarImpacto() {
        const impactos = this.calcularImpacto(this.monto);
        
        this.impactoContainer.innerHTML = impactos.map(item => `
            <div class="calculadora-impacto-item">
                <div class="calculadora-impacto-icon">${item.icon}</div>
                <div class="calculadora-impacto-texto">${item.texto}</div>
            </div>
        `).join('');
    }
    
    calcularImpacto(monto) {
        const impactos = [];
        
        if (monto >= 500) {
            const castraciones = Math.floor(monto / 500);
            impactos.push({
                icon: '✂️',
                texto: `${castraciones} castración${castraciones > 1 ? 'es' : ''} (evita camadas no deseadas)`
            });
        }
        
        if (monto >= 300) {
            const vacunas = Math.floor(monto / 300);
            impactos.push({
                icon: '💉',
                texto: `${vacunas} vacunación${vacunas > 1 ? 'es' : ''} completa${vacunas > 1 ? 's' : ''}`
            });
        }
        
        if (monto >= 200) {
            const dias = Math.floor(monto / 200);
            impactos.push({
                icon: '🍖',
                texto: `Alimentación por ${dias} día${dias > 1 ? 's' : ''} para un perrito`
            });
        }
        
        if (monto >= 1000) {
            const controles = Math.floor(monto / 1000);
            impactos.push({
                icon: '🏥',
                texto: `${controles} control${controles > 1 ? 'es' : ''} veterinario${controles > 1 ? 's' : ''} completo${controles > 1 ? 's' : ''}`
            });
        }
        
        if (monto >= 150) {
            const desparasitaciones = Math.floor(monto / 150);
            impactos.push({
                icon: '💊',
                texto: `${desparasitaciones} desparasitación${desparasitaciones > 1 ? 'es' : ''}`
            });
        }
        
        if (monto >= 2000) {
            impactos.push({
                icon: '🏠',
                texto: `Contribuís al fondo del nuevo refugio`
            });
        }
        
        if (impactos.length === 0) {
            impactos.push({
                icon: '❤️',
                texto: 'Cada peso cuenta y nos ayuda a salvar vidas'
            });
        }
        
        return impactos;
    }
    
    procesarDonacion() {
        alertaExito(
            '¡Gracias por tu Generosidad!',
            `Tu donación de $${this.monto.toLocaleString('es-AR')} ayudará a cambiar vidas. Te redirigiremos al sistema de pago.`
        );
    }
}


document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('donacionSlider')) {
        new CalculadoraDonaciones();
    }
});