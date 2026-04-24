// База сообщений чата (можно пополнять)
const messagesLog = [
    { time: "2026-04-20 09:15:23", nick: "tech_045", text: "Всем привет. Пульс опять подгорает. Третий раз за неделю меняю термопасту на серверах Глобального Прогноза." },
    { time: "2026-04-20 09:17:01", nick: "arch_41", text: "tech_045, это не термопаста. Это аномальное излучение от блока Бета-12. Я говорил руководству, но они машут рукой." },
    { time: "2026-04-20 09:19:44", nick: "kairos_07", text: "Ребята, кто-нибудь знает, почему в Чернобыльскую зону отправили группу Феррум? У меня там был контакт, он пропал." },
    { time: "2026-04-20 09:22:10", nick: "auspex_03", text: "Слухи, что Гамма-04 сдвинулась с места. Северная Атлантика. Говорят, объект начал издавать низкочастотный гул." },
    { time: "2026-04-20 09:25:37", nick: "tech_045", text: "Господи, опять конфликты с Ауспиций. Кстати, auspex_03, я починил твой кофеварку. Приноси энергетик." },
    { time: "2026-04-20 09:27:02", nick: "auspex_03", text: "Договорились. У меня есть запись того гула. Но не здесь." },
    { time: "2026-04-20 09:30:15", nick: "logist_88", text: "Кстати, ресурсы в Чернобыль зону опять задерживают. Кто подписывает накладные? Руководство в курсе, что без антидотов риск?!" },
    { time: "2026-04-20 09:33:49", nick: "ferrum_12", text: "Нам плевать на антидоты. Если приказ — идём. Но да, логистика хромает." },
    { time: "2026-04-20 09:35:00", nick: "system", text: "[MESSAGE REDACTED — нарушение протокола обсуждения Красной Директивы]" },
    { time: "2026-04-20 09:36:22", nick: "arch_41", text: "Кстати, прогноз на завтра: вероятность отклонения 84%. Ещё не красный уровень, но близко. Готовьтесь." },
    { time: "2026-04-20 09:38:55", nick: "anon_9", text: "45°56' N, 7°26' E. Там было заседание Гептархов. Спросите у тех, кто выжил." },
    { time: "2026-04-20 09:39:01", nick: "system", text: "[MESSAGE REDACTED — пользователь anon_9 заблокирован]" },
    { time: "2026-04-20 09:41:17", nick: "tech_045", text: "Кто такой anon_9?.... Ладно, не отвечайте. Иногда лучше не знать." },
    { time: "2026-04-20 09:45:02", nick: "kairos_07", text: "Кстати, операция 'Кукольник' (1998) — у кого есть детали? Я слышал, что цель не умирала." },
    { time: "2026-04-20 09:47:33", nick: "arch_41", text: "Это закрытая информация, но среди нас есть те, кто был. Не будем углубляться." }
];

function loadMessages() {
    const container = document.getElementById("messages");
    if (!container) return;
    container.innerHTML = "";
    for (let msg of messagesLog) {
        const msgDiv = document.createElement("div");
        msgDiv.className = "message";
        let nickClass = "message-nick";
        let textClass = "message-text";
        if (msg.nick === "system") {
            nickClass = "message-nick system";
            textClass = "message-system";
        }
        msgDiv.innerHTML = `
            <span class="message-meta">[${msg.time}]</span>
            <span class="${nickClass}">${msg.nick}:</span>
            <span class="${textClass}"> ${msg.text}</span>
        `;
        container.appendChild(msgDiv);
    }
    // Автоскролл вниз
    container.scrollTop = container.scrollHeight;
}