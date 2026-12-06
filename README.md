# 🌐 Сетевые протоколы: структурированный конспект

> **Автор:** Мадор Е. А. ИТД-123  
> **Источник материалов:** [Protocol Explorer]( https://protocol-explorer-alpha.vercel.app/)

Систематизированный справочник по **39 интернет-протоколам**. Нажмите на любой протокол в меню, указателе или карточках связей, чтобы сразу перейти к его разбору.

---

## 🗂 Разделы проекта

<details open>
<summary><b>1. Основы (11 протоколов) — нажмите, чтобы свернуть/развернуть</b></summary>

* **Транспорт и мультиплексирование:** [`TCP`](01-foundations/README.md), [`UDP`](01-foundations/README.md), [`QUIC`](01-foundations/README.md)
* **Сетевой уровень и маршрутизация:** [`IP`](01-foundations/README.md), [`IPv6`](01-foundations/README.md), [`BGP`](01-foundations/README.md), [`ICMP`](01-foundations/README.md), [`IGMP`](01-foundations/README.md)
* **Канальный уровень и доступ к сети:** [`Ethernet`](01-foundations/README.md), [`PPPoE`](01-foundations/README.md), [`Wi-Fi`](01-foundations/README.md)

</details>

<details>
<summary><b>2. Приложения (19 протоколов) — нажмите, чтобы свернуть/развернуть</b></summary>

* **Веб и реальное время:** [`HTTP`](02-applications/README.md), [`WebSocket`](02-applications/README.md), [`WebRTC`](02-applications/README.md)
* **Аудио, видео и звонки:** [`SIP`](02-applications/README.md), [`RTSP`](02-applications/README.md), [`RTMP`](02-applications/README.md)
* **Сетевые службы:** [`DNS`](02-applications/README.md), [`DHCP`](02-applications/README.md), [`NTP`](02-applications/README.md), [`Captive Portal`](02-applications/README.md)
* **Почта и файлы:** [`SMTP`](02-applications/README.md), [`POP3`](02-applications/README.md), [`IMAP`](02-applications/README.md), [`FTP`](02-applications/README.md), [`SMB`](02-applications/README.md)
* **Прокси и промышленные сети:** [`HTTP Proxy`](02-applications/README.md), [`SOCKS5`](02-applications/README.md), [`Reverse Proxy`](02-applications/README.md), [`Modbus`](02-applications/README.md)

</details>

<details>
<summary><b>3. Безопасность (9 протоколов) — нажмите, чтобы свернуть/развернуть</b></summary>

* **Защита веб-трафика и DNS:** [`HTTPS`](03-security/README.md), [`TLS/SSL`](03-security/README.md), [`DNS over HTTPS`](03-security/README.md), [`DNSSEC`](03-security/README.md)
* **Безопасность Wi-Fi:** [`WPA3`](03-security/README.md), [`RADIUS`](03-security/README.md)
* **Туннели, VPN и удаленный доступ:** [`SSH`](03-security/README.md), [`WireGuard`](03-security/README.md), [`IPsec`](03-security/README.md)

</details>

---

## 🔎 Быстрый алфавитный указатель (все 39 протоколов)

| Буква | Протоколы (нажмите для быстрого перехода к карточке) |
| :--- | :--- |
| **B – D** | [`BGP`](01-foundations/README.md), [`Captive Portal`](02-applications/README.md), [`DHCP`](02-applications/README.md), [`DNS`](02-applications/README.md), [`DNS over HTTPS`](03-security/README.md), [`DNSSEC`](03-security/README.md) |
| **E – I** | [`Ethernet`](01-foundations/README.md), [`FTP`](02-applications/README.md), [`HTTP`](02-applications/README.md), [`HTTP Proxy`](02-applications/README.md), [`HTTPS`](03-security/README.md), [`ICMP`](01-foundations/README.md), [`IGMP`](01-foundations/README.md), [`IMAP`](02-applications/README.md), [`IP`](01-foundations/README.md), [`IPsec`](03-security/README.md), [`IPv6`](01-foundations/README.md) |
| **M – R** | [`Modbus`](02-applications/README.md), [`NTP`](02-applications/README.md), [`POP3`](02-applications/README.md), [`PPPoE`](01-foundations/README.md), [`QUIC`](01-foundations/README.md), [`RADIUS`](03-security/README.md), [`Reverse Proxy`](02-applications/README.md), [`RTMP`](02-applications/README.md), [`RTSP`](02-applications/README.md) |
| **S – W** | [`SIP`](02-applications/README.md), [`SMB`](02-applications/README.md), [`SMTP`](02-applications/README.md), [`SOCKS5`](02-applications/README.md), [`SSH`](03-security/README.md), [`TCP`](01-foundations/README.md), [`TLS/SSL`](03-security/README.md), [`UDP`](01-foundations/README.md), [`WebRTC`](02-applications/README.md), [`WebSocket`](02-applications/README.md), [`Wi-Fi`](01-foundations/README.md), [`WireGuard`](03-security/README.md) |

---

## 🔗 Сквозная цепочка загрузки веб-страницы

```mermaid
graph LR
    A[1. Запрос клиента] --> B[2. Разрешение DNS]
    B --> C[3. TCP-соединение]
    C --> D[4. Шифрование TLS]
    D --> E[5. Обмен HTTP/HTTPS]
    E --> F[6. Отрисовка страницы]
```
