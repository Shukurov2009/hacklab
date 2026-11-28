/* CYBERKURS — 1-qism: 0-3 modullar */
window.MODULES = (window.MODULES || []).concat([

{
  id: 0, title: 'Boshlash', icon: '\uD83D\uDE80',
  desc: 'Xavfsizlik nima, qaysi yo\u2018nalishlar bor va qanday xavfsiz mashq qilish kerak.',
  lessons: [
    {
      id: 'm0l1', title: 'Kiberxavfsizlik nima?', mins: 6,
      body: `
        <p><b>Kiberxavfsizlik</b> \u2014 ma\u2019lumot va tizimlarni ruxsatsiz kirish, o\u2018zgartirish yoki yo\u2018qotishdan himoya qilish. Bu faqat \u201Cxakerlar\u201D haqida emas: bu <b>uchta</b> asosiy tamoyil haqida.</p>
        <h3>CIA uchligi</h3>
        <ul>
          <li><b>Confidentiality (maxfiylik)</b> \u2014 ma\u2019lumotni faqat ruxsat etilganlar ko\u2018radi. Masalan, shifrlash.</li>
          <li><b>Integrity (butunlik)</b> \u2014 ma\u2019lumot o\u2018zgartirilmagan. Masalan, hash va imzolar.</li>
          <li><b>Availability (mavjudlik)</b> \u2014 tizim kerak paytda ishlaydi. Masalan, DDoS\u2019ga qarshi himoya.</li>
        </ul>
        <p>Har qanday himoya chorasi shu uchtadan biriga xizmat qiladi. Zaiflik \u2014 shu tamoyillardan birini buzish yo\u2018li.</p>
        <h3>\u201CShapkalar\u201D</h3>
        <ul>
          <li><b>White hat</b> \u2014 ruxsat bilan, qonuniy, topilganini egasiga aytadi.</li>
          <li><b>Black hat</b> \u2014 ruxsatsiz, foyda yoki zarar uchun.</li>
          <li><b>Grey hat</b> \u2014 ruxsatsiz, lekin zarar ko\u2018zlamaydi. Baribir qonuniy emas.</li>
        </ul>
        <div class="warnbox">Muhim: \u201Cbilim uchun\u201D deb birovning tizimiga ruxsatsiz kirmoq ham jinoyat. Biz faqat o\u2018z laboratoriyamizda yoki ruxsat berilgan platformalarda mashq qilamiz.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>O\u2018zingiz ishlatadigan bitta xizmatni tanlang (masalan, Telegram). Uning maxfiylik, butunlik va mavjudlikka qanday ta\u2019sir qilishini 3 ta misolda yozib ko\u2018ring.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://www.cisa.gov/cybersecurity-basics" target="_blank" rel="noopener">CISA \u2014 Cybersecurity Basics <span>rasmiy, bepul</span></a>
          <a href="https://www.cyber.gov.au/learn-basics" target="_blank" rel="noopener">Australian Cyber Security Centre \u2014 Basics <span>bepul</span></a>
        </div>`
    },
    {
      id: 'm0l2', title: 'Yo\u2018l xaritasi: qaysi yo\u2018nalish?', mins: 7,
      body: `
        <p>Kiberxavfsizlik bitta kasb emas \u2014 bu 10 dan ortiq yo\u2018nalish. Boshlashda 3 tasini bilish kifoya:</p>
        <h3>1. Blue Team (himoya / SOC)</h3>
        <p>Tizimlarni himoya qiladi, loglarni kuzatadi, hujumni aniqlaydi. Kirish uchun eng oson yo\u2018nalish. Kerak: tarmoq, Linux, log tahlili, SIEM.</p>
        <h3>2. Red Team / Pentest (hujum simulyatsiyasi)</h3>
        <p>Ruxsat bilan zaiflik qidiradi. Kerak: tarmoq, web, Linux, skript yozish, metodologiya. Ko\u2018proq tajriba talab qiladi.</p>
        <h3>3. GRC (siyosat, audit, muvofiqlik)</h3>
        <p>Qoidalar, standartlar, xavf tahlili. Kamroq kod, ko\u2018proq hujjat va muloqot.</p>
        <h3>6 oylik reja (kuniga 1\u20132 soat)</h3>
        <pre><code>1-2 oy : kompyuter + Linux + tarmoq asoslari
3-4 oy : web qanday ishlaydi + Python asoslari
5-oy   : kriptografiya asoslari + OWASP Top 10
6-oy   : amaliy laboratoriyalar + portfolio + CTF</code></pre>
        <div class="note">Muhim printsip: <b>chuqurlik kenglikdan muhim</b>. 10 ta mavzuni yuzaki bilgandan, 3 tasini yaxshi bilgan ma\u2019qul.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>Yuqoridagi 3 yo\u2018nalishdan birini tanlang va nima uchun aynan shu ekanini 3 jumlada yozing. Tanlov keyin o\u2018zgarishi mumkin \u2014 bu normal.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://www.cyberseek.org/pathway.html" target="_blank" rel="noopener">CyberSeek \u2014 karyera yo\u2018llari xaritasi <span>bepul</span></a>
          <a href="https://tryhackme.com/paths" target="_blank" rel="noopener">TryHackMe \u2014 yo\u2018nalish bo\u2018yicha yo\u2018llar <span>boshlang\u2018ichlari bepul</span></a>
        </div>`
    },
    {
      id: 'm0l3', title: 'Xavfsiz laboratoriya qurish', mins: 8,
      body: `
        <p>Mashq qilish uchun <b>hech qachon</b> o\u2018zingizga tegishli bo\u2018lmagan tizimdan foydalanmang. Buning uchun 3 xavfsiz variant bor:</p>
        <h3>1. Virtual mashina (VM)</h3>
        <p>Kompyuteringiz ichida alohida \u201Ckompyuter\u201D. VirtualBox yoki VMware bepul. Ichiga Kali Linux yoki Ubuntu o\u2018rnatasiz. Xato qilsangiz \u2014 snapshot bilan qayta tiklaysiz.</p>
        <pre><code>VirtualBox (bepul): virtualbox.org
Kali Linux (bepul): kali.org/get-kali
Ubuntu (bepul): ubuntu.com/download</code></pre>
        <h3>2. Onlayn laboratoriyalar</h3>
        <p>Hech narsa o\u2018rnatmasdan brauzerda mashq qilasiz. TryHackMe va PortSwigger Academy \u2014 boshlash uchun eng yaxshi.</p>
        <h3>3. CTF platformalari</h3>
        <p>O\u2018yin ko\u2018rinishidagi topshiriqlar. picoCTF \u2014 mutlaqo bepul va boshlang\u2018ichlar uchun.</p>
        <div class="warnbox">Qoida: VM\u2019ni \u201Cbridged\u201D emas, \u201CNAT\u201D yoki \u201CHost-only\u201D rejimda ishlating \u2014 shunda uy tarmog\u2018ingizga ta\u2019sir qilmaydi.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>TryHackMe\u2019da bepul akkaunt oching va \u201CIntro to Cyber Security\u201D xonasini tugating. Bu bugungi eng muhim qadam.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://tryhackme.com" target="_blank" rel="noopener">TryHackMe <span>bepul reja</span></a>
          <a href="https://picoctf.org" target="_blank" rel="noopener">picoCTF <span>to\u2018liq bepul</span></a>
          <a href="https://www.virtualbox.org" target="_blank" rel="noopener">VirtualBox <span>bepul</span></a>
        </div>`
    }
  ],
  quiz: [
    { q: 'CIA uchligidagi \u201CI\u201D nimani anglatadi?', options: ['Internet', 'Integrity (butunlik)', 'Identity', 'Isolation'], answer: 1, explain: 'Integrity \u2014 ma\u2019lumot o\u2018zgartirilmaganligi. Hash va imzolar shuni ta\u2019minlaydi.' },
    { q: 'Qaysi yo\u2018nalish kirish uchun odatda eng oson?', options: ['Red Team', 'Blue Team / SOC', 'Malware tahlili', 'Exploit yozish'], answer: 1, explain: 'Blue Team ko\u2018proq kuzatish va tahlilga asoslanadi, dasturlash talabi pastroq.' },
    { q: 'Mashq qilish uchun eng xavfsiz joy qaysi?', options: ['Tanishning sayti', 'O\u2018z VM yoki ruxsat berilgan platforma', 'Istalgan sayt, agar \u201Csinov\u201D bo\u2018lsa', 'Maktab serveri'], answer: 1, explain: 'Faqat o\u2018z laboratoriyangiz yoki yozma ruxsat berilgan tizim. Boshqasi \u2014 jinoyat.' },
    { q: 'VirtualBox\u2019da VM qaysi rejimda uy tarmog\u2018iga xavfsiz?', options: ['Bridged', 'NAT yoki Host-only', 'Promiscuous', 'Public'], answer: 1, explain: 'NAT/Host-only VM\u2019ni tashqi tarmoqdan ajratadi.' }
  ]
},

{
  id: 1, title: 'Kompyuter va OS', icon: '\uD83D\uDCBB',
  desc: 'Kompyuter qanday ishlaydi, operatsion tizim nima qiladi, virtualizatsiya.',
  lessons: [
    {
      id: 'm1l1', title: 'Kompyuter qanday ishlaydi', mins: 6,
      body: `
        <p>Xavfsizlikni tushunish uchun avval mashina tilini bilish kerak. Uchta asosiy qism:</p>
        <ul>
          <li><b>CPU</b> \u2014 hisoblaydi. Ko\u2018rsatmalarni bajaradi.</li>
          <li><b>RAM</b> \u2014 vaqtinchalik xotira. Elektr o\u2018chsa \u2014 yo\u2018qoladi.</li>
          <li><b>Disk</b> \u2014 doimiy xotira. Fayllar shu yerda.</li>
        </ul>
        <h3>Bit va bayt</h3>
        <p>Kompyuter faqat 0 va 1 ni tushunadi. Bitta 0/1 \u2014 <b>bit</b>. 8 bit \u2014 <b>bayt</b>. Bitta harf odatda 1 bayt.</p>
        <pre><code>A harfi  = 65 (o'nlik) = 0x41 (hex) = 01000001 (binary)
0x41 kabi yozuv \u2014 hexadecimal: 16 lik sanoq tizimi.</code></pre>
        <p>Nega bu muhim? Chunki fayllar, tarmoq paketlari, parol hash\u2019lari \u2014 hammasi shu ko\u2018rinishda. Hexdump\u2019ni o\u2018qiy olish keyin kerak bo\u2018ladi.</p>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>Quyidagini hisoblang: 255 soni hex\u2019da qanday yoziladi? Va 0xFF nechchi? (Javob: FF va 255.)</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://cs50.harvard.edu/x/" target="_blank" rel="noopener">CS50 \u2014 kompyuter asoslari <span>bepul</span></a>
          <a href="https://www.youtube.com/watch?v=1GSjbWt0c9M" target="_blank" rel="noopener">Crash Course Computer Science <span>bepul video</span></a>
        </div>`
    },
    {
      id: 'm1l2', title: 'Operatsion tizim nima qiladi', mins: 7,
      body: `
        <p><b>OS</b> \u2014 apparat va dasturlar orasidagi vositachi. U resurslarni taqsimlaydi va tartibni saqlaydi.</p>
        <h3>Kernel va user space</h3>
        <ul>
          <li><b>Kernel</b> \u2014 eng yuqori huquqli qism. Xotira, jarayonlar, qurilmalarni boshqaradi.</li>
          <li><b>User space</b> \u2014 oddiy dasturlar. Ular to\u2018g\u2018ridan-to\u2018g\u2018ri apparatga tegmaydi, kernel orqali so\u2018raydi.</li>
        </ul>
        <p>Shu ajratish \u2014 xavfsizlikning asosi. Dastur buzilsa ham butun tizim yiqilmasligi kerak.</p>
        <h3>Jarayon (process)</h3>
        <p>Ishlayotgan dastur \u2014 jarayon. Har birining <b>PID</b> (raqami), huquqlari va xotirasi bor.</p>
        <h3>Fayl tizimi va ruxsatlar</h3>
        <p>Linux\u2019da hamma narsa fayl: qurilmalar ham, sozlamalar ham. Har faylning egasi va ruxsatlari bor: <code>rwx</code> (o\u2018qish/yozish/bajarish).</p>
        <div class="note">Ko\u2018p zaifliklar aynan <b>noto\u2018g\u2018ri ruxsatlar</b>dan tug\u2018iladi: masalan, oddiy foydalanuvchi o\u2018zgartira oladigan faylni root bajarishi.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>Windows\u2019da <code>tasklist</code> buyrug\u2019ini ishga tushiring va 3 ta jarayonni topib, ular nima ish qilishini yozing.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://linuxjourney.com" target="_blank" rel="noopener">Linux Journey <span>bepul</span></a>
          <a href="https://www.geeksforgeeks.org/operating-system-introduction/" target="_blank" rel="noopener">OS asoslari <span>bepul maqola</span></a>
        </div>`
    },
    {
      id: 'm1l3', title: 'Virtualizatsiya', mins: 6,
      body: `
        <p><b>Virtual mashina (VM)</b> \u2014 kompyuteringiz ichida ishlaydigan alohida kompyuter. Uning o\u2018z diski, xotirasi va tarmog\u2018i bor, lekin u aslida bitta fayl.</p>
        <h3>Nega kerak?</h3>
        <ul>
          <li><b>Xavfsizlik</b> \u2014 virus yoki xato faqat VM\u2019ga ta\u2019sir qiladi.</li>
          <li><b>Snapshot</b> \u2014 istalgan payt \u201Corqaga qaytish\u201D tugmasi.</li>
          <li><b>Turli tizimlar</b> \u2014 bitta kompyuterda Linux, Windows, Kali.</li>
        </ul>
        <h3>Asosiy sozlamalar</h3>
        <pre><code>RAM     : 2-4 GB (asosiy tizimga ham joy qoldiring)
Disk    : 20-40 GB (dynamic \u2014 haqiqiy joy egallamaydi)
Network : NAT (eng xavfsiz boshlang'ich tanlov)
Snapshot: muhim o'zgarishdan oldin oling</code></pre>
        <div class="warnbox">Agar kompyuteringizda 8 GB dan kam RAM bo\u2018lsa \u2014 VM o\u2018rniga onlayn laboratoriyalardan (TryHackMe) foydalaning.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>VirtualBox o\u2018rnating, Ubuntu VM yarating va snapshot oling. Keyin VM\u2019ni o\u2018chirib, snapshotdan qayta tiklab ko\u2018ring.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://www.virtualbox.org/manual/" target="_blank" rel="noopener">VirtualBox qo\u2018llanmasi <span>bepul</span></a>
          <a href="https://ubuntu.com/tutorials/how-to-run-ubuntu-desktop-on-a-virtual-machine-using-virtualbox" target="_blank" rel="noopener">Ubuntu VM qo\u2018llanmasi <span>bepul</span></a>
        </div>`
    }
  ],
  quiz: [
    { q: '8 bit nimaga teng?', options: ['1 bayt', '1 kilobayt', '1 megabayt', '1 bit'], answer: 0, explain: '8 bit = 1 bayt. Bitta ASCII harf odatda 1 bayt.' },
    { q: 'Kernel nima qiladi?', options: ['Faqat brauzerni ochadi', 'Apparat va dasturlar orasida vositachi bo\u2018ladi', 'Faqat fayllarni saqlaydi', 'Tarmoqni o\u2018chirradi'], answer: 1, explain: 'Kernel xotira, jarayon va qurilmalarni boshqaradi.' },
    { q: 'Snapshot nima uchun kerak?', options: ['Tezroq internet uchun', 'VM holatini saqlab, keyin qaytish uchun', 'Parolni saqlash uchun', 'Diskni kattalashtirish uchun'], answer: 1, explain: 'Snapshot \u2014 VM\u2019ning ma\u2019lum paytdagi nusxasi; xato bo\u2018lsa qaytasiz.' },
    { q: 'Linux\u2019da rwx nimani bildiradi?', options: ['read/write/execute', 'root/wheel/xen', 'run/web/xml', 'reset/write/exit'], answer: 0, explain: 'O\u2018qish, yozish, bajarish \u2014 fayl ruxsatlarining uchta biti.' }
  ]
},

{
  id: 2, title: 'Linux asoslari', icon: '\uD83D\uDC27',
  desc: 'Terminal, fayllar, ruxsatlar, jarayonlar \u2014 kiberxavfsizlikning ish tili.',
  lessons: [
    {
      id: 'm2l1', title: 'Terminal va fayl tizimi', mins: 8,
      body: `
        <p>Kiberxavfsizlikda 90% ish terminalda bo\u2018ladi. Qo\u2018rqmang \u2014 10 ta buyruq bilan boshlaymiz.</p>
        <pre><code>pwd            # qaysi papkadaman?
ls             # papkadagi fayllar
ls -la         # yashirin fayllar + ruxsatlar bilan
cd /etc        # papkaga o'tish
cd ..          # bir yuqoriga
cat file.txt   # faylni o'qish
less file.txt  # katta faylni sahifalab o'qish
head -n 5 f    # birinchi 5 qator
tail -f log    # oxirgi qatorlar, jonli kuzatish
man ls         # buyruq qo'llanmasi</code></pre>
        <h3>Muhim papkalar</h3>
        <ul>
          <li><code>/etc</code> \u2014 sozlamalar (masalan, <code>/etc/passwd</code>).</li>
          <li><code>/var/log</code> \u2014 loglar.</li>
          <li><code>/home</code> \u2014 foydalanuvchi fayllari.</li>
          <li><code>/tmp</code> \u2014 vaqtinchalik; ko\u2018p hujumlar shu yerga yozadi.</li>
          <li><code>/root</code> \u2014 admin uyi.</li>
        </ul>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>Terminalda <code>/etc/passwd</code> faylini o\u2018qing. Unda nechta foydalanuvchi bor va oxirgi ustun nima?</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://overthewire.org/wargames/bandit/" target="_blank" rel="noopener">OverTheWire Bandit <span>bepul, 34 daraja</span></a>
          <a href="https://linuxjourney.com/lesson/the-shell" target="_blank" rel="noopener">Linux Journey <span>bepul</span></a>
        </div>`
    },
    {
      id: 'm2l2', title: 'Ruxsatlar va sudo', mins: 7,
      body: `
        <p>Har faylning ruxsatlari uch guruhga bo\u2018linadi: <b>egasi</b>, <b>guruh</b>, <b>boshqalar</b>. Har birida <code>r</code> (4), <code>w</code> (2), <code>x</code> (1).</p>
        <pre><code>ls -l
-rwxr-xr--  1 ali dev 1234 Nov 1  script.sh
# egasi: rwx (7)  guruh: r-x (5)  boshqalar: r-- (4)

chmod 755 script.sh   # rwxr-xr-x
chmod +x script.sh    # faqat bajarish huquqi qo'shish
chown ali:dev file    # egasini o'zgartirish (root kerak)</code></pre>
        <h3>sudo</h3>
        <p><code>sudo</code> \u2014 buyruqni <b>root</b> huquqi bilan bajarish. <code>sudo -l</code> sizga ruxsat berilgan buyruqlarni ko\u2018rsatadi.</p>
        <div class="warnbox">SUID bit (<code>chmod u+s</code>) \u2014 faylni egasining huquqi bilan bajaradi. Noto\u2018g\u2018ri qo\u2018yilgan SUID \u2014 Linux\u2019da eng ko\u2018p uchraydigan huquq oshirish (privesc) sababi.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div><code>ls -l /etc/shadow</code> ni sinab ko\u2018ring \u2014 ruxsat rad etiladi. Nega? Javobni izohlang.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://linuxjourney.com/lesson/file-permissions" target="_blank" rel="noopener">Linux Journey \u2014 Permissions <span>bepul</span></a>
          <a href="https://gtfobins.github.io" target="_blank" rel="noopener">GTFOBins <span>privesc ma\u2019lumotnomasi</span></a>
        </div>`
    },
    {
      id: 'm2l3', title: 'Jarayonlar va xizmatlar', mins: 6,
      body: `
        <p>Har ishlayotgan dastur \u2014 jarayon. Ularni ko\u2018rish va boshqarish muhim.</p>
        <pre><code>ps aux          # barcha jarayonlar
top             # jonli resurs kuzatuvi (htop yaxshiroq)
ps aux | grep ssh
kill 1234       # PID bo'yicha to'xtatish
kill -9 1234    # majburan
systemctl status ssh     # xizmat holati
systemctl start|stop|restart ssh
journalctl -u ssh -n 50  # xizmat loglari</code></pre>
        <h3>Nega muhim?</h3>
        <p>Hujumchi ko\u2018pincha <b>orqa eshik</b> (backdoor) \u2014 notanish jarayon yoki xizmat qoldiradi. <code>ps</code>, <code>ss</code>, <code>systemctl</code> \u2014 uni topishning birinchi qurollari.</p>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>VM\u2019da <code>ps aux --sort=-%cpu | head</code> ishlatib, eng ko\u2018p CPU yeyayotgan 3 jarayonni aniqlang.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://www.digitalocean.com/community/tutorials/how-to-use-systemctl-to-manage-systemd-services-and-units" target="_blank" rel="noopener">systemctl qo\u2018llanmasi <span>bepul</span></a>
        </div>`
    },
    {
      id: 'm2l4', title: 'Matn, qidiruv va quvurlar', mins: 8,
      body: `
        <p>Linux\u2019ning kuchi \u2014 kichik buyruqlarni <b>quvur</b> (<code>|</code>) bilan ulash.</p>
        <pre><code>cat access.log | grep "404" | wc -l
# 404 xatolari nechta?

grep -i "failed" /var/log/auth.log
find / -name "*.conf" 2>/dev/null
find /home -perm -4000 2>/dev/null   # SUID fayllar
cut -d: -f1 /etc/passwd              # faqat username
sort | uniq -c | sort -nr            # eng ko'p takrorlangan</code></pre>
        <h3>Yo\u2018naltirish</h3>
        <pre><code>command > file.txt    # yozish (ustiga)
command >> file.txt   # qo'shish
command 2> error.txt  # xatolarni alohida
command 2>/dev/null   # xatolarni yashirish</code></pre>
        <h3>SSH</h3>
        <pre><code>ssh user@192.168.1.10
scp file user@host:/tmp/</code></pre>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>Berilgan log faylida nechta \u201CFAIL\u201D qatori borligini bitta quvur bilan hisoblang.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://ryanstutorials.net/linuxtutorial/" target="_blank" rel="noopener">Linux Tutorial <span>bepul</span></a>
          <a href="https://explainshell.com" target="_blank" rel="noopener">ExplainShell \u2014 buyruqni tushuntiradi <span>bepul</span></a>
        </div>`
    }
  ],
  quiz: [
    { q: 'Qaysi buyruq yashirin fayllarni ham ko\u2018rsatadi?', options: ['ls', 'ls -la', 'cd', 'pwd'], answer: 1, explain: '-a yashirin fayllarni, -l batafsil ma\u2019lumotni ko\u2018rsatadi.' },
    { q: 'chmod 755 nimani beradi?', options: ['rwxr-xr-x', 'rw-rw-rw-', 'rwxrwxrwx', 'r--r--r--'], answer: 0, explain: '7=rwx, 5=r-x, 5=r-x.' },
    { q: 'Quvur (|) nima qiladi?', options: ['Faylni o\u2018chiradi', 'Chap buyruq chiqishini o\u2018ng buyruqqa uzatadi', 'Tarmoqqa ulanadi', 'Faylni shifrlaydi'], answer: 1, explain: 'Pipeline: bir buyruq natijasi ikkinchisiga kirish bo\u2018ladi.' },
    { q: 'SUID bit nima qiladi?', options: ['Faylni tezlashtiradi', 'Faylni egasining huquqi bilan bajaradi', 'Faylni shifrlaydi', 'Faylni yashiradi'], answer: 1, explain: 'SUID noto\u2018g\u2018ri sozlansa, huquq oshirish yo\u2018li bo\u2018lishi mumkin.' }
  ]
},

{
  id: 3, title: 'Tarmoq asoslari', icon: '\uD83C\uDF10',
  desc: 'IP, TCP/UDP, DNS, HTTP \u2014 internet qanday ishlaydi.',
  lessons: [
    {
      id: 'm3l1', title: 'IP manzillar va subnet', mins: 8,
      body: `
        <p><b>IP manzil</b> \u2014 tarmoqdagi qurilmaning manzili. IPv4 \u2014 4 ta son: <code>192.168.1.10</code>.</p>
        <h3>Shaxsiy (private) diapazonlar</h3>
        <pre><code>10.0.0.0/8        (10.0.0.0 - 10.255.255.255)
172.16.0.0/12     (172.16.0.0 - 172.31.255.255)
192.168.0.0/16    (192.168.0.0 - 192.168.255.255)</code></pre>
        <p>Bu manzillar internetda ko\u2018rinmaydi \u2014 router <b>NAT</b> orqali ularni bitta tashqi IP ga aylantiradi.</p>
        <h3>Subnet mask</h3>
        <p><code>/24</code> \u2014 birinchi 24 bit tarmoqni bildiradi. Demak 256 ta manzil, ulardan 254 tasi qurilmaga.</p>
        <pre><code>192.168.1.0/24   -> 192.168.1.1 ... 192.168.1.254</code></pre>
        <div class="note">Scan qilishdan oldin <b>qaysi diapazon sizniki</b> ekanini aniqlang. Faqat o\u2018z tarmog\u2018ingizni tekshiring.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>Uy Wi-Fi\u2019ingizdagi qurilmalaringiz IP manzillarini ko\u2018ring (<code>ipconfig</code>). Ular qaysi private diapazonda?</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://www.cloudflare.com/learning/network-layer/what-is-a-subnet/" target="_blank" rel="noopener">Cloudflare \u2014 Subnet <span>bepul</span></a>
          <a href="https://www.subnet-calculator.com" target="_blank" rel="noopener">Subnet calculator <span>bepul</span></a>
        </div>`
    },
    {
      id: 'm3l2', title: 'TCP, UDP va portlar', mins: 8,
      body: `
        <p>IP faqat manzil beradi. Ma\u2019lumotni yetkazish uchun <b>transport</b> protokoli kerak.</p>
        <h3>TCP \u2014 ishonchli</h3>
        <p>Ulanish o\u2018rnatiladi (3-way handshake): <code>SYN \u2192 SYN-ACK \u2192 ACK</code>. Har paket tasdiqlanadi. Veb, SSH, email \u2014 TCP.</p>
        <h3>UDP \u2014 tez</h3>
        <p>Tasdiq yo\u2018q. Video, o\u2018yin, DNS \u2014 UDP. Yo\u2018qolgan paket qayta yuborilmaydi.</p>
        <h3>Portlar</h3>
        <pre><code>21 FTP      22 SSH      23 Telnet    25 SMTP
53 DNS      80 HTTP     110 POP3     143 IMAP
443 HTTPS   445 SMB     3306 MySQL   3389 RDP
8080 HTTP-alt</code></pre>
        <p>Bitta IP da 65535 ta port bor. <b>Ochiq port</b> \u2014 ishlayotgan xizmat. Scanning aynan shuni qidiradi.</p>
        <pre><code>ss -tulpn        # Linux: tinglayotgan portlar
netstat -ano     # Windows
nmap -sV host    # faqat ruxsat bilan!</code></pre>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>O\u2018z kompyuteringizda <code>netstat -ano</code> ishlatib, 443 portda nima tinglayotganini toping.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://www.cloudflare.com/learning/ddos/glossary/tcp-ip/" target="_blank" rel="noopener">Cloudflare \u2014 TCP/IP <span>bepul</span></a>
          <a href="https://nmap.org/book/man.html" target="_blank" rel="noopener">Nmap qo\u2018llanmasi <span>bepul</span></a>
        </div>`
    },
    {
      id: 'm3l3', title: 'DNS va HTTP', mins: 8,
      body: `
        <h3>DNS \u2014 internetning telefon kitobi</h3>
        <p>Brauzerga <code>google.com</code> yozasiz. DNS uni IP ga aylantiradi: <code>142.250.x.x</code>.</p>
        <pre><code>dig google.com            # to'liq javob
nslookup google.com       # Windows/Linux
dig +short google.com     # faqat IP</code></pre>
        <h3>HTTP so\u2018rov</h3>
        <pre><code>GET /login HTTP/1.1
Host: example.com
User-Agent: Mozilla/5.0
Cookie: session=abc123</code></pre>
        <p>Javob: status kodi + sarlavhalar + tana.</p>
        <pre><code>200 OK        301/302 redirect   403 forbidden
401 unauthorized   404 not found   500 server error</code></pre>
        <h3>Nega muhim?</h3>
        <p>Web zaifliklarining aksariyati \u2014 so\u2018rov ichidagi ma\u2019lumot bilan o\u2018ynash: parametrlar, cookie, sarlavhalar. HTTP\u2019ni tushunmasdan web xavfsizligini tushunib bo\u2018lmaydi.</p>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>Brauzerda <b>F12 \u2192 Network</b> oching, sahifani yangilang va bitta so\u2018rovning status kodi, metod va sarlavhalarini o\u2018qing.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP" target="_blank" rel="noopener">MDN \u2014 HTTP <span>bepul</span></a>
          <a href="https://www.cloudflare.com/learning/dns/what-is-dns/" target="_blank" rel="noopener">Cloudflare \u2014 DNS <span>bepul</span></a>
        </div>`
    },
    {
      id: 'm3l4', title: 'Tarmoq diagnostikasi', mins: 7,
      body: `
        <p>Muammoni topish \u2014 xavfsizlikning yarmi. Asosiy vositalar:</p>
        <pre><code>ping 8.8.8.8            # ulanish bormi?
tracert google.com      # yo'l (Windows)
traceroute google.com   # Linux
curl -I https://site   # faqat sarlavhalar
curl -v https://site   # to'liq jarayon
tcpdump -i eth0 -n     # paketlarni ushlash (root)
wireshark              # GUI tahlil</code></pre>
        <h3>Wireshark nima beradi?</h3>
        <p>Har bir paketni ko\u2018rasiz: kim, qayerga, nima yubordi. Shifrlanmagan trafik (HTTP, FTP, Telnet) \u2014 ochiq matn. Shu sabab HTTPS majburiy.</p>
        <div class="note">O\u2018z tarmog\u2018ingizdagi trafikni tahlil qilish \u2014 normal o\u2018rganish. Boshqalarniki \u2014 ruxsat kerak.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div><code>tracert 8.8.8.8</code> ishlatib, nechta router o\u2018tishini yozing. Har bir qadam nima?</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://www.wireshark.org/docs/" target="_blank" rel="noopener">Wireshark hujjatlari <span>bepul</span></a>
          <a href="https://www.cisco.com/c/en/us/training-events/training-certifications/training/networking-academy.html" target="_blank" rel="noopener">Cisco NetAcad <span>bepul kurslar</span></a>
        </div>`
    }
  ],
  quiz: [
    { q: 'Qaysi manzil private diapazonda?', options: ['8.8.8.8', '192.168.1.5', '1.1.1.1', '142.250.1.1'], answer: 1, explain: '192.168.x.x \u2014 private diapazon, internetda yo\u2018naltirilmaydi.' },
    { q: 'TCP ulanish qanday boshlanadi?', options: ['ACK \u2192 SYN', 'SYN \u2192 SYN-ACK \u2192 ACK', 'GET \u2192 POST', 'PING \u2192 PONG'], answer: 1, explain: 'Bu 3-way handshake deb ataladi.' },
    { q: 'HTTPS qaysi portda ishlaydi?', options: ['80', '443', '22', '53'], answer: 1, explain: '443 \u2014 HTTPS, 80 \u2014 HTTP.' },
    { q: 'DNS nima qiladi?', options: ['Fayl saqlaydi', 'Domenni IP ga aylantiradi', 'Parolni shifrlaydi', 'Portni ochadi'], answer: 1, explain: 'DNS \u2014 domen nomini IP manzilga aylantiruvchi tizim.' }
  ]
}

]);
