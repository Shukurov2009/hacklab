/* CYBERKURS — 2-qism: 4-7 modullar */
window.MODULES = (window.MODULES || []).concat([

{
  id: 4, title: 'Web qanday ishlaydi', icon: '\uD83C\uDF10',
  desc: 'Brauzer, server, HTML, JavaScript, API va ma\u2019lumotlar bazasi.',
  lessons: [
    {
      id: 'm4l1', title: 'Client \u2014 server modeli', mins: 7,
      body: `
        <p>Veb \u2014 ikki tomon suhbati. <b>Client</b> (brauzer) so\u2018raydi, <b>server</b> javob beradi.</p>
        <pre><code>Brauzer  --GET /index.html-->  Server
Brauzer  <--200 OK + HTML-----  Server</code></pre>
        <h3>Asosiy qatlamlar</h3>
        <ul>
          <li><b>Frontend</b> \u2014 brauzerda ishlaydi: HTML, CSS, JavaScript.</li>
          <li><b>Backend</b> \u2014 serverda ishlaydi: Python, PHP, Node.js, Java.</li>
          <li><b>Ma\u2019lumotlar bazasi</b> \u2014 ma\u2019lumot saqlanadi: MySQL, PostgreSQL.</li>
        </ul>
        <p>Xavfsizlik nuqtai nazaridan: <b>client\u2019ga hech qachon ishonmang</b>. Foydalanuvchi brauzerdagi kodni o\u2018zgartira oladi, shuning uchun barcha tekshiruv serverda bo\u2018lishi shart.</p>
        <div class="note">Mashhur xato: \u201Cparolni JavaScript\u2019da tekshiramiz\u201D. Bu himoya emas \u2014 JS\u2019ni o\u2018chirib yuborish kifoya.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>F12 \u2192 Network\u2019da bitta sahifa yuklanishida nechta so\u2018rov ketishini sanang. Qaysi biri HTML, qaysi biri rasm?</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://developer.mozilla.org/en-US/docs/Learn" target="_blank" rel="noopener">MDN \u2014 Web\u2019ni o\u2018rganish <span>bepul</span></a>
          <a href="https://www.freecodecamp.org" target="_blank" rel="noopener">freeCodeCamp <span>to\u2018liq bepul</span></a>
        </div>`
    },
    {
      id: 'm4l2', title: 'HTML va formalar', mins: 7,
      body: `
        <p><b>HTML</b> \u2014 sahifa skeleti. Teglar ma\u2019noni bildiradi.</p>
        <pre><code>&lt;h1&gt;Sarlavha&lt;/h1&gt;
&lt;p&gt;Matn&lt;/p&gt;
&lt;a href="https://site"&gt;havola&lt;/a&gt;
&lt;img src="rasm.png" alt="izoh"&gt;

&lt;form action="/login" method="POST"&gt;
  &lt;input name="username"&gt;
  &lt;input type="password" name="password"&gt;
  &lt;button&gt;Kirish&lt;/button&gt;
&lt;/form&gt;</code></pre>
        <h3>Nega formalar muhim?</h3>
        <p>Har bir <code>input</code> \u2014 foydalanuvchi kiritmasi. Ular serverga ketadi va u yerda qayta ishlanadi. Ko\u2018p zaifliklar aynan shu kiritmalardan boshlanadi: SQL injection, XSS, buyruq injection.</p>
        <h3>Yashirin maydonlar</h3>
        <pre><code>&lt;input type="hidden" name="price" value="100"&gt;</code></pre>
        <p>Bu qiymatni foydalanuvchi o\u2018zgartira oladi. Narxni serverda tekshirish shart \u2014 aks holda 1 so\u2018mga xarid qilish mumkin.</p>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>Oddiy login formasi yozing va F12\u2019da uning HTML\u2019ini ko\u2018rib, har bir atribut nima qilishini yozing.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://www.w3schools.com/html/" target="_blank" rel="noopener">W3Schools HTML <span>bepul</span></a>
          <a href="https://developer.mozilla.org/en-US/docs/Web/HTML" target="_blank" rel="noopener">MDN HTML <span>bepul</span></a>
        </div>`
    },
    {
      id: 'm4l3', title: 'JavaScript va DOM', mins: 8,
      body: `
        <p><b>JavaScript</b> \u2014 brauzerda ishlaydigan dasturlash tili. U sahifani jonlantiradi.</p>
        <pre><code>document.getElementById('demo').textContent = 'Salom';
document.querySelector('.btn').addEventListener('click', () =&gt; {
  alert('Bosildi');
});</code></pre>
        <h3>DOM \u2014 sahifa daraxti</h3>
        <p>Brauzer HTML\u2019ni daraxtga aylantiradi. JS shu daraxtni o\u2018zgartiradi. <b>DOM XSS</b> \u2014 aynan shu yerda tug\u2018iladi: agar siz foydalanuvchi matnini <code>innerHTML</code> ga qo\u2018ysangiz, u kod sifatida bajarilishi mumkin.</p>
        <pre><code>// XAVFLI
el.innerHTML = userInput;

// XAVFSIZ
el.textContent = userInput;</code></pre>
        <h3>fetch \u2014 API bilan gaplashish</h3>
        <pre><code>fetch('/api/user')
  .then(r =&gt; r.json())
  .then(d =&gt; console.log(d));</code></pre>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>Konsolda <code>document.cookie</code> yozib ko\u2018ring. Nima chiqdi? Nega ba\u2019zi cookie\u2019lar ko\u2018rinmaydi?</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://javascript.info" target="_blank" rel="noopener">javascript.info <span>to\u2018liq bepul</span></a>
          <a href="https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model" target="_blank" rel="noopener">MDN DOM <span>bepul</span></a>
        </div>`
    },
    {
      id: 'm4l4', title: 'Backend, API va SQL', mins: 8,
      body: `
        <p>Backend so\u2018rovni qabul qiladi, tekshiradi, bazaga yozadi va javob qaytaradi.</p>
        <h3>API \u2014 dasturlar tili</h3>
        <pre><code>GET    /api/users       # ro'yxat
GET    /api/users/5     # bitta
POST   /api/users       # yaratish
PUT    /api/users/5     # yangilash
DELETE /api/users/5     # o'chirish</code></pre>
        <h3>SQL asoslari</h3>
        <pre><code>SELECT * FROM users WHERE id = 5;
INSERT INTO users (name) VALUES ('Ali');
UPDATE users SET name='Vali' WHERE id=5;
DELETE FROM users WHERE id=5;</code></pre>
        <p>Backend odatda so\u2018rovni shunday quradi: <code>SELECT * FROM users WHERE name='KIRITMA'</code>. Agar kiritma tozalanmasa \u2014 SQL injection.</p>
        <div class="note">Yaxshi backend har doim: 1) kiritmani tekshiradi, 2) parametrlangan so\u2018rov ishlatadi, 3) xatolarni foydalanuvchiga ko\u2018rsatmaydi.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>SQLite\u2019da kichik jadval yarating va SELECT/INSERT/UPDATE buyruqlarini sinab ko\u2018ring.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://www.sqlite.org/quickstart.html" target="_blank" rel="noopener">SQLite quickstart <span>bepul</span></a>
          <a href="https://www.w3schools.com/sql/" target="_blank" rel="noopener">W3Schools SQL <span>bepul</span></a>
        </div>`
    }
  ],
  quiz: [
    { q: 'Nega client\u2019ga ishonib bo\u2018lmaydi?', options: ['U sekin', 'Foydalanuvchi kodni o\u2018zgartira oladi', 'U shifrlanmagan', 'U eski'], answer: 1, explain: 'Brauzerdagi kod foydalanuvchi nazoratida \u2014 tekshiruv serverda bo\u2018lishi shart.' },
    { q: 'Qaysi yozuv XSS uchun xavfli?', options: ['el.textContent = x', 'el.innerHTML = x', 'el.value = x', 'el.title = x'], answer: 1, explain: 'innerHTML kiritmani HTML sifatida talqin qiladi.' },
    { q: 'POST /api/users nima qiladi?', options: ['Ro\u2018yxatni oladi', 'Yangi foydalanuvchi yaratadi', 'O\u2018chiradi', 'Yangilaydi'], answer: 1, explain: 'POST \u2014 yaratish, GET \u2014 o\u2018qish, PUT \u2014 yangilash, DELETE \u2014 o\u2018chirish.' },
    { q: 'SQL injection oldini olishning asosiy usuli?', options: ['Kiritmani qisqartirish', 'Parametrlangan so\u2018rovlar', 'Faqat HTTPS', 'Parolni uzaytirish'], answer: 1, explain: 'Prepared statements kiritmani kod sifatida talqin qilmaydi.' }
  ]
},

{
  id: 5, title: 'Python asoslari', icon: '\uD83D\uDC0D',
  desc: 'Xavfsizlik uchun eng ko\u2018p ishlatiladigan til \u2014 noldan.',
  lessons: [
    {
      id: 'm5l1', title: 'Birinchi qadamlar', mins: 8,
      body: `
        <p>Python \u2014 o\u2018qishga oson, kuchli til. Skript yozish, log tahlili, avtomatlashtirish uchun ideal.</p>
        <pre><code>print("Salom, dunyo")
ism = "Ali"          # matn (str)
yosh = 16            # butun son (int)
bal = 4.5            # kasr (float)
faol = True          # mantiqiy (bool)

print(f"{ism} {yosh} yoshda")</code></pre>
        <h3>Ro\u2018yxat va lug\u2018at</h3>
        <pre><code>ports = [22, 80, 443]
ports.append(8080)

user = {"ism": "Ali", "rol": "admin"}
print(user["rol"])</code></pre>
        <div class="note">Python\u2019da indentatsiya (bo\u2018sh joy) muhim \u2014 u kod bloklarini belgilaydi. 4 ta probel \u2014 standart.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>python.org\u2019dan Python o\u2018rnating, terminalda <code>python</code> oching va o\u2018z ismingizni o\u2018zgaruvchiga yozib chiqaring.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://docs.python.org/3/tutorial/" target="_blank" rel="noopener">Rasmiy Python tutorial <span>bepul</span></a>
          <a href="https://www.py4e.com" target="_blank" rel="noopener">Python for Everybody <span>bepul</span></a>
        </div>`
    },
    {
      id: 'm5l2', title: 'Shartlar, tsikllar, funksiyalar', mins: 8,
      body: `
        <pre><code>if yosh &gt;= 18:
    print("katta")
elif yosh &gt;= 12:
    print("o'smir")
else:
    print("bola")

for p in [22, 80, 443]:
    print("port", p)

i = 0
while i &lt; 3:
    print(i); i += 1

def salom(ism):
    return "Salom " + ism

print(salom("Ali"))</code></pre>
        <h3>Xatolarni tutish</h3>
        <pre><code>try:
    son = int("abc")
except ValueError:
    print("bu son emas")</code></pre>
        <p>Skript yozganda xatolar normal. Muhimi \u2014 ularni tutish va tushunarli xabar berish.</p>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>1 dan 100 gacha bo\u2018lgan sonlardan faqat 3 ga bo\u2018linadiganlarini chiqaruvchi tsikl yozing.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://www.learnpython.org" target="_blank" rel="noopener">LearnPython <span>bepul</span></a>
          <a href="https://automatetheboringstuff.com" target="_blank" rel="noopener">Automate the Boring Stuff <span>bepul kitob</span></a>
        </div>`
    },
    {
      id: 'm5l3', title: 'Fayllar, JSON va requests', mins: 8,
      body: `
        <pre><code># fayl o'qish
with open("log.txt") as f:
    for qator in f:
        if "FAIL" in qator:
            print(qator.strip())

# JSON
import json
data = json.loads('{"a": 1}')
print(data["a"])

# HTTP so'rov
import requests
r = requests.get("https://api.github.com")
print(r.status_code)</code></pre>
        <h3>Nega bu muhim?</h3>
        <p>Xavfsizlik ishining katta qismi \u2014 ma\u2019lumotni yig\u2018ish va tahlil qilish: loglar, API javoblari, JSON fayllar. Python buni bir necha qatorda hal qiladi.</p>
        <div class="note">Faqat o\u2018zingizga tegishli yoki ruxsat berilgan API\u2019larga so\u2018rov yuboring. Avtomatik skanerlash \u2014 ruxsat talab qiladi.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>Matn faylidan barcha email manzillarni topib chiqaruvchi skript yozing (regex bilan).</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://docs.python-requests.org" target="_blank" rel="noopener">requests kutubxonasi <span>bepul</span></a>
          <a href="https://regex101.com" target="_blank" rel="noopener">Regex101 <span>bepul mashq</span></a>
        </div>`
    },
    {
      id: 'm5l4', title: 'Birinchi xavfsizlik skripti', mins: 9,
      body: `
        <p>Endi kichik, foydali va <b>qonuniy</b> skript: o\u2018z tarmog\u2018ingizdagi ochiq portlarni tekshirish.</p>
        <pre><code>import socket

host = "127.0.0.1"   # faqat o'zingiz!
for port in [22, 80, 443, 3306, 8080]:
    s = socket.socket()
    s.settimeout(0.5)
    try:
        s.connect((host, port))
        print(f"{port} OCHIQ")
    except:
        print(f"{port} yopiq")
    finally:
        s.close()</code></pre>
        <h3>Muhim qoidalar</h3>
        <ul>
          <li>Faqat <code>127.0.0.1</code> yoki o\u2018z VM\u2019ingizni skanerlang.</li>
          <li>Boshqa tarmoqni skanerlash \u2014 ruxsat kerak.</li>
          <li>Skript natijasini logga yozishni o\u2018rganing.</li>
        </ul>
        <div class="warnbox">Bu skriptni internetdagi begona IP\u2019ga qaratmang. Ko\u2018p mamlakatlarda bu jinoyat hisoblanadi.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>Skriptni ishlatib, o\u2018z kompyuteringizda qaysi portlar ochiq ekanini aniqlang va ular nima xizmat ekanini yozing.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://docs.python.org/3/library/socket.html" target="_blank" rel="noopener">Python socket <span>bepul</span></a>
          <a href="https://tryhackme.com/module/python-for-hackers" target="_blank" rel="noopener">TryHackMe Python <span>bepul</span></a>
        </div>`
    }
  ],
  quiz: [
    { q: 'Python\u2019da kod blokini nima belgilaydi?', options: ['Qavslar', 'Indentatsiya', 'Nuqta-vergul', 'Tirnoq'], answer: 1, explain: 'Python indentatsiyaga asoslangan til.' },
    { q: 'JSON\u2019ni Python obyektiga aylantiruvchi funksiya?', options: ['json.dump', 'json.loads', 'json.parse', 'json.read'], answer: 1, explain: 'loads \u2014 satrdan, load \u2014 fayldan.' },
    { q: 'Skriptni qaysi manzilga qaratish xavfsiz?', options: ['Istalgan IP', '127.0.0.1 yoki o\u2018z VM', 'Google serveri', 'Maktab tarmog\u2018i'], answer: 1, explain: 'Faqat o\u2018zingizga tegishli tizim.' },
    { q: 'with open(...) nimasi yaxshi?', options: ['Tezroq', 'Faylni avtomatik yopadi', 'Shifrlaydi', 'Faylni o\u2018chiradi'], answer: 1, explain: 'Kontekst menejeri faylni xatoda ham yopadi.' }
  ]
},

{
  id: 6, title: 'Kriptografiya asoslari', icon: '\uD83D\uDD10',
  desc: 'Kodlash va shifrlash farqi, hash, parollar, TLS.',
  lessons: [
    {
      id: 'm6l1', title: 'Kodlash \u2260 shifrlash', mins: 7,
      body: `
        <p>Bu \u2014 eng ko\u2018p uchraydigan chalkashlik.</p>
        <ul>
          <li><b>Kodlash</b> (encoding) \u2014 ko\u2018rinishni o\u2018zgartiradi, kalit kerak emas. Base64, hex, URL-encode.</li>
          <li><b>Shifrlash</b> (encryption) \u2014 kalit bilan yashiriladi. AES, RSA.</li>
          <li><b>Hash</b> \u2014 qaytarib bo\u2018lmaydigan \u201Cbarmoq izi\u201D. MD5, SHA-256.</li>
        </ul>
        <pre><code>"salom" --base64--> "c2Fsb20="
"c2Fsb20=" --base64--> "salom"     (qaytariladi)

"salom" --SHA256--> 32 ta belgi    (qaytarilmaydi)</code></pre>
        <p>Base64 \u2014 <b>himoya emas</b>. Uni istalgan vosita bir sekundda ochadi.</p>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div><code>c2VjcmV0</code> ni base64 dekodlang. Nima chiqdi? (Javob: secret.)</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://www.cryptohack.org" target="_blank" rel="noopener">CryptoHack <span>bepul mashqlar</span></a>
          <a href="https://gchq.github.io/CyberChef/" target="_blank" rel="noopener">CyberChef \u2014 kodlash vositasi <span>bepul</span></a>
        </div>`
    },
    {
      id: 'm6l2', title: 'Simmetrik va asimmetrik shifrlash', mins: 8,
      body: `
        <h3>Simmetrik</h3>
        <p>Bitta kalit \u2014 shifrlash va ochish uchun. Tez. Masalan, <b>AES</b>.</p>
        <p>Muammo: kalitni qanday xavfsiz yetkazish?</p>
        <h3>Asimmetrik</h3>
        <p>Ikki kalit: <b>public</b> (hammaga ochiq) va <b>private</b> (faqat sizda). Public bilan shifrlaysiz, private bilan ochasiz. Masalan, <b>RSA</b>.</p>
        <h3>TLS \u2014 ikkalasining birikmasi</h3>
        <p>Brauzerda <b>https</b> ko\u2018rsangiz \u2014 TLS ishlayapti:</p>
        <ol>
          <li>Asimmetrik almashinuv bilan umumiy kalit kelishiladi.</li>
          <li>Keyin butun trafik tez simmetrik shifr bilan ketadi.</li>
        </ol>
        <div class="note">\u201CQulfcha\u201D belgisi saytning <b>halol</b> ekanini bildirmaydi \u2014 faqat trafik shifrlanganini. Fishing saytlar ham HTTPS bo\u2018lishi mumkin.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>Brauzerda istalgan saytning sertifikatini ochib, kim berganini va amal qilish muddatini ko\u2018ring.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://www.cloudflare.com/learning/ssl/what-is-ssl/" target="_blank" rel="noopener">Cloudflare \u2014 SSL/TLS <span>bepul</span></a>
          <a href="https://cryptohack.org/courses/" target="_blank" rel="noopener">CryptoHack kurslari <span>bepul</span></a>
        </div>`
    },
    {
      id: 'm6l3', title: 'Hash va parollar', mins: 8,
      body: `
        <p><b>Hash</b> \u2014 matnni qaytarib bo\u2018lmaydigan qisqa qiymatga aylantiradi. Parollar hash sifatida saqlanadi.</p>
        <pre><code>md5("password")  = 5f4dcc3b5aa765d61d8327deb882cf99
sha256("password")= 5e884898da28047151d0e56f8dc629...</code></pre>
        <h3>Nega MD5 yetarli emas?</h3>
        <p>MD5 juda tez. Bir sekundda milliardlab variant sinaladi. Bundan tashqari, bir xil parol \u2014 bir xil hash: <b>rainbow table</b> ishlaydi.</p>
        <h3>To\u2018g\u2018ri yechim</h3>
        <ul>
          <li><b>Salt</b> \u2014 har foydalanuvchiga tasodifiy qo\u2018shimcha.</li>
          <li><b>Sekin algoritm</b> \u2014 bcrypt, scrypt, argon2.</li>
        </ul>
        <pre><code># noto'g'ri
md5(password)

# to'g'ri
bcrypt.hashpw(password, bcrypt.gensalt())</code></pre>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>Onlayn MD5 vositasi bilan \u201C123456\u201D hash\u2019ini toping. Keyin \u201Cpassword\u201D ni sinang. Qanchalik oson?</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://owasp.org/www-project-cheat-sheets/cheatsheets/Password_Storage_Cheat_Sheet.html" target="_blank" rel="noopener">OWASP Password Storage <span>bepul</span></a>
          <a href="https://haveibeenpwned.com" target="_blank" rel="noopener">Have I Been Pwned <span>bepul</span></a>
        </div>`
    },
    {
      id: 'm6l4', title: 'Amaliy kripto xatolari', mins: 7,
      body: `
        <p>Kripto algoritmlari ko\u2018pincha buzilmaydi \u2014 ularni <b>noto\u2018g\u2018ri ishlatish</b> buziladi.</p>
        <ul>
          <li><b>Kalitni kodda saqlash</b> \u2014 GitHub\u2019da API kalitlar topiladi.</li>
          <li><b>ECB rejimi</b> \u2014 bir xil blok bir xil shifrlanadi (mashhur \u201Cpenguin\u201D misoli).</li>
          <li><b>Zaif random</b> \u2014 <code>Math.random()</code> token uchun yaramaydi; kriptografik random kerak.</li>
          <li><b>O\u2018z shifrini yozish</b> \u2014 hech qachon. Tekshirilgan kutubxona ishlating.</li>
        </ul>
        <div class="warnbox">Qoida: kriptografiyada \u201Co\u2018zim qildim\u201D \u2014 eng xavfli so\u2018z. Standart, tekshirilgan yechimlardan foydalaning.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>GitHub\u2019da <code>filename:.env</code> qidiruvini sinang \u2014 odamlar qanday maxfiy kalitlarni qoldirishini ko\u2018rasiz. Hech qaysisini ishlatmang.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://owasp.org/www-project-top-ten/" target="_blank" rel="noopener">OWASP Top 10 <span>bepul</span></a>
          <a href="https://cryptopals.com" target="_blank" rel="noopener">CryptoPals \u2014 amaliy mashqlar <span>bepul</span></a>
        </div>`
    }
  ],
  quiz: [
    { q: 'Base64 nima?', options: ['Shifrlash', 'Kodlash', 'Hash', 'Imzo'], answer: 1, explain: 'Base64 \u2014 kodlash; kalitsiz ochiladi.' },
    { q: 'Asimmetrik shifrlashda nechta kalit bor?', options: ['1', '2', '3', '0'], answer: 1, explain: 'Public va private.' },
    { q: 'Parol uchun qaysi yondashuv to\u2018g\u2018ri?', options: ['MD5', 'SHA1', 'bcrypt + salt', 'Base64'], answer: 2, explain: 'Sekin algoritm + salt.' },
    { q: 'HTTPS qulfchasi nimani kafolatlaydi?', options: ['Sayt halol', 'Trafik shifrlangan', 'Sayt tez', 'Virus yo\u2018q'], answer: 1, explain: 'Faqat shifrlash; saytning halolligini emas.' }
  ]
},

{
  id: 7, title: 'Web xavfsizligi', icon: '\uD83D\uDEE1\uFE0F',
  desc: 'OWASP Top 10: SQL injection, XSS, access control va himoya usullari.',
  lessons: [
    {
      id: 'm7l1', title: 'OWASP Top 10 ga kirish', mins: 7,
      body: `
        <p><b>OWASP</b> \u2014 web xavfsizligi bo\u2018yicha ochiq jamoa. Ular har necha yilda eng ko\u2018p uchraydigan 10 ta xatoni e\u2019lon qiladi.</p>
        <h3>Asosiy toifalar (qisqa)</h3>
        <ul>
          <li><b>A01 Broken Access Control</b> \u2014 boshqaning ma\u2019lumotiga kirish.</li>
          <li><b>A02 Cryptographic Failures</b> \u2014 noto\u2018g\u2018ri shifrlash.</li>
          <li><b>A03 Injection</b> \u2014 SQL, buyruq, LDAP injection.</li>
          <li><b>A04 Insecure Design</b> \u2014 noto\u2018g\u2018ri arxitektura.</li>
          <li><b>A05 Security Misconfiguration</b> \u2014 ochiq debug, default parol.</li>
          <li><b>A06 Vulnerable Components</b> \u2014 eski kutubxonalar.</li>
          <li><b>A07 Auth Failures</b> \u2014 zaif login, sessiya.</li>
          <li><b>A08 Data Integrity Failures</b> \u2014 ishonchsiz yangilanish.</li>
          <li><b>A09 Logging Failures</b> \u2014 log yo\u2018q \u2014 hujum sezilmaydi.</li>
          <li><b>A10 SSRF</b> \u2014 server nomidan so\u2018rov yuborish.</li>
        </ul>
        <div class="note">Bu ro\u2018yxatni yodlash shart emas \u2014 tushunish muhim. Har bir toifa \u2014 bitta himoya qoidasi.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>OWASP rasmiy sahifasidan A01 va A03 bo\u2018limlarini o\u2018qib, har biriga bitta misol yozing.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://owasp.org/www-project-top-ten/" target="_blank" rel="noopener">OWASP Top 10 <span>bepul</span></a>
          <a href="https://portswigger.net/web-security" target="_blank" rel="noopener">PortSwigger Academy <span>to\u2018liq bepul</span></a>
        </div>`
    },
    {
      id: 'm7l2', title: 'SQL injection chuqurroq', mins: 9,
      body: `
        <p>Sabab bitta: foydalanuvchi kiritmasi so\u2018rovga <b>kod</b> sifatida qo\u2018shiladi.</p>
        <pre><code>query = "SELECT * FROM users WHERE name='" + name + "'"</code></pre>
        <p>Agar <code>name</code> = <code>' OR '1'='1</code> bo\u2018lsa:</p>
        <pre><code>SELECT * FROM users WHERE name='' OR '1'='1'</code></pre>
        <p>Shart har doim rost \u2014 hamma qator qaytadi.</p>
        <h3>Himoya</h3>
        <pre><code># XAVFLI
cursor.execute("SELECT * FROM users WHERE name='" + name + "'")

# XAVFSIZ
cursor.execute("SELECT * FROM users WHERE name=?", (name,))</code></pre>
        <h3>Yana nima qilish kerak</h3>
        <ul>
          <li>Faqat kerakli ustunlarni tanlash (least privilege).</li>
          <li>Baza foydalanuvchisiga ortiqcha huquq bermaslik.</li>
          <li>Xato xabarlarida SQL ko\u2018rsatmaslik.</li>
          <li>WAF \u2014 qo\u2018shimcha qatlam, lekin asosiy yechim emas.</li>
        </ul>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>PortSwigger Academy\u2019da \u201CSQL injection vulnerability in WHERE clause\u201D laboratoriyasini bepul bajaring.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://portswigger.net/web-security/sql-injection" target="_blank" rel="noopener">PortSwigger SQLi <span>bepul lab</span></a>
          <a href="https://owasp.org/www-community/attacks/SQL_Injection" target="_blank" rel="noopener">OWASP SQLi <span>bepul</span></a>
        </div>`
    },
    {
      id: 'm7l3', title: 'XSS \u2014 uchtur', mins: 9,
      body: `
        <p><b>XSS</b> \u2014 boshqa foydalanuvchining brauzerida JS ishga tushirish.</p>
        <h3>Turlari</h3>
        <ul>
          <li><b>Reflected</b> \u2014 payload so\u2018rovda keladi va darhol sahifada chiqadi (havola orqali).</li>
          <li><b>Stored</b> \u2014 payload bazaga saqlanadi (izohlar, profil) va hammaga ko\u2018rinadi.</li>
          <li><b>DOM</b> \u2014 zaiflik brauzerdagi JS\u2019da (<code>innerHTML</code>).</li>
        </ul>
        <pre><code>&lt;script&gt;alert(1)&lt;/script&gt;
&lt;img src=x onerror=alert(1)&gt;</code></pre>
        <h3>Himoya</h3>
        <ul>
          <li>Chiqishda <b>escape</b>: <code>&lt;</code> \u2192 <code>&amp;lt;</code>.</li>
          <li><code>textContent</code> ishlatish, <code>innerHTML</code> emas.</li>
          <li><b>CSP</b> sarlavhasi \u2014 faqat ruxsat etilgan skriptlar.</li>
          <li>Cookie\u2019ga <code>HttpOnly</code> \u2014 JS o\u2018qiy olmaydi.</li>
        </ul>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>PortSwigger\u2019da \u201CReflected XSS into HTML context\u201D laboratoriyasini bajaring.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://portswigger.net/web-security/cross-site-scripting" target="_blank" rel="noopener">PortSwigger XSS <span>bepul lab</span></a>
          <a href="https://owasp.org/www-community/attacks/xss/" target="_blank" rel="noopener">OWASP XSS <span>bepul</span></a>
        </div>`
    },
    {
      id: 'm7l4', title: 'Autentifikatsiya va IDOR', mins: 8,
      body: `
        <p><b>Autentifikatsiya</b> \u2014 kimligingizni isbotlash. <b>Avtorizatsiya</b> \u2014 nima qilishga ruxsatingiz bor. Bu ikki narsa boshqa-boshqa.</p>
        <h3>IDOR \u2014 eng oddiy va eng ko\u2018p uchraydigan xato</h3>
        <pre><code>GET /api/orders/1001   -> mening buyurtmam
GET /api/orders/1002   -> boshqaning buyurtmasi?</code></pre>
        <p>Agar server faqat ID bo\u2018yicha qaytarsa va <b>egasini tekshirmasa</b> \u2014 IDOR.</p>
        <h3>Boshqa tez-tez uchraydiganlar</h3>
        <ul>
          <li>Zaif parol siyosati, cheklanmagan urinishlar (brute-force).</li>
          <li>Sessiya tokenining uzoq yashashi yoki chiqishda o\u2018chmasligi.</li>
          <li>Parol tiklashda zaif savollar.</li>
          <li>MFA yo\u2018qligi.</li>
        </ul>
        <div class="note">Har bir API so\u2018rovda server: \u201CBu resurs haqiqatan shu foydalanuvchigami?\u201D deb so\u2018rashi shart.</div>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>PortSwigger\u2019da \u201CIDOR\u201D laboratoriyasini toping va bajaring.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://portswigger.net/web-security/access-control" target="_blank" rel="noopener">PortSwigger Access Control <span>bepul</span></a>
          <a href="https://owasp.org/www-project-top-ten/2017/A5_2017-Broken_Access_Control" target="_blank" rel="noopener">OWASP Access Control <span>bepul</span></a>
        </div>`
    },
    {
      id: 'm7l5', title: 'SSRF, fayl yuklash, traversal', mins: 9,
      body: `
        <h3>Path traversal</h3>
        <pre><code>GET /file?name=../../etc/passwd</code></pre>
        <p>Himoya: fayl nomini oq ro\u2018yxat bilan tekshirish, <code>..</code> ni bloklash, fayllarni web ildizidan tashqarida saqlash.</p>
        <h3>Xavfli fayl yuklash</h3>
        <ul>
          <li>Kengaytmani tekshirish (faqat rasm).</li>
          <li>Faylni web ildizidan tashqarida saqlash.</li>
          <li>Yuklangan faylni hech qachon bajariladigan joyga qo\u2018ymaslik.</li>
          <li>Hajm va turini serverda tekshirish.</li>
        </ul>
        <h3>SSRF</h3>
        <p>Server sizning o\u2018rniga so\u2018rov yuboradi. Agar URL tekshirilmasa, hujumchi ichki tarmoqqa (masalan, <code>169.254.169.254</code> \u2014 cloud metadata) murojaat qiladi.</p>
        <div class="task"><div class="h">AMALIY TOPSHIRIQ</div>Quyidagi tekshiruv ro\u2018yxatini o\u2018zingiz yozing: kiritma, chiqish, fayl, ruxsat, log. Har biriga 2 ta savol yozing.</div>
        <div class="res"><div class="h">BEPUL MANBALAR</div>
          <a href="https://portswigger.net/web-security/ssrf" target="_blank" rel="noopener">PortSwigger SSRF <span>bepul</span></a>
          <a href="https://cheatsheetseries.owasp.org" target="_blank" rel="noopener">OWASP Cheat Sheets <span>bepul</span></a>
        </div>`
    }
  ],
  quiz: [
    { q: 'SQL injection\u2019ning asosiy sababi?', options: ['Zaif parol', 'Kiritma so\u2018rovga kod sifatida qo\u2018shilishi', 'HTTPS yo\u2018qligi', 'Eski brauzer'], answer: 1, explain: 'Kiritma va kod ajratilmagani uchun.' },
    { q: 'XSS dan himoya qiluvchi asosiy amaliyot?', options: ['Chiqishda escape', 'Parolni uzaytirish', 'HTTPS', 'VPN'], answer: 0, explain: 'Kiritmani chiqishda kontekstga mos escape qilish.' },
    { q: 'IDOR nima?', options: ['Server xatosi', 'Boshqa foydalanuvchi resursiga ruxsatsiz kirish', 'Tarmoq hujumi', 'Parol hash'], answer: 1, explain: 'Egalik tekshirilmasa, ID ni o\u2018zgartirib boshqaning ma\u2019lumotini olasiz.' },
    { q: 'SSRF nimani anglatadi?', options: ['Server-side request forgery', 'Secure socket', 'SQL server', 'Session replay'], answer: 0, explain: 'Server nomidan so\u2018rov yuborish.' },
    { q: 'Path traversal belgisi?', options: ['../', '&&', '||', '$$'], answer: 0, explain: 'Nuqta-nuqta-slash papkadan chiqishni bildiradi.' }
  ]
}

]);
