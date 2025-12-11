

function mostrarAlerta(tipo, titulo, mensaje) {
   
    
    const iconos = {
        success: '✅',
        error: '❌',
        info: 'ℹ️',
        warning: '⚠️'
    };
    
    
    const overlay = document.createElement('div');
    overlay.className = 'alerta-overlay';
    
    
    const box = document.createElement('div');
    box.className = `alerta-box alerta-${tipo}`;
    
    box.innerHTML = `
        <div class="alerta-icon">${iconos[tipo]}</div>
        <h3 class="alerta-titulo">${titulo}</h3>
        <p class="alerta-texto">${mensaje}</p>
        <button class="alerta-btn">Entendido</button>
    `;
    
    overlay.appendChild(box);
    document.body.appendChild(overlay);
  
    setTimeout(() => overlay.classList.add('active'), 10);
    
    
    const btn = box.querySelector('.alerta-btn');
    btn.addEventListener('click', () => cerrarAlerta(overlay));
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) cerrarAlerta(overlay);
    });
}

function cerrarAlerta(overlay) {
    overlay.classList.remove('active');
    setTimeout(() => overlay.remove(), 300);
}


function alertaExito(titulo, mensaje) {
    mostrarAlerta('success', titulo, mensaje);
}

function alertaError(titulo, mensaje) {
    mostrarAlerta('error', titulo, mensaje);
}

function alertaInfo(titulo, mensaje) {
    mostrarAlerta('info', titulo, mensaje);
}

function alertaAdvertencia(titulo, mensaje) {
    mostrarAlerta('warning', titulo, mensaje);
}