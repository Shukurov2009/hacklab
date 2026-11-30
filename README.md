# HACKLAB — etik hacking CTF

> **Yangi:** `kurs/` papkasida **0 dan boshlanadigan to'liq darslik** — 11 modul, 41 dars, 43 test savoli. Saytda: `/kurs/`
>
> **App:** sayt PWA. Telefonda "Bosh ekranga qo'shish" bilan o'rnatiladi va **internetsiz** ishlaydi (service worker).



Brauzerda ishlaydigan o'quv o'yini. **12 level**, mobil va kompyuterda bir xil ishlaydi.
Internet shart emas (o'rnatilgandan keyin), hech narsa o'rnatilmaydi, tizimga tegmaydi.

## O'ynash

Onlayn: Vercel havolasi orqali (README oxiriga qarang).

Lokal: `index.html` faylini ikki marta bosing.

Telefonda: havolani oching → brauzer menyusi → **"Bosh ekranga qo'shish"** (PWA sifatida o'rnatiladi).

## Level'lar

| # | Mavzu | Ko'nikma |
|---|-------|----------|
| 01 | Manba kodi | DevTools, HTML izohlari, recon |
| 02 | Base64 | kodlash ≠ shifrlash |
| 03 | Sezar shifri | klassik kriptoanaliz |
| 04 | Hex | ma'lumot kodlash |
| 05 | SQL injection | so'rov mantiqini buzish |
| 06 | Log tahlili | forensics, brute-force izlari |
| 07 | XSS | HTML injection, himoya |
| 08 | Path traversal | fayl yo'li zaifligi |
| 09 | Hash cracking | MD5, lug'at hujumi |
| 10 | JWT | token tuzilishi, base64url |
| 11 | Fayl ichida | hexdump, metadata |
| 12 | Yakuniy boss | ko'p qatlamli kodlash |

Har leveldan keyin **saboq** chiqadi: zaiflik nega paydo bo'ldi va qanday tuzatiladi.

## Xususiyatlar

- 12 level, ketma-ket ochiladi, ball tizimi (maslahat −30, xato −5)
- Ovoz effektlari (o'chirish mumkin), confetti, matrix fon
- Natija `localStorage`da saqlanadi
- To'liq mobil moslashuv + PWA (bosh ekranga qo'shish)
- Yakuniy rank: ELITE / PRO / SKRIPT KIDDI / YANGI BOSHLANG'ICH

## Tuzilma

```
index.html            — butun o'yin (bitta fayl)
manifest.webmanifest  — PWA manifest
icon.svg              — ikonka
README.md
```

## Eslatma

Bu **simulyatsiya**. O'yindagi "zaifliklar" faqat shu sahifa ichida ishlaydi.
Haqiqiy tizimlarda ruxsatsiz tekshirish — qonunbuzarlik.
White hat: ruxsat bilan, maxfiy, mas'uliyat bilan.
