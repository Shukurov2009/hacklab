/* CYBERKURS — 3-qism: 8-10 modullar */
window.MODULES = (window.MODULES || []).concat([

{
  id: 8, title: 'Pentest metodologiyasi', icon: '\uD83C\uDFAF',
  desc: 'Ruxsatdan hisobotgacha \u2014 professional tekshiruv qanday o\u2018tkaziladi.',
  lessons: [
    {
      id: 'm8l1', title: 'Metodologiya va ruxsat', mins: 8,
      body: `
        <p>Professional pentest \u2014 bu <b>jarayon</b>, tasodifiy buyruqlar emas.</p>
        <h3>1. Scope (qamrov)</h3>
        <p>Qaysi domenlar, IP\u2019lar, vaqt oralig\u2018i, qaysi testlar ruxsat etilgan \u2014 yozma kelishiladi.</p>
        <h3>2. Rules of Engagement (ROE)</h3>
        <ul>
          <li>Qaysi vaqtda ishlash mumkin.</li>
          <li>Qaysi usullar taqiqlangan (masalan, DoS).</li>
          <li>Muammo topsa kimga xabar berish.</li>
          <li>Ma\u2019lumotni qanday saqlash va yo\u2018q qilish.</li>
        </ul>
        <h3>3. Bosqichlar</h3>
        <pre><code>Recon -> Enumeration -> Exploitation
   -> Post-exploitation -> Reporting</code></pre>
        <div class="warnbox">Ruxsat hujjati (authorization letter) bo\u2018lmasa \u2014 ishni boshlamang. Og\u2018zaki \u201Cmayli\u201D yetarli emas.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>O\u2018zingiz uchun 1 sahifalik ROE shabloni yozing: scope, vaqt, taqiqlar, aloqa.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://www.pentest-standard.org" target="_blank" rel="noopener">PTES standarti <span>bepul</span></a>
          <a href="https://owasp.org/www-project-web-security-testing-guide/" target="_blank" rel="noopener">OWASP Testing Guide <span>bepul</span></a>
        </div>`
    },
    {
      id: 'm8l2', title: 'Recon va enumeration', mins: 8,
      body: `
        <p><b>Recon</b> \u2014 ma\u2019lumot yig\u2018ish. Hujumning 70% shu bosqichda.</p>
        <h3>Passiv recon</h3>
        <ul>
          <li><b>whois</b> \u2014 domen egasi, ro\u2018yxatga olingan sana.</li>
          <li><b>DNS</b> yozuvlari: <code>dig</code>, <code>nslookup</code>.</li>
          <li>Subdomenlar: <code>crt.sh</code> kabi ochiq manbalar.</li>
          <li>Qidiruv tizimlari va arxivlar.</li>
        </ul>
        <h3>Aktiv enumeration</h3>
        <pre><code>nmap -sV -p- 10.0.0.5      # faqat ruxsat bilan
nmap -sC -sV 10.0.0.5      # standart skriptlar
gobuster dir -u http://host -w wordlist.txt</code></pre>
        <p>Maqsad \u2014 ochiq xizmatlar, versiyalar va yashirin yo\u2018llarni topish.</p>
        <div class="note">Har bir skan \u2014 iz qoldiradi. Loglar sizni ko\u2018rsatadi. Ruxsat doirasidan chiqmaslik \u2014 professionallik belgisi.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>O\u2018z VM\u2019ingizda <code>nmap -sV 127.0.0.1</code> ishlatib, natijani tahlil qiling.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://nmap.org/book/" target="_blank" rel="noopener">Nmap kitobi (onlayn) <span>bepul</span></a>
          <a href="https://crt.sh" target="_blank" rel="noopener">crt.sh \u2014 sertifikat qidiruvi <span>bepul</span></a>
        </div>`
    },
    {
      id: 'm8l3', title: 'Exploitation va privesc tushunchasi', mins: 8,
      body: `
        <p><b>Exploitation</b> \u2014 topilgan zaiflikdan foydalanish. <b>Privesc</b> \u2014 huquqni oshirish.</p>
        <h3>Linux\u2019da huquq oshirishning odatiy yo\u2018llari</h3>
        <ul>
          <li>Noto\u2018g\u2018ri SUID fayllar.</li>
          <li><code>sudo</code> ruxsatlaridagi xatolar.</li>
          <li>Yozish mumkin bo\u2018lgan cron vazifalari.</li>
          <li>Eski, patch qilinmagan kernel.</li>
        </ul>
        <pre><code>sudo -l
find / -perm -4000 2>/dev/null
cat /etc/crontab</code></pre>
        <h3>Muhim qoida</h3>
        <p>Exploit \u2014 oxirgi qadam. Ko\u2018pincha noto\u2018g\u2018ri konfiguratsiya yetarli bo\u2018ladi. Va har doim: <b>faqat ruxsat doirasida</b>.</p>
        <div class="warnbox">Bu darsda real exploit berilmaydi. Maqsad \u2014 himoyani tushunish, hujumni osonlashtirish emas.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>TryHackMe\u2019da \u201CLinux PrivEsc\u201D xonasini bepul o\u2018tib, 3 ta usulni yozib oling.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://tryhackme.com/module/linux-fundamentals" target="_blank" rel="noopener">TryHackMe Linux <span>bepul</span></a>
          <a href="https://book.hacktricks.xyz" target="_blank" rel="noopener">HackTricks <span>bepul ma\u2019lumotnoma</span></a>
        </div>`
    },
    {
      id: 'm8l4', title: 'Hisobot va CVSS', mins: 8,
      body: `
        <p>Pentestning yakuniy mahsuloti \u2014 <b>hisobot</b>. Hisobotsiz ish \u2014 behuda.</p>
        <h3>Yaxshi hisobot tuzilishi</h3>
        <ol>
          <li><b>Xulosa</b> \u2014 rahbariyat uchun 1 sahifa.</li>
          <li><b>Metodologiya</b> \u2014 nima qilindi.</li>
          <li><b>Topilmalar</b> \u2014 har biri: tavsif, dalil, ta\u2019sir, yechim.</li>
          <li><b>Ilova</b> \u2014 skan natijalari, loglar.</li>
        </ol>
        <h3>CVSS \u2014 jiddiylik bahosi</h3>
        <pre><code>0.0      None
0.1-3.9  Low
4.0-6.9  Medium
7.0-8.9  High
9.0-10.0 Critical</code></pre>
        <p>Baholashda: tarmoqdanmi? autentifikatsiya kerakmi? ma\u2019lumot o\u2018g\u2018irlanadimi? mavjudlik buziladimi?</p>
        <div class="note">Yaxshi topilma \u2014 \u201Czaiflik bor\u201D emas, \u201Cmana dalil, mana ta\u2019sir, mana yechim\u201D.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>O\u2018ylab topilgan bitta zaiflik uchun qisqa topilma yozing: tavsif, ta\u2019sir, yechim, taxminiy CVSS.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://www.first.org/cvss/calculator/3.1" target="_blank" rel="noopener">CVSS calculator <span>bepul</span></a>
          <a href="https://owasp.org/www-project-web-security-testing-guide/" target="_blank" rel="noopener">OWASP Testing Guide <span>bepul</span></a>
        </div>`
    }
  ],
  quiz: [
    { q: 'Pentestni boshlashdan oldin nima shart?', options: ['Yangi kompyuter', 'Yozma ruxsat (scope/ROE)', 'VPN', 'Eng so\u2018nggi Kali'], answer: 1, explain: 'Ruxsatsiz tekshiruv \u2014 jinoyat.' },
    { q: 'Recon bosqichida nima qilinadi?', options: ['Exploit yoziladi', 'Ma\u2019lumot yig\u2018iladi', 'Hisobot yoziladi', 'Server o\u2018chiriladi'], answer: 1, explain: 'Recon \u2014 razvedka: domen, IP, xizmatlar.' },
    { q: 'CVSS 9.5 qaysi daraja?', options: ['Low', 'Medium', 'High', 'Critical'], answer: 3, explain: '9.0-10.0 \u2014 Critical.' },
    { q: 'Privesc nima?', options: ['Tarmoqni skanerlash', 'Huquqni oshirish', 'Parolni tiklash', 'Log o\u2018chirish'], answer: 1, explain: 'Privilege escalation \u2014 oddiy huquqdan yuqori huquqqa chiqish.' }
  ]
},

{
  id: 9, title: 'Forensics va OSINT', icon: '\uD83D\uDD0E',
  desc: 'Izlarni topish, dalillarni saqlash, ochiq manbalardan ma\u2019lumot yig\u2018ish.',
  lessons: [
    {
      id: 'm9l1', title: 'OSINT \u2014 ochiq manbalar', mins: 8,
      body: `
        <p><b>OSINT</b> \u2014 ochiq manbalardan ma\u2019lumot yig\u2018ish. Bu qonuniy, lekin etika muhim.</p>
        <h3>Asosiy manbalar</h3>
        <ul>
          <li>Qidiruv tizimlari va operatorlar: <code>site:</code>, <code>filetype:</code>, <code>intitle:</code>.</li>
          <li><b>whois</b> \u2014 domen ma\u2019lumotlari.</li>
          <li>Ijtimoiy tarmoqlar (faqat ochiq profil).</li>
          <li>Shodan / Censys \u2014 ochiq qurilmalar indeksi.</li>
          <li>Arxivlar: Wayback Machine.</li>
        </ul>
        <pre><code>site:example.com filetype:pdf
intitle:"index of" backup</code></pre>
        <div class="warnbox">OSINT \u2014 odamni kuzatish degani emas. Shaxsiy ma\u2019lumotni yig\u2018ish va tarqatish qonuniy va axloqiy jihatdan xavfli. Faqat ruxsat berilgan maqsadlarda.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>O\u2018z domeningiz (yoki maktab sayti) uchun whois va DNS ma\u2019lumotlarini tekshiring. Hech kimning shaxsiy ma\u2019lumotini yig\u2018mang.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://www.shodan.io" target="_blank" rel="noopener">Shodan <span>bepul reja</span></a>
          <a href="https://osintframework.com" target="_blank" rel="noopener">OSINT Framework <span>bepul</span></a>
        </div>`
    },
    {
      id: 'm9l2', title: 'Disk va xotira forensics', mins: 8,
      body: `
        <p><b>Forensics</b> \u2014 nima bo\u2018lganini aniqlash va dalillarni saqlash.</p>
        <h3>Chain of custody</h3>
        <p>Dalil qayerdan, qachon, kim tomonidan olingani qayd etiladi. Buzilsa \u2014 sudda qiymati yo\u2018qoladi.</p>
        <h3>Asosiy qadamlar</h3>
        <ol>
          <li><b>Hash</b> olish \u2014 dalil o\u2018zgarmaganini isbotlash (SHA-256).</li>
          <li><b>Nusxa</b> olish \u2014 asl nusxaga tegmaslik.</li>
          <li>Tahlil \u2014 faqat nusxa ustida.</li>
          <li>Hisobot \u2014 har bir qadam qayd etiladi.</li>
        </ol>
        <pre><code>sha256sum disk.img
strings disk.img | grep -i "flag"</code></pre>
        <h3>Vositalar</h3>
        <p>Autopsy, FTK Imager, Volatility (xotira), Sleuth Kit.</p>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>Bitta faylning SHA-256 hash\u2019ini oling, faylni o\u2018zgartiring va hash o\u2018zgarganini ko\u2018ring.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://www.autopsy.com" target="_blank" rel="noopener">Autopsy <span>bepul</span></a>
          <a href="https://www.volatilityfoundation.org" target="_blank" rel="noopener">Volatility <span>bepul</span></a>
        </div>`
    },
    {
      id: 'm9l3', title: 'Log tahlili va IOC', mins: 8,
      body: `
        <p><b>Log</b> \u2014 tizimning kundaligi. Hujumni aniqlashning asosiy yo\u2018li.</p>
        <h3>Qaysi loglar muhim?</h3>
        <ul>
          <li><code>/var/log/auth.log</code> \u2014 login urinishlari.</li>
          <li>Web server: <code>access.log</code>, <code>error.log</code>.</li>
          <li>Firewall va DNS loglari.</li>
        </ul>
        <h3>IOC \u2014 Indicators of Compromise</h3>
        <p>Hujum belgilari: g\u2018alati IP, ko\u2018p marta FAIL, notanish jarayon, kutilmagan tashqi ulanish.</p>
        <pre><code>grep "Failed password" auth.log | awk '{print $11}' | sort | uniq -c | sort -nr</code></pre>
        <p>Bu buyruq qaysi IP eng ko\u2018p urinib ko\u2018rganini ko\u2018rsatadi.</p>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>Kichik log faylida eng ko\u2018p FAIL qilgan IP ni toping va nechta urinish bo\u2018lganini yozing.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://tryhackme.com/module/soc-level-1" target="_blank" rel="noopener">TryHackMe SOC <span>bepul</span></a>
          <a href="https://www.splunk.com/en_us/training/free-courses/overview.html" target="_blank" rel="noopener">Splunk bepul kurslar <span>bepul</span></a>
        </div>`
    }
  ],
  quiz: [
    { q: 'OSINT nima?', options: ['Ochiq manbalardan ma\u2019lumot yig\u2018ish', 'Server buzish', 'Parol crack', 'Virus yozish'], answer: 0, explain: 'Open Source INTelligence.' },
    { q: 'Dalil uchun birinchi qadam?', options: ['Tahrirlash', 'Hash olish', 'O\u2018chirish', 'Nashr qilish'], answer: 1, explain: 'Hash dalil o\u2018zgarmaganini isbotlaydi.' },
    { q: 'IOC nimani bildiradi?', options: ['Hujum belgisi', 'Internet operator', 'Ichki obyekt', 'Shifrlash kaliti'], answer: 0, explain: 'Indicators of Compromise.' }
  ]
},

{
  id: 10, title: 'Huquq, etika, karyera', icon: '\u2696\uFE0F',
  desc: 'Qonuniy chegaralar, sertifikatlar va birinchi ish.',
  lessons: [
    {
      id: 'm10l1', title: 'Qonun va ruxsat', mins: 7,
      body: `
        <p>Bilim \u2014 qurol. Qayerda ishlatishingiz muhim.</p>
        <h3>Asosiy qoidalar</h3>
        <ul>
          <li>Ruxsatsiz kirish \u2014 ko\u2018p mamlakatlarda jinoiy javobgarlik.</li>
          <li>\u201CFaqat sinab ko\u2018rmoqchi edim\u201D \u2014 himoya emas.</li>
          <li>Scope\u2019dan chiqish \u2014 shartnomani buzish.</li>
          <li>Topilgan ma\u2019lumotni saqlash/tarqatish \u2014 alohida javobgarlik.</li>
        </ul>
        <h3>Responsible disclosure</h3>
        <ol>
          <li>Zaiflikni egasiga <b>maxfiy</b> xabar bering.</li>
          <li>Tuzatish uchun vaqt bering (odatda 90 kun).</li>
          <li>Kelishilgandan keyin e\u2019lon qiling.</li>
        </ol>
        <div class="warnbox">O\u2018zbekistonda ham \u201Caxborot texnologiyalari sohasidagi jinoyatlar\u201D bo\u2018yicha moddalar bor. \u201CEtik\u201D so\u2018zi qonun oldida himoya qilmaydi \u2014 ruxsat qiladi.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>O\u2018zingiz uchun 5 ta qoida yozing: nima qilaman, nima hech qachon qilmayman.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://www.eff.org/issues/coders/vulnerability-reporting-faq" target="_blank" rel="noopener">EFF \u2014 disclosure FAQ <span>bepul</span></a>
          <a href="https://www.cisa.gov/vulnerability-disclosure-policy-template" target="_blank" rel="noopener">CISA \u2014 disclosure shabloni <span>bepul</span></a>
        </div>`
    },
    {
      id: 'm10l2', title: 'Sertifikatlar va bepul yo\u2018l', mins: 7,
      body: `
        <p>Sertifikat \u2014 bilimning tasdig\u2018i, lekin yagona yo\u2018l emas. Amaliy ko\u2018nikma muhimroq.</p>
        <h3>Boshlang\u2018ich</h3>
        <ul>
          <li><b>CompTIA Security+</b> \u2014 asosiy, tanilgan (pullik imtihon).</li>
          <li><b>Google Cybersecurity Certificate</b> \u2014 Coursera, moliyaviy yordam bor.</li>
          <li><b>Cisco CyberOps Associate</b> \u2014 NetAcad orqali.</li>
        </ul>
        <h3>O\u2018rta / amaliy</h3>
        <ul>
          <li><b>eJPT</b> \u2014 amaliy, arzonroq.</li>
          <li><b>OSCP</b> \u2014 mashhur, qiyin va qimmat.</li>
          <li><b>PortSwigger Certified</b> \u2014 web yo\u2018nalishi.</li>
        </ul>
        <h3>Bepul alternativalar</h3>
        <p>TryHackMe yo\u2018llari, Hack The Box Academy (bepul modullar), PortSwigger Academy sertifikatlari, Cisco NetAcad \u2014 bular portfoliosi uchun yetarli.</p>
        <div class="note">Ish beruvchi \u201Csertifikat bormi?\u201D dan ko\u2018ra \u201Cnima qila olasiz?\u201D deb so\u2018raydi.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>O\u2018zingizga mos 1 ta bepul yo\u2018nalish tanlang va 30 kunlik reja tuzing.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://academy.hackthebox.com" target="_blank" rel="noopener">HTB Academy <span>bepul modullar</span></a>
          <a href="https://portswigger.net/web-security/certification" target="_blank" rel="noopener">PortSwigger sertifikat <span>ma\u2019lumot</span></a>
        </div>`
    },
    {
      id: 'm10l3', title: 'Portfolio va birinchi ish', mins: 7,
      body: `
        <p>Ish topishda 3 narsa hal qiladi: <b>portfolio</b>, <b>tarmoq</b>, <b>amaliy suhbat</b>.</p>
        <h3>Portfolio</h3>
        <ul>
          <li>GitHub \u2014 3-5 ta toza loyiha (skript, writeup, lab).</li>
          <li>Blog/Telegram \u2014 o\u2018rgangan narsangizni yozing.</li>
          <li>CTF natijalari \u2014 picoCTF, TryHackMe reytingi.</li>
          <li>Writeup\u2019lar \u2014 muammoni qanday hal qilganingiz.</li>
        </ul>
        <h3>Birinchi ish yo\u2018nalishlari</h3>
        <p>SOC analyst (L1), IT support, junior pentester, helpdesk \u2014 ko\u2018pincha shu yerdan boshlanadi.</p>
        <h3>Suhbatda nima so\u2018raladi</h3>
        <ul>
          <li>Tarmoq asoslari (TCP/IP, DNS).</li>
          <li>Linux buyruqlari.</li>
          <li>OWASP Top 10 \u2014 tushuntirib bering.</li>
          <li>\u201CBu logda nima g\u2018alati?\u201D kabi amaliy savollar.</li>
        </ul>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>GitHub\u2019da bitta repo yarating: \u201Ccyber-journey\u201D. Har hafta o\u2018rgangan 3 narsani yozib boring.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://github.com" target="_blank" rel="noopener">GitHub <span>bepul</span></a>
          <a href="https://www.linkedin.com" target="_blank" rel="noopener">LinkedIn \u2014 tarmoq <span>bepul</span></a>
        </div>`
    }
  ],
  quiz: [
    { q: 'Ruxsatsiz tekshiruv qanday baholanadi?', options: ['Bepul xizmat', 'Jinoyat', 'O\u2018quv mashqi', 'Normal holat'], answer: 1, explain: 'Ruxsat \u2014 yagona qonuniy asos.' },
    { q: 'Responsible disclosure\u2019da birinchi qadam?', options: ['Hammaga e\u2019lon qilish', 'Egasiga maxfiy xabar berish', 'Exploit sotish', 'Hech kimga aytmaslik'], answer: 1, explain: 'Avval egasi, keyin kelishilgan e\u2019lon.' },
    { q: 'Ish beruvchi uchun eng muhim narsa?', options: ['Sertifikatlar soni', 'Amaliy ko\u2018nikma va portfolio', 'Kompyuter narxi', 'Til bilish darajasi'], answer: 1, explain: 'Amaliyot va portfolio hal qiladi.' }
  ]
}

]);
