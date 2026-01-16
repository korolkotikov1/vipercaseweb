const tg = window.Telegram.WebApp;

// Инициализация Mini App
tg.ready();
tg.expand();

// Установка имени из Telegram
if (tg.initDataUnsafe && tg.initDataUnsafe.user) {
    document.getElementById('username').innerText = tg.initDataUnsafe.user.first_name;
}

function openCase() {
    const btn = document.getElementById('open-btn');
    const caseItem = document.getElementById('case-item');
    
    // Выключаем кнопку
    btn.disabled = true;
    btn.innerText = "ОТКРЫВАЕМ...";

    // Добавляем тряску
    caseItem.classList.add('shaking');

    // Имитируем ожидание (2 секунды)
    setTimeout(() => {
        const rewards = [
            {n: "Зеленая Гадюка", i: "🐍"},
            {n: "Ядовитый Клык", i: "🦷"},
            {n: "Золотой Слиток", i: "💰"},
            {n: "Алмазная Чешуя", i: "💎"},
            {n: "Корона Змеи", i: "👑"}
        ];

        const win = rewards[Math.floor(Math.random() * rewards.length)];
        
        // Убираем тряску и меняем иконку
        caseItem.classList.remove('shaking');
        caseItem.innerHTML = win.i;
        caseItem.style.transform = "scale(1.8)";
        
        // Вибрация телефона (Haptic Feedback)
        if (tg.HapticFeedback) {
            tg.HapticFeedback.notificationOccurred('success');
        }

        btn.innerText = "ВЫПАЛО: " + win.n;

        // Через 3 секунды показываем главную кнопку TG для выхода
        setTimeout(() => {
            tg.MainButton.setText("ЗАКРЫТЬ И ЗАБРАТЬ");
            tg.MainButton.show();
            tg.MainButton.onClick(() => {
                tg.close();
            });
        }, 1000);

    }, 2000);
}
