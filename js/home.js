let isConnected = true;

function toggleVpnDemo() {
    const btn = document.getElementById('powerBtn');
    const status = document.getElementById('connStatus');
    const ip = document.getElementById('connIp');
    const ping = document.getElementById('demoPing');
    const speed = document.getElementById('demoSpeed');

    isConnected = !isConnected;

    if (isConnected) {
        btn.classList.add('active');
        status.classList.remove('off');
        status.innerText = 'ЗАЩИЩЕНО';
        changeDemoLocation();
    } else {
        btn.classList.remove('active');
        status.classList.add('off');
        status.innerText = 'ОТКЛЮЧЕНО';
        ip.innerText = 'IP: Открыт (Провайдер РФ)';
        ping.innerText = '—';
        speed.innerText = '—';
    }
}

function changeDemoLocation() {
    if (!isConnected) return;
    const select = document.getElementById('locationSelect');
    const [ipText, pingText, speedText] = select.value.split('|');

    document.getElementById('connIp').innerText = `IP: ${ipText}`;
    document.getElementById('demoPing').innerText = pingText;
    document.getElementById('demoSpeed').innerText = speedText;
}
