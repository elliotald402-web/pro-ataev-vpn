const modal = document.getElementById('orderModal');
const modalTitle = document.getElementById('modalTitle');
const selectedPlanText = document.getElementById('selectedPlanText');
const contactInput = document.getElementById('contactInput');
const submitBtn = document.getElementById('submitBtn');
const payMethodsBox = document.getElementById('payMethodsBox');

let currentPlan = '';
let currentPrice = '';
let selectedMethod = 'СБП';

function updateTelegramLink() {
    if (!submitBtn) return;
    const contact = (contactInput ? contactInput.value.trim() : '') || 'Не указан';
    let message = '';

    if (currentPrice === '0 ₽') {
        message = 'Здравствуйте! Хочу активировать бесплатный тест Pro-Ataev VPN на 3 дня (0 ₽).\nМой контакт: ' + contact;
    } else {
        message = 'Здравствуйте! Хочу оформить подписку Pro-Ataev VPN.\n• Тариф: ' + currentPlan + ' (' + currentPrice + ')\n• Способ оплаты: ' + selectedMethod + '\n• Мой контакт: ' + contact;
    }

    const user = ['pro', 'ataev', 'support'].join('_');
    submitBtn.href = 'tg://resolve?domain=' + user + '&text=' + encodeURIComponent(message);
}

function openModal(plan, price) {
    if (!modal) return;
    currentPlan = plan;
    currentPrice = price;
    selectedPlanText.innerText = 'Тариф: ' + plan + ' — ' + price;

    if (price === '0 ₽') {
        modalTitle.innerText = 'Активация пробного доступа';
        submitBtn.innerText = 'Получить 3 дня в Telegram';
        if (payMethodsBox) payMethodsBox.style.display = 'none';
    } else {
        modalTitle.innerText = 'Оформление подписки';
        submitBtn.innerText = 'Перейти в Telegram для оплаты';
        if (payMethodsBox) payMethodsBox.style.display = 'grid';
    }
    updateTelegramLink();
    modal.classList.add('active');
}

function selectPayMethod(btn, method) {
    selectedMethod = method;
    document.querySelectorAll('.pay-method-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    updateTelegramLink();
}

function closeModal() {
    if (modal) modal.classList.remove('active');
}

if (contactInput) {
    contactInput.addEventListener('input', updateTelegramLink);
}

window.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

function toggleMobileMenu() {
    const nav = document.getElementById('mainNav');
    const burger = document.getElementById('burgerBtn');
    if (nav) nav.classList.toggle('open');
    if (burger) burger.classList.toggle('active');
}

function closeMobileMenu() {
    const nav = document.getElementById('mainNav');
    const burger = document.getElementById('burgerBtn');
    if (nav) nav.classList.remove('open');
    if (burger) burger.classList.remove('active');
}
