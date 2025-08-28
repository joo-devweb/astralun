const socket = io();

const statusEl = document.getElementById('status');
const uptimeEl = document.getElementById('uptime');
const totalFiturEl = document.getElementById('total-fitur');

let botStartTime = null;

socket.on('connect', () => {
    statusEl.textContent = 'Terhubung';
    statusEl.className = 'connected';
});

socket.on('disconnect', () => {
    statusEl.textContent = 'Terputus';
    statusEl.className = 'disconnected';
});

socket.on('update', (data) => {
    if (data.startTime && !botStartTime) {
        botStartTime = new Date(data.startTime);
    }
    totalFiturEl.textContent = data.totalFitur;
});

function updateUptime() {
    if (!botStartTime) return;
    const now = new Date();
    const diff = now - botStartTime;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    uptimeEl.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

setInterval(updateUptime, 1000);