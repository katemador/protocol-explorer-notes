# 🌐 Сетевые протоколы: структурированный конспект

> **Автор:** Мадор Е. А. ИТД-123 
> **Источник материалов:** [Protocol Explorer](https://protocol-explorer-alpha.vercel.app/)

Систематизированный справочник по **39 интернет-протоколам**. Для быстрого поиска используйте строку поиска слева или алфавитный указатель ниже.

---

## 🗂 Разделы проекта

<details open>
<summary><b>1. Основы (11 протоколов) — нажмите, чтобы свернуть/развернуть</b></summary>

* **Транспорт и мультиплексирование:** `TCP`, `UDP`, `QUIC`
* **Сетевой уровень и маршрутизация:** `IP`, `IPv6`, `BGP`, `ICMP`, `IGMP`
* **Канальный уровень и доступ к сети:** `Ethernet`, `PPPoE`, `Wi-Fi`
* 👉 [Открыть подробный конспект раздела](01-foundations/README.md)

</details>

<details>
<summary><b>2. Приложения (19 протоколов) — нажмите, чтобы свернуть/развернуть</b></summary>

* **Веб и реальное время:** `HTTP`, `WebSocket`, `WebRTC`
* **Аудио, видео и звонки:** `SIP`, `RTSP`, `RTMP`
* **Сетевые службы:** `DNS`, `DHCP`, `NTP`, `Captive Portal`
* **Почта и файлы:** `SMTP`, `POP3`, `IMAP`, `FTP`, `SMB`
* **Прокси и промышленные сети:** `HTTP Proxy`, `SOCKS5`, `Reverse Proxy`, `Modbus`
* 👉 [Открыть подробный конспект раздела](02-applications/README.md)

</details>

<details>
<summary><b>3. Безопасность (9 протоколов) — нажмите, чтобы свернуть/развернуть</b></summary>

* **Защита веб-трафика и DNS:** `HTTPS`, `TLS/SSL`, `DNS over HTTPS`, `DNSSEC`
* **Безопасность Wi-Fi:** `WPA3`, `RADIUS`
* **Туннели, VPN и удаленный доступ:** `SSH`, `WireGuard`, `IPsec`
* 👉 [Открыть подробный конспект раздела](03-security/README.md)

</details>

---

## 🔎 Быстрый алфавитный указатель (все 39 протоколов)

| Буква | Протоколы и разделы |
| :--- | :--- |
| **B – D** | `BGP` ([Основы](01-foundations/README.md)), `Captive Portal` ([Приложения](02-applications/README.md)), `DHCP` ([Приложения](02-applications/README.md)), `DNS` ([Приложения](02-applications/README.md)), `DNS over HTTPS` ([Безопасность](03-security/README.md)), `DNSSEC` ([Безопасность](03-security/README.md)) |
| **E – I** | `Ethernet` ([Основы](01-foundations/README.md)), `FTP` ([Приложения](02-applications/README.md)), `HTTP` ([Приложения](02-applications/README.md)), `HTTP Proxy` ([Приложения](02-applications/README.md)), `HTTPS` ([Безопасность](03-security/README.md)), `ICMP` ([Основы](01-foundations/README.md)), `IGMP` ([Основы](01-foundations/README.md)), `IMAP` ([Приложения](02-applications/README.md)), `IP` ([Основы](01-foundations/README.md)), `IPsec` ([Безопасность](03-security/README.md)), `IPv6` ([Основы](01-foundations/README.md)) |
| **M – R** | `Modbus` ([Приложения](02-applications/README.md)), `NTP` ([Приложения](02-applications/README.md)), `POP3` ([Приложения](02-applications/README.md)), `PPPoE` ([Основы](01-foundations/README.md)), `QUIC` ([Основы](01-foundations/README.md)), `RADIUS` ([Безопасность](03-security/README.md)), `Reverse Proxy` ([Приложения](02-applications/README.md)), `RTMP` ([Приложения](02-applications/README.md)), `RTSP` ([Приложения](02-applications/README.md)) |
| **S – W** | `SIP` ([Приложения](02-applications/README.md)), `SMB` ([Приложения](02-applications/README.md)), `SMTP` ([Приложения](02-applications/README.md)), `SOCKS5` ([Приложения](02-applications/README.md)), `SSH` ([Безопасность](03-security/README.md)), `TCP` ([Основы](01-foundations/README.md)), `TLS/SSL` ([Безопасность](03-security/README.md)), `UDP` ([Основы](01-foundations/README.md)), `WebRTC` ([Приложения](02-applications/README.md)), `WebSocket` ([Приложения](02-applications/README.md)), `Wi-Fi` ([Основы](01-foundations/README.md)), `WireGuard` ([Безопасность](03-security/README.md)) |

---

## 🔗 Как протоколы связаны между собой

```mermaid
graph LR
    A[1. Запрос клиента] --> B[2. Разрешение DNS]
    B --> C[3. TCP-соединение]
    C --> D[4. Шифрование TLS]
    D --> E[5. Обмен HTTP/HTTPS]
    E --> F[6. Отрисовка страницы]
```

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
