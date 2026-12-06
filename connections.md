# 🔗 Взаимосвязи протоколов и архитектура сети

Этот раздел систематизирует связи между всеми **39 протоколами**: как они вкладываются друг в друга (инкапсуляция) и в каком порядке срабатывают в реальных сетевых сценариях.

---

## 1. Иерархия по уровням (Модель TCP/IP и OSI)

| Уровень | За что отвечает | Ключевые протоколы из конспекта |
| :--- | :--- | :--- |
| **Прикладной (L7)** | Взаимодействие программ с сетью, веб, почта, файлы | [`HTTP`](02-applications/README.md), [`HTTPS`](03-security/README.md), [`WebSocket`](02-applications/README.md), [`DNS`](02-applications/README.md), [`DHCP`](02-applications/README.md), [`SMTP`](02-applications/README.md), [`IMAP`](02-applications/README.md), [`POP3`](02-applications/README.md), [`FTP`](02-applications/README.md), [`SMB`](02-applications/README.md), [`SSH`](03-security/README.md), [`NTP`](02-applications/README.md), [`SIP`](02-applications/README.md), [`RTSP`](02-applications/README.md), [`RTMP`](02-applications/README.md), [`Modbus`](02-applications/README.md) |
| **Представления / Сеансовый (L5–L6)** | Шифрование, сертификаты, проксирование, медиасессии | [`TLS/SSL`](03-security/README.md), [`WebRTC`](02-applications/README.md), [`SOCKS5`](02-applications/README.md), [`HTTP Proxy`](02-applications/README.md), [`Reverse Proxy`](02-applications/README.md), [`Captive Portal`](02-applications/README.md) |
| **Транспортный (L4)** | Доставка данных между приложениями (порты, надежность) | [`TCP`](01-foundations/README.md), [`UDP`](01-foundations/README.md), [`QUIC`](01-foundations/README.md) |
| **Сетевой (L3)** | Логическая адресация и маршрутизация между сетями | [`IP`](01-foundations/README.md) (IPv4), [`IPv6`](01-foundations/README.md), [`BGP`](01-foundations/README.md), [`ICMP`](01-foundations/README.md), [`IGMP`](01-foundations/README.md), [`IPsec`](03-security/README.md), [`WireGuard`](03-security/README.md) |
| **Канальный и физический (L1–L2)** | Передача кадров в локальной сети по MAC-адресам | [`Ethernet`](01-foundations/README.md), [`Wi-Fi`](01-foundations/README.md), [`WPA3`](03-security/README.md), [`PPPoE`](01-foundations/README.md), [`RADIUS`](03-security/README.md) |

---

## 2. Сквозные сценарии (как протоколы работают в связке)

### Сценарий А: Открытие защищенного сайта (`https://example.com`)
1. **Поиск адреса:** Браузер отправляет запрос по [`DNS`](02-applications/README.md) (поверх [`UDP`](01-foundations/README.md), порт `53`), чтобы узнать IP-адрес сервера.
2. **Установка канала:** Устанавливается надежная сессия по [`TCP`](01-foundations/README.md) (3-этапное рукопожатие `SYN → SYN-ACK → ACK`).
3. **Шифрование:** Поверх TCP выполняется рукопожатие [`TLS/SSL`](03-security/README.md) с проверкой сертификата.
4. **Передача страницы:** Внутри зашифрованного туннеля отправляется запрос [`HTTPS`](03-security/README.md) (порт `443`).
*(В современном стандарте HTTP/3 шаги 2–4 объединяются в один протокол [`QUIC`](01-foundations/README.md) поверх `UDP`).*

### Сценарий Б: Подключение ноутбука к публичному Wi-Fi
1. **Радиоканал:** Подключение к точке доступа по [`Wi-Fi`](01-foundations/README.md) (или [`WPA3`](03-security/README.md)).
2. **Получение настроек:** Устройство рассылает широковещательный запрос [`DHCP`](02-applications/README.md) (поверх `UDP`) и получает IP-адрес, маску и адрес DNS-сервера.
3. **Авторизация:** Роутер перехватывает первый [`HTTP`](02-applications/README.md)-запрос и открывает [`Captive Portal`](02-applications/README.md), который сверяет логин через сервер [`RADIUS`](03-security/README.md).

### Сценарий В: Отправка и чтение электронной почты
1. **Отправка:** Почтовый клиент передает письмо на сервер по [`SMTP`](02-applications/README.md) (поверх `TCP` + `TLS`).
2. **Доставка:** Сервер отправителя находит почтовый сервер получателя через MX-запись в [`DNS`](02-applications/README.md) и пересылает письмо по `SMTP`.
3. **Чтение:** Получатель синхронизирует папку «Входящие» на телефоне и ПК по [`IMAP`](02-applications/README.md) (или скачивает и удаляет с сервера по [`POP3`](02-applications/README.md)).

---

## 3. Эволюция: базовый протокол → защищенный аналог

| Базовый протокол | Уязвимость | Защищенная связка | За счет чего достигается защита |
| :--- | :--- | :--- | :--- |
| [`HTTP`](02-applications/README.md) | Трафик читается открытым текстом | [`HTTPS`](03-security/README.md) | Инкапсуляция в криптографический слой [`TLS/SSL`](03-security/README.md) |
| [`DNS`](02-applications/README.md) | Провайдер видит историю сайтов; возможна подмена | [`DNS over HTTPS`](03-security/README.md) / [`DNSSEC`](03-security/README.md) | Шифрование внутри [`HTTPS`](03-security/README.md) или цифровая подпись записей |
| [`FTP`](02-applications/README.md) | Логин, пароль и файлы передаются без шифрования | FTPS / SFTP | Работа поверх [`TLS/SSL`](03-security/README.md) или зашифрованного канала [`SSH`](03-security/README.md) |
| [`SMTP`](02-applications/README.md) / [`IMAP`](02-applications/README.md) | Перехват переписки в открытой сети | SMTPS / IMAPS | Защита транспортного соединения протоколом [`TLS/SSL`](03-security/README.md) |
| [`Wi-Fi`](01-foundations/README.md) (WPA2) | Уязвимость к перебору пароля по словарю | [`WPA3`](03-security/README.md) + [`RADIUS`](03-security/README.md) | Протокол **SAE** и централизованная проверка учетных записей |
