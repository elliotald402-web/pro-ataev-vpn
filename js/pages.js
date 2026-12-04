function switchTab(platform, btn) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));

    document.getElementById(`tab-${platform}`).classList.add('active');
    btn.classList.add('active');
}

function toggleFaq(btn) {
    btn.parentElement.classList.toggle('open');
}
