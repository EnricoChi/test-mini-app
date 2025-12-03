// Получаем данные от Telegram
const tg = window.Telegram?.WebApp;

document.addEventListener('DOMContentLoaded', () => {

    if (!tg) {
        document.getElementById('user-info').textContent = 'Запустите в Telegram!';
        return;
    }

    tg.ready();

    const user = tg.initDataUnsafe.user;
    document.getElementById('user-info').textContent = `Привет, ${user?.first_name}!`;

    // Кнопка оплаты
    document.getElementById('pay-button').addEventListener('click', (e) => {
        // Открываем окно оплаты через TON
        // Используем TON Connect или прямой платёж
        payWithTon();
    });
});

function payWithTon() {
    // Пример: открытие ссылки на оплату через TON
    // Можно использовать TON Connect (рекомендуется)

    const invoiceUrl = 'ton://transfer/UQD-GZo-5imc7V9Q_XxQ7ZujWSba8-ACqZ_xw9A4gW9ur4ui?amount=1000000000';
    // 1 TON = 1_000_000_000 nanoTON

    // Открываем платёжную ссылку
    tg.openTelegramLink(invoiceUrl);
}
