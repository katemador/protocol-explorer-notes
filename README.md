# 🌐 Сетевые протоколы: структурированный конспект

Систематизированный справочник по **39 интернет-протоколам**, подготовленный на основе материалов [Protocol Explorer](https://vercel.app).

## 🗂 Разделы проекта

### 1. [Основы (11 протоколов)](01-foundations/README.md)
Базовые протоколы передачи данных, адресации и маршрутизации:
* **Транспорт и мультиплексирование:** `TCP`, `UDP`, `QUIC`
* **Сетевой уровень и маршрутизация:** `IP`, `IPv6`, `BGP`, `ICMP`, `IGMP`
* **Канальный уровень и доступ к сети:** `Ethernet`, `PPPoE`, `Wi-Fi`

### 2. [Приложения (19 протоколов)](02-applications/README.md)
Протоколы прикладного уровня, мультимедиа, почты и проксирования:
* **Веб и реальное время:** `HTTP`, `WebSocket`, `WebRTC`
* **Аудио, видео и звонки:** `SIP`, `RTSP`, `RTMP`
* **Сетевые службы:** `DNS`, `DHCP`, `NTP`, `Captive Portal`
* **Почта и файлы:** `SMTP`, `POP3`, `IMAP`, `FTP`, `SMB`
* **Прокси и промышленные сети:** `HTTP Proxy`, `SOCKS5`, `Reverse Proxy`, `Modbus`

### 3. [Безопасность (9 протоколов)](03-security/README.md)
Протоколы шифрования, защиты каналов и аутентификации:
* **Защита веб-трафика и DNS:** `HTTPS`, `TLS/SSL`, `DNS over HTTPS`, `DNSSEC`
* **Безопасность Wi-Fi:** `WPA3`, `RADIUS`
* **Туннели, VPN и удаленный доступ:** `SSH`, `WireGuard`, `IPsec`

---

## 🔗 Как протоколы связаны между собой

На примере загрузки веб-страницы (как показано в разделе HTTP на сайте):

```mermaid
graph LR
    A[1. Запрос клиента] --> B[2. Разрешение DNS]
    B --> C[3. TCP-соединение]
    C --> D[4. Шифрование TLS]
    D --> E[5. Обмен HTTP/HTTPS]
    E --> F[6. Отрисовка страницы]
```

* **`HTTPS`** = [`HTTP`](02-applications/README.md) + [`TLS/SSL`](03-security/README.md)
* **`QUIC`** = [`HTTP/3`](02-applications/README.md) + [`TLS`](03-security/README.md) поверх [`UDP`](01-foundations/README.md)
* **`DNS over HTTPS`** = [`DNS`](02-applications/README.md), защищенный через [`HTTPS`](03-security/README.md)
* **`Captive Portal`** = перехват [`HTTP`](02-applications/README.md) / [`DNS`](02-applications/README.md) после подключения к [`Wi-Fi`](01-foundations/README.md) и получения адреса по [`DHCP`](02-applications/README.md)
