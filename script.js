javascript
// Таймер обратного отсчета до 08 августа 2026, 15:00
function updateCountdown() {
    const weddingDate = new Date('2026-08-08T15:00:00').getTime();
    const now = new Date().getTime();
    const timeLeft = weddingDate - now;

    if (timeLeft < 0) {
        document.getElementById('countdown').innerHTML = 
            '<h3 style="color:#a87e56; margin: 20px 0;">🎉 Свадьба состоялась! Спасибо, что были с нами!</h3>';
        return;
    }

    const weeks = Math.floor(timeLeft / (1000 * 60 * 60 * 24 * 7));
    const days = Math.floor((timeLeft % (1000 * 60 * 60 * 24 * 7)) / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

    document.getElementById('weeks').textContent = weeks.toString().padStart(2, '0');
    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

// Запуск и обновление таймера каждую секунду
updateCountdown();
setInterval(updateCountdown, 1000);

// Обработка формы подтверждения (RSVP)
document.getElementById('rsvpForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const formData = new FormData(this);
    const guestName = formData.get('guestName');
    const attendance = formData.get('attendance');
    const message = formData.get('message');

    // Имитация отправки на сервер (в реальном проекте здесь fetch)
    console.log('Данные формы:', { guestName, attendance, message });

    const messageElement = document.getElementById('formMessage');

    if (attendance === 'yes') {
        messageElement.style.background = '#f0f9f0';
        messageElement.style.color = '#2e7d32';
        messageElement.style.border = '1px solid #c8e6c9';
        messageElement.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <strong>Спасибо, ${guestName}!</strong> Мы очень рады, что вы сможете разделить с нами этот особенный день!
            ${message ? `<br><em>Ваше пожелание: "${message}"</em>` : ''}
        `;
    } else {
        messageElement.style.background = '#fff3e0';
        messageElement.style.color = '#ef6c00';
        messageElement.style.border = '1px solid #ffe0b2';
        messageElement.innerHTML = `
            <i class="fas fa-heart-broken"></i>
            <strong>Спасибо, ${guestName},</strong> что сообщили! Мы будем скучать и обязательно поделимся с вами фотографиями!
        `;
    }

    // Очистка формы и скролл к сообщению
    this.reset();
    messageElement.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // В реальном проекте здесь должна быть отправка данных на сервер
    // Пример:
    // fetch('/api/rsvp', {
    //     method: 'POST',
    //     body: JSON.stringify({ guestName, attendance, message }),
    //     headers: { 'Content-Type': 'application/json' }
    // })
    // .then(response => response.json())
    // .then(data => console.log('Success:', data))
    // .catch(error => console.error('Error:', error));
});

// Плавная прокрутка для всех внутренних ссылок (если они появятся)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        const targetElement = document.querySelector(href);
        if (targetElement) {
            e.preventDefault();
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log('Свадебное приглашение Максима и Софьи загружено!');
});
</details>