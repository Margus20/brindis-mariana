// ===== CUENTA REGRESIVA =====
function iniciarCountdown() {
    const fechaObjetivo = new Date('2026-12-30T19:00:00-04:00');

    const elDias = document.getElementById('cd-days');
    const elHoras = document.getElementById('cd-hours');
    const elMin = document.getElementById('cd-minutes');
    const elSeg = document.getElementById('cd-seconds');
    const contenedor = document.getElementById('countdown');
    const mensaje = document.getElementById('countdownMessage');

    function refrescar() {
        const ahora = new Date().getTime();
        const diferencia = fechaObjetivo.getTime() - ahora;

        if (diferencia <= 0) {
            contenedor.style.display = 'none';
            mensaje.textContent = '¡Llegó el momento! 🥂';
            mensaje.classList.add('show');
            clearInterval(intervalo);
            return;
        }

        const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
        const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
        const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

        elDias.textContent = String(dias).padStart(2, '0');
        elHoras.textContent = String(horas).padStart(2, '0');
        elMin.textContent = String(minutos).padStart(2, '0');
        elSeg.textContent = String(segundos).padStart(2, '0');
    }

    refrescar();
    const intervalo = setInterval(refrescar, 1000);
}
// ===== FIN CUENTA REGRESIVA =====

function crearParticulas() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 10 + 8) + 's';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.width = (Math.random() * 4 + 2) + 'px';
        particle.style.height = particle.style.width;
        container.appendChild(particle);
    }
}

function crearDestellos() {
    const container = document.getElementById('sparkles');
    for (let i = 0; i < 50; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDelay = Math.random() * 2 + 's';
        sparkle.style.animationDuration = (Math.random() * 2 + 1) + 's';
        container.appendChild(sparkle);
    }
}

function crearBurbujas() {
    const bubblesContainer = document.getElementById('bubbles');
    setInterval(() => {
        if (document.getElementById('liquid').classList.contains('filling')) {
            const bubble = document.createElement('div');
            bubble.className = 'bubble';
            bubble.style.left = (Math.random() * 80 + 10) + '%';
            bubble.style.animationDuration = (Math.random() * 1.5 + 1) + 's';
            bubble.style.width = (Math.random() * 4 + 3) + 'px';
            bubble.style.height = bubble.style.width;
            bubblesContainer.appendChild(bubble);
            setTimeout(() => bubble.remove(), 2000);
        }
    }, 200);
}

function lanzarConfeti() {
    const container = document.getElementById('confetti');
    container.classList.add('active');
    const colors = ['#ffd700', '#d4a574', '#fff', '#b8860b', '#ff6b6b'];
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            piece.style.left = Math.random() * 100 + '%';
            piece.style.background = colors[Math.floor(Math.random() * colors.length)];
            piece.style.animationDuration = (Math.random() * 3 + 2) + 's';
            piece.style.width = (Math.random() * 10 + 5) + 'px';
            piece.style.height = (Math.random() * 10 + 5) + 'px';
            piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            container.appendChild(piece);
            setTimeout(() => piece.remove(), 5000);
        }, i * 30);
    }
    setTimeout(() => container.classList.remove('active'), 6000);
}

function iniciarBrindis() {
    document.getElementById('introScreen').style.display = 'none';
    const champagneSection = document.getElementById('champagneSection');
    const liquid = document.getElementById('liquid');
    const eventInfo = document.getElementById('eventInfo');

    champagneSection.classList.add('active');

    setTimeout(() => {
        liquid.classList.add('filling');
        crearBurbujas();
    }, 500);

    setTimeout(() => { lanzarConfeti(); }, 1500);

    setTimeout(() => { eventInfo.classList.add('active'); }, 2000);
}

function agregarCalendario(e) {
    e.preventDefault();
    const evento = {
        title: 'Noche de Agradecimiento - El Rincón de Mariana',
        start: '20261230T190000',
        end: '20261230T230000',
        location: 'El Rincón de Mariana, Guatire, Edo. Miranda',
        description: 'Brindis de agradecimiento a nuestros clientes. Obsequios y sorpresas como premio a tu fidelidad. A partir de las 7:00 P.M.'
    };
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
DTSTART:${evento.start}
DTEND:${evento.end}
SUMMARY:${evento.title}
LOCATION:${evento.location}
DESCRIPTION:${evento.description}
END:VEVENT
END:VCALENDAR`;
    const blob = new Blob([icsContent], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'noche-agradecimiento-mariana.ics';
    a.click();
    URL.revokeObjectURL(url);
}

document.addEventListener('DOMContentLoaded', () => {
    crearParticulas();
    crearDestellos();
    iniciarCountdown();
});
