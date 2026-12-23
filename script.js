const $ = id => document.getElementById(id);

const subjects = [
  {name:"Matematika", icon:"∑", bank:[
    ["12 × 8 nechaga teng?","96","88|86|98"],["144 ning kvadrat ildizi nechaga teng?","12","10|14|16"],["⅔ ning o'nli ko'rinishi?","0,666...","0,33|0,5|0,75"],["x + 7 = 15 tenglamada x?","8","7|9|22"],["To'g'ri to'rtburchak perimetri formulasi?","2(a+b)","ab|a+b|a²+b²"],["Eng kichik tub son?","2","1|3|0"],["1 soatda necha minut bor?","60","30|45|100"],["¼ kasr qaysi foiz?","25%","20%|40%|50%"],["5 ning kubi?","125","25|15|625"],["Doira yuzasi formulasi?","πr²","2πr|πd²|r²"],["-5 + 12 nechaga teng?","7","-17|-7|17"],["Uchburchak burchaklari yig'indisi?","180°","90°|270°|360°"],["0 dan 9 gacha necha raqam?","10","9|11|8"],["100 ning 10%i?","10","1|20|100"],["Taqqoslang: 3/4 va 0,8","0,8 katta","3/4 katta|Ikkisi teng|Taqqoslab bo'lmaydi"]
  ]},
  {name:"Ona tili", icon:"Aa", bank:[
    ["‘Kitob’ so‘zi nechanchi turkum?","Ot","Fe'l|Sifat|Son"],["Sifat so‘roqlari?","Qanday? qaysi?","Kim? nima?|Nima qildi?|Qayerda?"],["Bosh kelishik qo‘shimchasi?","Qo‘shimcha yo‘q","-ni|-ga|-dan"],["Gapning asosiy bo‘laklari?","Ega va kesim","Aniqlovchi|To‘ldiruvchi|Hol"],["Zarur so‘ziga ma’nodosh?","Kerak","Keraksiz|Qiyin|Chiroyli"],["Ko‘plik son qo‘shimchasi?","-lar","-chi|-gi|-ning"],["Tinish belgisi: savol gap oxirida?","?",".|!|;"],["Tovushlar nechanchi tur?","Unli va undosh","Faqat unli|Faqat undosh|Bosh harf"],["‘Yaxshi’ so‘zining qarama-qarshisi?","Yomon","Katta|Kuchli|Chiroyli"],["Sifatning qaysi turi belgini bildiradi?","Sifat","Ot|Fe'l|Olmosh"],["Qo‘shtirnoq ichiga nima olinadi?","To‘g‘ri nutq","Raqam|Belgi|Shart"],["Gap so‘zlardan qanday hosil bo‘ladi?","Jumlalar ma’nosi bilan","Tasodifiy|Faqat harflar|Faqat raqamlar"],["‘U’ qaysi olmosh turi?","Shaxs olmoshi","So‘roq olmoshi|Ko‘rsatish|Belgisiz"],["Tilning asosiy vazifasi?","Muloym aloqa","Hisoblash|Hisob-kitob|O‘lchash"],["‘Oila’ so‘zida nechta bo‘g‘in?","3","2|4|1"]
  ]},
  {name:"Adabiyot", icon:"A", bank:[
    ["Alisher Navoiy qaysi asarining muallifi?","Xamsa","Boburnoma|Devoni lug‘otit turk|Qutadg‘u bilig"],["‘Boburnoma’ muallifi?","Zahiriddin Muhammad Bobur","Alisher Navoiy|A. Oripov|Erkin Vohidov"],["Muqaddima nima?","Asarning kirish qismi","Yakuni|Xulosa|Bob"],["She’riy satrlar nima?","Misralar","Bandlar|Xatlar|Sahifalar"],["G‘azal nechta misradan iborat?","Odatda 12 dan ko‘p","2|4|10"],["Doston janri nimani kuylaydi?","Vatan va xalq qahramonligini","Faqat ilm|Hisob|Reja"],["Hikoya janrining o‘lchami?","Qisqa nasriy asar","Roman|Tragediya|Pyesa"],["‘O‘tkan kunlar’ muallifi?","Abdulla Qodiriy","Cho‘lpon|G‘afur G‘ulom|Oybek"],["Ruboiyda nechta misra bor?","4","2|3|6"],["Tafsilot nima?","Voqeaning batafsil tasviri","Muallif nomi|Sarlavha|Bob"],["Lirik janr asari nima?","Shoirning his-tuyg‘ulari","Faqat hikoya|Ilmiy maqola|Roman"],["Qahramon kim?","Asardagi bosh obraz","Muallif|Noshir|Tarjimon"],["Nazm nima?","She’riy nutq","Insho|Maqola|Gazeta"],["Nasr nima?","Xatboshili oddiy nutq","Musiqa|Qo‘shiq|She’r"],["Adabiyotning asosiy vazifasi?","Insoniy g‘oyalarni ifodalash","Faqat hisoblash|O‘lchash|Sport"]
  ]},
  {name:"Tarix", icon:"⌛", bank:[
    ["Amir Temur qayerda tug‘ilgan?","Shahrisabz","Samarqand|Buxoro|Toshkent"],["O‘zbekiston mustaqilligi kuni?","1991-yil 31-avgust","1990-yil|1992-yil|1989-yil"],["Temuriylar davrida markaz?","Samarqand","Urganch|Shahrisabz|Xiva"],["Xalqlarning birinchi ajdodi?","Hunlar?","Rimliklar|Vikinglar|Yunonlar"],["Buyuk ipak yo‘li nimalar yuklagan?","Ipak va tovarlar","Faqat oltin|Faqat kitob|Faqat suv"],["Qadimgi Misr poytaxti?","Memfis/Misr","Afina|Rim|Parij"],["O‘tgan asr oxiri Jahon urushi?","Ikkinchi jahon urushi","Birinci|Koreya|Vietnam"],["Mustaqillik ramzlari?","Bayroq, gerb, madhiya","Faqat bayroq|Faqat pul|Faqat xarita"],["Bobur Hindistonda qanday imperiya asoslagan?","Boburiylar","Usmoniylar|Safaviylar|Mongollar"],["Qadimgi Rim davlati qaysi yarimorol?","Appenin","Arab|Skandinaviya|Balkan"],["Xarizma davlati markazi?","Urganch","Samarqand|Termiz|Xiva"],["O‘zbekiston Konstitutsiyasi qachon qabul qilingan?","1992-yil","1991-yil|1993-yil|1990-yil"],["Davlat boshqaruvi shakli?","Respublika","Monarxiya|Imperiya|Xilofat"],["So‘g‘diylar qaysi hududda yashagan?","Sirdaryo–Zarafshon","Farg‘ona|Xorazm|Qashqadaryo"],["Olimlar kimlarni o‘rgangan?","Jadidlar","Saltanat|Askarlar|Hunarmandlar"]
  ]},
  {name:"Geografiya", icon:"◎", bank:[
    ["O‘zbekiston poytaxti?","Toshkent","Samarqand|Buxoro|Namangan"],["Yerning eng katta okeani?","Tinch okeani","Atlantika|Hind|Shimoliy Muz"],["O‘zbekistonning janubida qanday dengiz bor?","Hech qaysi dengiz","Qora dengiz|Kaspiy dengizi|Arab dengizi"],["Dunyoning eng baland cho‘qqisi?","Jomolungma","Denali|Elbrus|Everest?"],["Yer qiyofasini o‘rganuvchi fan?","Geografiya","Tarix|Kimyo|Fizika"],["Qaysi chiziq Yer sharini teng ikkiga bo‘ladi?","Ekvatоr","Meridian|Tropik|Sevoma"],["Dengiz sathi balandligi birligi?","metr","gramm|litr|kvadrat metr"],["O‘zbekiston necha viloyatga bo‘lingan?","12","10|14|9"],["Ariq nima?","Kichik sug‘orish kanali","Okean|Cho‘l|Yuqori tog‘"],["Dengizga quyiladigan daryo?","Amudaryo","Moskva|Seine|Niylga"],["Qaysi materik eng katta?","Osiyo","Afrika|Avropa|Avstraliya"],["Kaspiy dengizi nima?","Ko‘l","Okean|Daryo|Dengiz bo‘g‘ozi"],["Xaritada ranglar nimani bildiradi?","Tabiat va ob'ektlar","Faqat vaqtni|Faqat haroratni|Faqat odamlar"] ,["Nimag sababda yomg‘ir yog‘adi?","Suv bug‘ining kondensatsiyasi","Oy tortilishi|Yarosh|Quyosh xiraligi"],["Daryoning kelib chiqishi?","Boshlanishi","O‘rtasi|Tuboqi|Daryoxona"]
  ]},
  {name:"Fizika", icon:"⚛", bank:[
    ["Tezlik formulasi?","s/t","m/a|Ft|ma"],["SI da kuch birligi?","Nyuton","Joul|Vatt|Pascal"],["Yorug‘likning vakuumdagi tezligi?","300 000 km/s","300 km/s|30 000 km/s|3 000 km/s"],["Inertsiya qonuni kimga tegishli?","Nyuton","Eyler|Arximed|Galiley"],["Massa birligi?","kilogramm","metr|sekund|litr"],["Quvvat birligi?","Vatt","Nyuton|Joul|Kulon"],["Energiya birligi?","Joul","Volt|Vatt|Amper"],["Bosim formulasi?","F/S","FS|F+S|F-S"],["Issiqlik miqdori birligi?","Joul","Nyuton|Sekund|Metr"],["Elektr toki kuchi birligi?","Amper","Volt|Om|Vatt"],["Zichlik formulasi?","m/V","mV|m+V|V-m"],["Qattiq jism deformatsiyasi qonuni?","Guk qonuni","Nyuton|Pascal|Ohm"],["Mexanik ish formulasi?","Fs","F/s|F+s|F-s"],["Kuchning qiymati?","F=ma","F=m/a|F=m+a|F=m-a"],["Ohm qonuni?","I=U/R","I=UR|I=U+R|I=U-R"]
  ]},
  {name:"Kimyo", icon:"⚗", bank:[
    ["H₂O qanday modda?","Suv","Qon|Tuz|Sirka"],["O kislorod belgisi?","O","C|N|H"],["Atom yadrosi nimadan iborat?","Proton va neytron","Elektron va foton|Faqat elektron|Faqat neytron"],["Tuzning kimyoviy formulasi?","NaCl","HCl|NaOH|CO₂"],["CO₂ nima?","Karbonat angidrid","Kislorod|Azot|Metan"],["HCl qaysi modda?","Xlorid kislota","Soda|Suv|Sirka"],["pH<7 nima?","Kislota","Ishqor|Neytral|Tuz"],["Metallar qanday to‘da?","Elektromusbat moddalar","Izotonlar|Neytral gazlar|Yorug‘lik"],["Havoning asosiy qismi?","Azot","Kislorod|Suv|Metan"],["Kimyoviy reaksiya belgisi?","Narning o‘zgarishi","Faqat rang|Faqat issiklik|Tenglik"],["NaOH nima?","Natriy gidroksid","Kislota|Tuz|Suv"],["Karbon belgisi?","C","Ca|K|Co"],["Titrlash nima?","Eritmalarni analizlash","O‘lchash|Aralashtirish|Qizdirish"],["Mol nima?","Modda miqdori birligi","Zichlik|Bosim|Vaqt"],["Kimyo sanoatda nima uchun kerak?","Moddalar va reaksiyalarni o‘rganish","Faqat sport|Faqat san'at|Faqat sport"]
  ]},
  {name:"Biologiya", icon:"❧", bank:[
    ["Hujayra nima?","Organizmning asosiy birligi","Tosh|Suyak|Mushak"],["Fotosintez qayerda bor?","Xloroplastda","Yadroda|Mitoxondriyda|Ribosomada"],["Organizmning DNK saqlovchi organelli?","Yadro","Vakuol|Plastida|Kletka devori"],["Qon qanday moddadir?","Aqsha suyuqlik","To'qima|Tosh|Skelet"],["Odamda qancha yurak bo‘lagi?","4","2|3|5"],["Na‘fas organi?","O‘pka","Jigar|Buyrak|Me’da"],["Fotosintez mahsuloti?","Glukoza va kislorod","Azot|Karbonat|Suv"],["O‘simlik ildizi vazifasi?","Suv va tuzlarni so‘rish","Fotosintez|Urug‘ hosil qilish|Faqat havo"],["Hayvonlar nechanchi shox?","Eukariotlar","Prokariot|Virus|Mineral"],["Gen nima?","Irsiyslik birligi","Energiya|Ferment|Vitamin"],["Suyaklarni birlashtiruvchi tuzilma?","Bog‘lam","Mushak|Tendon|Qon"],["Sut emizuvchilar tabiatda?","Sut beradi","Teri|Pat|Lup"],["Ekologiya nimani o‘rgatadi?","Organizm va atrof muhit munosabati","Faqat yulduz|Faqat kimyo|Faqat vaqt"],["Tirik organizmlar nechanchi?","Molekulyar tizim","Atom|Mineral|Gaz"],["Mikroskop nima?","Kichik narsalarni kattalashtiruvchi asbob","Teleskop|Termometr|Barometr"]
  ]},
  {name:"Ingliz tili", icon:"EN", bank:[
    ["‘Hello’ so‘zining ma’nosi?","Salom","Xayr|Rahmat|Nima"],["‘Book’ tarjimasi?","Kitob","Stol|Uy|Suv"],["‘I’ so‘zi kimni bildiradi?","Men","Sen|U|Biz"],["Present Simple yordamchi fe’li?","do/does","did|will|has"],["‘Good morning’ ma’nosi?","Xayrli tong","Xayrli kech|Yaxshi tun|Ko'rishguncha"],["Plural ‘cat’?","cats","cates|catis|caties"],["‘Where’ so‘rog‘i?","Qayerda","Kim|Nima|Necha"],["‘He’ so‘zi?","U (erkak)","Men|Biz|Siz"],["‘Big’ qarama-qarshisi?","small","tall|hot|wide"],["‘Yesterday’ ma’nosi?","Kecha","Bugun|Ertaga|Hozir"],["Past of ‘go’?","went","goed|goes|going"],["‘Thank you’?","Rahmat","Salom|Xayr|Uzr"],["‘Beautiful’ tarjimasi?","Chiroyli","Yomon|Katta|Tez"],["Present Continuous yordamchisi?","am/is/are","do/does|did|will"],["‘Red’ rangi?","Qizil","Yashil|Sariq|Ko‘k"]
  ]},
  {name:"Rus tili", icon:"RU", bank:[
    ["‘Стол’ tarjimasi?","Стол","Окно|Книга|Дом"],["«Я» so‘zi kimni bildiradi?","Men","Sen|U|Biz"],["Rus tilida nechta harf?","33","32|31|35"],["‘Привет’ ma’nosi?","Salom","Xayr|Rahmat|Bor"],["‘Книга’ nima?","Kitob","Ruchka|Sumka|Qo‘l"],["‘Вода’ tarjimasi?","Suv","Sut|Choy|Yer"],["Katta harf?","Заглавная буква","Zich|So‘z|Gap"],["Rus tilida nechta kelishik?","6","3|4|8"],["‘Год’ ma’nosi?","Yil","Kun|Oy|Soat"],["‘Спасибо’ ma’nosi?","Rahmat","Ha|Yo‘q|Kechirasiz"],["‘Дом’ ma’nosi?","Uy","Maktab|Kutubxona|Mehmonxona"],["‘Сегодня’ ma’nosi?","Bugun","Kecha|Ertaga|Hozir"],["Fe'l qaysi tur?","Глагол","Существительное|Прилагательное|Наречие"],["‘Красный’ rangi?","Qizil","Ko‘k|Yashil|Sariq"],["Ruscha 1?","Один","Два|Три|Четыре"]
  ]},
  {name:"Informatika", icon:"<> ", bank:[
    ["Kompyuterning miyasi?","Processor","Klaviatura|Monitor|Sichqoncha"],["RAM nima?","Operativ xotira","Disk|Printer|Wi-Fi"],["WWW nimani bildiradi?","World Wide Web","World Wireless Web|Web Wide World|Windows World Web"],[".jpg fayl kengaytmasi?","Rasm","Matn|Ovoz|Video"],["Brauzer nima?","Internet sahifasini ko‘ruvchi dastur","Antivirus|Printer|Kod muharriri"],["Dasturlash tili?","JavaScript","Photoshop|Word|Excel"],["Virusdan himoya?","Antivirus","Brauzer|Skaner|Proyektor"],["1024 bayt?","1 KB","1 MB|1 GB|1 TB"],["Excel vazifasi?","Jadvallar","Rasm|Musiqa|Video"],["Tarmoqqa qurilma?","Router","Printer|Klaviatura|Monitor"],["Algoritm nima?","Amallar ketma-ketligi","Nashr|Fayl|Xotira"],["Bug nima?","Dasturdagi xato","Kod|Fayl|Apparat"],["Ctrl+C nima qiladi?","Nusxalaydi","Saqlaydi|Chop etadi|Ochadi"],["Uzbekistan domeni?",".uz",".ru|.uk|.us"],["Bulutli xotira?","Internet serveridagi xotira","FAQAT RAM|FAQAT USB|FAQAT DVD"]
  ]},
  {name:"Chizmachilik", icon:"✎", bank:[
    ["A3 qog‘oz o‘lchami?","297×420 mm","210×297|841×1189|420×594"],["Sirkul nima uchun?","Aylana chizish","Matn yozish|Ranglash|Kesish"],["Chizma masshtabi 1:100?","100 birlik 1 birlik","1:1000|Ikkilangan|Bir xil"],["Ugolnik nima?","Burchak chizish asbobi","Sirkul|Stol|Qalam"],["Gorizontal yo‘nalish?","Chap-o‘ng","Past-yuqori|Diagonal|Egri"],["Vertikal yo‘nalish?","Past-yuqori","Chap-o‘ng|Diagonal|Gorizontal"],["Aylana markazi?","Radiusning boshlanish nuqtasi","Qirra|Kesma|Perimetr"],["Diametr nima?","Radiusning 2 barobari","Radiusning yarmi|Tomoq|Yuzi"],["Perspektiva nima?","Chuqurlik ko‘rinishi","Rang|Matn|Masshtab"],["Kesma nima?","Ikkita nuqta orasidagi qism","Nur|Chiziq|Tekislik"],["Koordinata o‘qlari?","X va Y","Faqat X|Faqat Y|Z va R"],["Asosiy yozuv joyi?","Pastki o‘ng","Yuqori chap|Markaz|Tashqarida"],["A4 qog‘oz o‘lchami?","210×297 mm","297×420|841×1189|420×594"],["Tekislik nima?","Cheksiz tekis sath","Kesma|Nur|Nuqta"],["Chizmadagi izoh belgisi?","Ko‘rsatkich","Rasm|Matn|Rang"]
  ]},
  {name:"Jahon tarixi", icon:"🌐", bank:[
    ["Birinchi jahon urushi boshlangan yil?","1914","1900|1918|1939"],["Ikkinchi jahon urushi yakunlangan yil?","1945","1939|1941|1950"],["Fransiya inqilobi boshlangan yil?","1789","1492|1812|1917"],["Birinchi kosmonavt?","Yuriy Gagarin","Neil Armstrong|Galiley|Kolumb"],["UNO tashkil topgan yil?","1945","1918|1939|1960"],["Buyuk Britaniya poytaxti?","London","Parij|Berlin|Madrid"],["Qadimgi Olimpiada qayerda?","Gretsiya","Rim|Misr|Xitoy"],["Renessans tug‘ilgan yer?","Italiya","Fransiya|Angliya|Germaniya"],["Berlin devori qachon qabul qilindi?","1961","1945|1989|1991"],["Berlin devori qachon buzildi?","1989","1945|1961|1991"],["Sovet Ittifoqi tugatilgan yil?","1991","1989|1995|2000"],["Qadimgi Xitoy devori?","Buyuk devor","Rim devori|Aleksandr devori|Urush devori"],["Amerika mustaqilligi kuni?","4 iyul 1776","14 iyul 1789|31 avgust 1991|1 yanvar 1900"],["Industrial inqilob o‘chog‘i?","Angliya","Misr|Xitoy|Rim"],["Feodalizm davri?","O‘rta asrlar","Neolit|Temur davri|Yangi davr"]
  ]},
  {name:"Huquq", icon:"⚖", bank:[
    ["Konstitutsiya nima?","Asosiy qonun","Sud|Shartnoma|Xayriya"],["Sud nima?","Adliya organi","Maktab|Bank|Boshqaruv"],["Bolalar huquqlari to‘g‘risidagi Konvensiya?","BMT Konvensiyasi","NATO|YuNESKO|YTT"],["Prokuror vazifasi?","Qonuniylikni nazorat qilish","Sudlash|Davlat sotish|O‘qitish"],["Advokat kim?","Himoyachi yurist","Sudya|Politsiya|Vrach"],["Sudya vazifasi?","Sud ishini hal qilish","Qonun yaratish|Soliq yig‘ish|Saylov o‘tkazish"],["Mehnat huquqi nimani tartibga soladi?","Ish beruvchi-xodim munosabatlari","Faqat sport|Faqat sayohat|Faqat oila"],["Huquqbuzarlik qanday turi?","Ma’muriy yoki jinoyat","Faqat musiqiy|Faqat ekologik|Faqat moliyaviy"],["Huquqning asosiy manbai?","Qonun","Odatiy nutq|Reja|Sharh"],["Jinoyat jazosini kim belgilaydi?","Sud","Do‘kon|Maktab|Oila"],["Fuqarolik huquqi nimani tartibga soladi?","Shaxslararo munosabatlarni","Urushni|Ovni|Muzeyni"],["O‘zbekiston Prezidenti saylovi davri?","7 yil","5 yil|4 yil|10 yil"],["Inson huquqlari umumiy hujjati?","Inson huquqlari deklaratsiyasi","Konstitutsiya|Pakt|Sud"],["Sud qarori hujjati?","Sud hukmi","Stipendiya|Pasport|Bilet"],["Huquqbuzarlikdan himoya organi?","Ichki ishlar organi","Bank|Maktab|Kasallik"]
  ]},
  {name:"Iqtisodiyot", icon:"₽", bank:[
    ["Talab nima?","Xarid qilish istagi","Ishlab chiqarish|Bozor|Narx"],["Taklif nima?","Sotuvchi mahsulotni taklif etishi","Talab|Daromad|Xarajat"],["Bozor nima?","Sotuvchi va xaridor uchrashadigan maydon","Bank|Ofis|Maktab"],["Narx nima?","Tovarning pul qiymati","Vaqt|Og‘irlik|Sinf"],["Daromad nima?","Olingan pul","Xarajat|Qarz|Soliq"],["Xarajat nima?","Sarflangan pul","Daromad|Bonus|Shtat"],["Inflyatsiya nima?","Narxlar umumiy ko‘tarilishi","Narxlar pasayishi|Ish o‘sishi|Pul yo‘qolishi"],["Bank vazifasi?","Pulni saqlash va kredit berish","Tosh terish|Yo‘l qurish|Dars"],["Soliq nima?","Davlatga majburiy to‘lov","Qarz|Ish haqi|Sovg‘a"],["Byudjet nima?","Daromad va xarajatlar rejasi","Savol|Jadval|Shahar"],["Eksport nima?","Tovarni chetga chiqarish","Tovar olib kirish|Pul|Sayohat"],["Import nima?","Tovarni chetdan olib kirish","Eksport|Sotish|Ishlab chiqarish"],["Valyuta nima?","Davlatning pul birligi","Tovar|Xarajat|Yer"],["Ishlab chiqarish omillari?","Mehnat, yer, kapital","Faqat pul|Faqat suv|Faqat vaqt"],["Aksiya nima?","Korxona ulushi","Qarz|Soliq|Byudjet"]
  ]},
  {name:"Geometriya", icon:"△", bank:[
    ["Kvadratning burchaklari?","90°","60°|45°|120°"],["Pifagor teoremasi?","c²=a²+b²","c=a+b|c²=a²-b²|c=a-b"],["Kvadrat yuzi?","a²","4a|a+b|2ab"],["Uchburchak yuzi?","ah/2","ah|a+h|2ah"],["Aylana uzunligi?","2πr","πr²|πr|r²"],["Doira yuzi?","πr²","2πr|πd|r"],["Kub qirralari soni?","12","6|8|10"],["Kub yuzlari soni?","6","12|8|4"],["To‘g‘ri burchak?","90°","45°|180°|360°"],["Teng yonli uchburchak nechta tomoni teng?","2","1|3|4"],["Trapetsiya yuzi?","(a+b)h/2","ab+h|ah|a+b+h"],["Parallelogram yuzi?","a·h","a+h|2(a+h)|a²"],["Aylana diametri?","2r","r|r²|πr"],["Kub hajmi?","a³","3a|a²|6a"],["Sinus ta’rifi?","Qarama tomonni gipotenuzaga nisbat","Yondosh/gipotenuza|Gipotenuza/qarama|Yondosh/qarama"]
  ]},
  {name:"Astronomiya", icon:"☄", bank:[
    ["Yerga eng yaqin yulduz?","Quyosh","Oy|Sirius|Mars"],["Quyosh tizimidagi sayyora soni?","8","7|9|10"],["Eng katta sayyora?","Yupiter","Yer|Mars|Merkuriy"],["Eng kichik sayyora?","Merkuriy","Mars|Neptun|Yer"],["Yerning tabiiy yo‘ldoshi?","Oy","Mars|Venera|Titan"],["Quyosh tizimi markazi?","Quyosh","Yer|Oy|Yupiter"],["Bizning galaktikamiz?","Somon yo‘li","Andromeda|Orion|Magellan"],["Kometa nimadan iborat?","Muz, chang va gaz","Faqat metall|Faqat suv|Faqat qum"],["Qora tuynuk nima?","Juda kuchli tortish obyekti","Yulduz|Sayyora|Kometa"],["Teleskop vazifasi?","Osmon jismini kattalashtirish","Vaqtni o‘lchash|Yer tortish|Issiklik"],["Oy tabiati?","Yerning tabiiy yo‘ldoshi","Sayyora|Yulduz|Kometa"],["Quyosh chiqish yo‘nalishi?","Sharq","G‘arb|Shimol|Janub"],["Yulduz energiyasi?","Yadro sintezi","Kimyo reaksiyasi|Tortish|Oy"],["Andromeda nima?","Galaktika","Sayyora|Qo‘riqxona|Kometa"],["Yilning sababi?","Yerning Quyosh atrofida aylanishi","Oy aylanishi|Quyosh aylanishi|Yulduz aylanishi"]
  ]},
  {name:"Ekologiya", icon:"♻", bank:[
    ["Ekologiya nimani o‘rganadi?","Organizm va atrof-muhit munosabatini","Faqat sport|Faqat iqtisod|Faqat san’at"],["Qayta ishlash nima?","Chiqindini foydali mahsulotga aylantirish","Yonish|Ko‘mish|Sotish"],["Havo ifloslanishi sababi?","Zavod va transport chiqindisi","Yomg‘ir|Qor|Shamol"],["O‘rmon vazifasi?","Kislorod hosil qiladi","Faqat yog‘|Faqat uy|Faqat yo‘l"],["Muhofaza etilgan hudud?","Qo‘riqxona","Bozor|Fabrika|Kafe"],["Plastik qachon parchalanadi?","Yillar o‘tishi bilan sekin","Bir kunda|Bir soatda|Hech qachon"],["Suvning ahamiyati?","Hayot uchun zarur","Faqat o‘yin uchun|Faqat issiqlik uchun|Faqat transport uchun"],["Tabiiy resurslar?","Havo, suv, yer","Pul|Kitob|Telefon"],["Global isish sababi?","Issiqxona gazlari","Oy|Shamol|Yomg‘ir"],["Yashil maydonlar?","Muqitni tozalaydi","Suvni kamaytiradi|Energiya yo‘qotadi|Havo chiqaradi"],["Chiqindi nima?","Foydalanilmagan ortiqcha narsa","Yangi mahsulot|Oziq-ovqat|Pul"],["Energiya tejamkorligi?","Kam sarflash","Ko‘p yoqish|Beparvolik|Chiqindi yaratish"],["Biologik xilma-xillik?","Tirik turlar boyligi","Bir tur|Faqat odam|Faqat mineral"],["Ekologik xavfsizlik?","Tabiatni himoyalash","Faqat sayohat|Faqat o‘yin|Faqat reklama"],["Quyosh energiyasi turi?","Qayta tiklanadigan","Neft|Gaz|Toshko‘mir"]
  ]},
  {name:"Texnologiya", icon:"⚙", bank:[
    ["Texnologiya nima?","Ishlab chiqarish usuli","Sport|San’at|Huquq"],["Robot nima?","Dastur bilan boshqariladigan mashina","Hayvon|Tosh|O‘simlik"],["3D-printer nima qiladi?","3 o‘lchamli buyum chiqaradi","Faqat ovoz|Faqat matn|Faqat rang"],["Sensor nima?","Hodisani o‘lchaydigan qurilma","Qalam|Kitob|Stol"],["Sun’iy intellekt nima?","Inson fikriga o‘xshash tizim","Kalkulyator|Termometr|Chiroq"],["Avtomatlashtirish nima?","Inson ishi o‘rnini mexanizmga berish","Qo‘l mehnati|O‘yin|Savdo"],["Drone nima?","Uchar dron","Kema|Avtomobil|Poyezd"],["IoT nima?","Internetga ulangan qurilmalar","Faqat telefon|Faqat televizor|Faqat kompyuter"],["Quyosh paneli nima qiladi?","Quyoshdan energiya oladi","Shamoldan|Suvdan|Gazdan"],["Internet nima?","Kompyuterlar tarmog‘i","Davlat|Korxona|Tana"],["Innovatsiya nima?","Yangi yechim yoki texnika","Eski usul|O‘yin|Xato"],["Xavfsizlik qoidasi?","Elektr tarmoqqa qo‘l tegizmaslik","Chiroq o‘zgartirish|Deraza ochish|O‘yin o‘ynash"],["Qishloq texnikasi?","Traktor","Televizor|Printer|Mikrofon"],["Chizmachilik dasturi?","AutoCAD","Word|Excel|PowerPoint"],["Texnik ishlab chiqarishda birinchi?","Reja","Narx|Avto|Ovoz"]
  ]},
  {name:"Mantiq", icon:"◇", bank:[
    ["Mantiq nimani o‘rganadi?","To‘g‘ri fikrlashni","Rangni|Ovozni|Musiqani"],["A>B va B>C bo‘lsa?","A>C","C>A|A=C|Noma’lum"],["1,1,2,3,5,?","8","6|7|10"],["2,4,6,8,?","10","9|12|14"],["Analogiya nima?","O‘xshashlik asosida xulosa","Tasodif|Zidlik|Takror"],["Qarama-qarshi tushuncha?","Issiq-sovuq","Yashil-ko‘k|Katta-katta|Bir-uch"],["Kvadrat nimasi bilan ajraladi?","4 teng tomoni","3 tomoni|5 tomoni|8 tomoni"],["‘Ham A, ham B’ nima bildiradi?","Ikkalasi bir vaqtda","Faqat biri|Hech biri|Faqat A"],["‘A yoki B’ nima bildiradi?","Kamida bittasi","Hech biri|Faqat ikkalasi|Faqat A"],["To‘g‘ri fikr xulosasi?","Dalilga asoslangan","Tasodifiy|Zid|Xato"],["Xulosa qanday?","Mulohazalar natijasi","Gap|Belgi|Raqam"],["Hech bir A B emas. B C bo‘lsa?","A C ham emas","A=C|A=B|Noma’lum"],["Noto‘g‘ri mantiqiy natija?","Ziddiyatli xulosa","Dalilli|Aniq|To‘g‘ri"],["Mantiqiy ketma-ketlik?","A,B,C","Boshqacha|Tasodifiy|Aralash"],["Sabab va oqibat misoli?","Yomg‘ir — yer nam","Quyosh — ovoz|Kitob — musiqa|Rang — vaqt"]
  ]}
];

let student = null;
let currentSubject = null;
let questions = [];

const gradeSubjects = {
  1: [["Matematika","Matematika","∑"],["Ona tili","Ona tili","Aa"],["O‘qish","Adabiyot","A"],["Tabiat","Biologiya","❧"],["Ingliz tili","Ingliz tili","EN"],["Tasviriy san’at","Adabiyot","A"],["Musiqa","Adabiyot","♫"],["Mehnat","Texnologiya","⚙"]],
  2: [["Matematika","Matematika","∑"],["Ona tili","Ona tili","Aa"],["O‘qish","Adabiyot","A"],["Tabiat","Biologiya","❧"],["Ingliz tili","Ingliz tili","EN"],["Tasviriy san’at","Adabiyot","A"],["Musiqa","Adabiyot","♫"],["Mehnat","Texnologiya","⚙"]],
  3: [["Matematika","Matematika","∑"],["Ona tili","Ona tili","Aa"],["O‘qish","Adabiyot","A"],["Tabiat","Biologiya","❧"],["Ingliz tili","Ingliz tili","EN"],["Rus tili","Rus tili","RU"],["Tasviriy san’at","Adabiyot","A"],["Musiqa","Adabiyot","♫"],["Mehnat","Texnologiya","⚙"]],
  4: [["Matematika","Matematika","∑"],["Ona tili","Ona tili","Aa"],["Adabiyot","Adabiyot","A"],["Tabiat","Biologiya","❧"],["Tarix","Tarix","⌛"],["Ingliz tili","Ingliz tili","EN"],["Rus tili","Rus tili","RU"],["Informatika","Informatika","<>"],["Tasviriy san’at","Adabiyot","A"],["Musiqa","Adabiyot","♫"],["Mehnat","Texnologiya","⚙"]],
  5: [["Matematika","Matematika","∑"],["Ona tili","Ona tili","Aa"],["Adabiyot","Adabiyot","A"],["Tarix","Tarix","⌛"],["Geografiya","Geografiya","◎"],["Biologiya","Biologiya","❧"],["Ingliz tili","Ingliz tili","EN"],["Rus tili","Rus tili","RU"],["Informatika","Informatika","<>"],["Musiqa","Adabiyot","♫"],["Tasviriy san’at","Adabiyot","A"],["Texnologiya","Texnologiya","⚙"]],
  6: [["Matematika","Matematika","∑"],["Ona tili","Ona tili","Aa"],["Adabiyot","Adabiyot","A"],["Tarix","Tarix","⌛"],["Geografiya","Geografiya","◎"],["Biologiya","Biologiya","❧"],["Fizika","Fizika","⚛"],["Ingliz tili","Ingliz tili","EN"],["Rus tili","Rus tili","RU"],["Informatika","Informatika","<>"],["Texnologiya","Texnologiya","⚙"]]
};

for (let grade = 7; grade <= 11; grade++) {
  gradeSubjects[grade] = [["Matematika","Matematika","∑"],["Ona tili","Ona tili","Aa"],["Adabiyot","Adabiyot","A"],["Tarix","Tarix","⌛"],["Jahon tarixi","Jahon tarixi","🌐"],["Geografiya","Geografiya","◎"],["Biologiya","Biologiya","❧"],["Fizika","Fizika","⚛"],["Kimyo","Kimyo","⚗"],["Geometriya","Geometriya","△"],["Ingliz tili","Ingliz tili","EN"],["Rus tili","Rus tili","RU"],["Informatika","Informatika","<>"],["Huquq","Huquq","⚖"],["Iqtisodiyot","Iqtisodiyot","₽"],["Ekologiya","Ekologiya","♻"]];
}

let selectedSubjectIndex = null;

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => screen.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

const registrationForm = document.getElementById("registrationForm");
registrationForm.addEventListener("submit", event => {
  event.preventDefault();
  student = {
    firstName: document.getElementById("firstName").value.trim(),
    lastName: document.getElementById("lastName").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    grade: document.getElementById("grade").value
  };
  document.getElementById("studentBadge").innerHTML = `${student.firstName} ${student.lastName}<br><small>${student.grade} · ${student.phone}</small>`;
  document.getElementById("headerStatus").textContent = `${student.grade} · test rejimi`;
  document.getElementById("otherStudentButton").classList.add("visible");
  document.getElementById("backButton").classList.add("visible");
  renderSubjects();
  showScreen("subjectScreen");
});

function renderSubjects() {
  const grade = getGradeNumber();
  const availableSubjects = gradeSubjects[grade] || gradeSubjects[5];

  document.getElementById("subjectsGrid").innerHTML = availableSubjects.map((subject, index) => `
    <button class="subject-card" type="button" data-index="${index}">
      <span class="number">${String(index + 1).padStart(2, "0")}</span>
      <span class="subject-icon">${subject[2]}</span>
      <strong>${subject[0]}</strong>
      <span>${student.grade} · 15 ta savol</span>
    </button>
  `).join("");

  document.querySelectorAll(".subject-card").forEach(card => {
    card.addEventListener("click", () => openDifficulty(Number(card.dataset.index)));
  });
}

selectedSubjectIndex = null;

function openDifficulty(index) {
  const grade = getGradeNumber();
  const subject = (gradeSubjects[grade] || gradeSubjects[5])[index];
  selectedSubjectIndex = subject;
  document.getElementById("difficultySubjectName").textContent = subject[0];
  const modal = document.getElementById("difficultyModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeDifficulty() {
  const modal = document.getElementById("difficultyModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

document.getElementById("closeDifficulty").addEventListener("click", closeDifficulty);

document.getElementById("difficultyModal").addEventListener("click", event => {
  if (event.target === event.currentTarget) closeDifficulty();
});

document.querySelectorAll(".difficulty-card").forEach(card => {
  card.addEventListener("click", () => {
    if (selectedSubjectIndex !== null) {
      closeDifficulty();
      startTest(selectedSubjectIndex, card.dataset.difficulty);
    }
  });
});

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function getGradeNumber() {
  if (!student || !student.grade) return 5;
  return Number(student.grade.match(/\d+/)?.[0] || 5);
}

function getGradeQuestionBank(bank, difficulty = "medium") {
  const grade = getGradeNumber();

  // 1–2, 3–4, 5–6, 7–9 va 10–11 sinflar turli savol masshtabida ishlaydi.
  let gradeOffset;
  if (grade <= 2) gradeOffset = 0;
  else if (grade <= 4) gradeOffset = 3;
  else if (grade <= 6) gradeOffset = 6;
  else if (grade <= 9) gradeOffset = 9;
  else gradeOffset = 12;

  const difficultyOffset = { easy: 0, medium: 2, hard: 4 }[difficulty] ?? 2;
  const offset = (gradeOffset + difficultyOffset) % bank.length;

  const gradePool = bank.map((_, index) => bank[(index + offset) % bank.length]);
  return shuffle(gradePool).slice(0, 15);
}

function startTest(selectedSubject, difficulty = "medium") {
  const sourceName = selectedSubject[1];
  const sourceSubject = subjects.find(subject => subject.name === sourceName) || subjects[0];
  currentSubject = { name: selectedSubject[0], bank: sourceSubject.bank };
  questions = getGradeQuestionBank(currentSubject.bank, difficulty).map(item => {
    const wrong = item[2].split("|");

    // Savollar darajasiga qarab variantlar soni ham o'zgaradi.
    const optionCount = { easy: 2, medium: 3, hard: 4 }[difficulty] || 3;
    const selectedWrong = shuffle(wrong).slice(0, optionCount - 1);

    return {
      text: item[0],
      correct: item[1],
      options: shuffle([item[1], ...selectedWrong])
    };
  });
  currentIndex = 0;
  answers = Array(15).fill(null);

  const difficultyMinutes = { easy: 15, medium: 12, hard: 10 };
  const difficultyNames = { easy: "OSON", medium: "O‘RTАCHA", hard: "QIYIN" };
  const difficultyName = difficultyNames[difficulty] || "O‘RTАCHA";
  timeLeft = difficultyMinutes[difficulty] * 60;

  document.getElementById("testSubjectLabel").textContent = `${student.grade.toUpperCase()} · ${difficultyName}`;
  document.getElementById("testSubjectName").textContent = currentSubject.name;
  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  document.getElementById("timer").textContent = `${minutes}:00`;
  showScreen("testScreen");
  document.getElementById("downloadVideoButton").disabled = true;
  startCameraRecording();
  renderQuestion();
  clearInterval(timerInterval);
  timerInterval = setInterval(updateTimer, 1000);
}

function updateTimer() {
  timeLeft--;
  if (timeLeft <= 0) {
    timeLeft = 0;
    finishTest();
  }
  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");
  document.getElementById("timer").textContent = `${minutes}:${seconds}`;
}

function renderQuestion() {
  const question = questions[currentIndex];
  document.getElementById("questionNumber").textContent = `${currentIndex + 1}-SAVOL`;
  document.getElementById("progressText").textContent = `${currentIndex + 1} / 15`;
  document.getElementById("progressBar").style.width = `${((currentIndex + 1) / 15) * 100}%`;
  document.getElementById("questionText").textContent = question.text;
  document.getElementById("answersList").innerHTML = question.options.map((option, index) => `
    <button class="answer ${answers[currentIndex] === option ? "selected" : ""}" type="button" data-option="${option}">
      <span class="answer-letter">${String.fromCharCode(65 + index)}</span>
      <span>${option}</span>
    </button>
  `).join("");
  document.querySelectorAll(".answer").forEach(button => {
    button.addEventListener("click", () => {
      answers[currentIndex] = button.dataset.option;
      document.querySelectorAll(".answer").forEach(item => item.classList.remove("selected"));
      button.classList.add("selected");
    });
  });
  document.getElementById("prevButton").disabled = currentIndex === 0;
  document.getElementById("nextButton").textContent = currentIndex === 14 ? "Natijani ko‘rish →" : "Keyingi →";
}

document.getElementById("prevButton").addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
  }
});

document.getElementById("nextButton").addEventListener("click", () => {
  if (currentIndex < 14) {
    currentIndex++;
    renderQuestion();
  } else {
    finishTest();
  }
});

document.getElementById("exitTest").addEventListener("click", () => {
  if (confirm("Testdan chiqishni xohlaysizmi? Natijalar saqlanmaydi.")) {
    clearInterval(timerInterval);
    stopCameraRecording();
    showScreen("subjectScreen");
  }
});

function finishTest() {
  clearInterval(timerInterval);
  stopCameraRecording();
  let correct = 0;
  questions.forEach((question, index) => {
    if (answers[index] === question.correct) correct++;
  });
  const wrong = 15 - correct;
  const percent = Math.round(correct / 15 * 100);
  document.getElementById("resultName").textContent = `${student.firstName} ${student.lastName}`;
  document.getElementById("resultSubject").textContent = `${currentSubject.name} · ${student.grade} · ${student.phone}`;
  document.getElementById("scoreText").textContent = `${correct}/15`;
  document.getElementById("correctCount").textContent = correct;
  document.getElementById("wrongCount").textContent = wrong;
  document.getElementById("percentCount").textContent = `${percent}%`;
  document.getElementById("resultBadge").textContent = percent >= 86 ? "A" : percent >= 70 ? "B" : percent >= 55 ? "C" : "D";
  document.getElementById("headerStatus").textContent = "Test natijasi tayyor";
  stopCameraRecording();
  showScreen("resultScreen");
}

document.getElementById("restartButton").addEventListener("click", () => {
  showScreen("subjectScreen");
  document.getElementById("headerStatus").textContent = `${student.grade} · yangi test`;
});

document.getElementById("otherStudentButton").addEventListener("click", () => {
  clearInterval(timerInterval);
  stopCameraRecording();
  student = null;
  currentSubject = null;
  questions = [];
  currentIndex = 0;
  answers = [];
  timeLeft = 15 * 60;
  selectedSubjectIndex = null;

  registrationForm.reset();
  document.getElementById("studentBadge").textContent = "";
  document.getElementById("headerStatus").textContent = "Imtihon uchun ro‘yxatdan o‘ting";
  document.getElementById("otherStudentButton").classList.remove("visible");
  document.getElementById("backButton").classList.remove("visible");
  closeDifficulty();
  showScreen("registrationScreen");
});

document.getElementById("backButton").addEventListener("click", () => {
  if (document.getElementById("difficultyModal").classList.contains("open")) {
    closeDifficulty();
  } else if (document.getElementById("testScreen").classList.contains("active")) {
    clearInterval(timerInterval);
    stopCameraRecording();
    showScreen("subjectScreen");
  } else if (document.getElementById("resultScreen").classList.contains("active")) {
    showScreen("subjectScreen");
  } else if (document.getElementById("subjectScreen").classList.contains("active")) {
    student = null;
    registrationForm.reset();
    document.getElementById("headerStatus").textContent = "Imtihon uchun ro‘yxatdan o‘ting";
    document.getElementById("otherStudentButton").classList.remove("visible");
    document.getElementById("backButton").classList.remove("visible");
    showScreen("registrationScreen");
  }
});

let timerInterval = null;
let timeLeft = 15 * 60;
let cameraStream = null;
let mediaRecorder = null;
let recordedChunks = [];
let recordingUrl = null;

async function startCameraRecording() {
  const preview = document.getElementById("cameraPreview");
  const status = document.getElementById("cameraStatus");
  const downloadButton = document.getElementById("downloadVideoButton");

  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
    status.textContent = "Kamera qo‘llab-quvvatlanmadi";
    alert("Bu brauzer kamera va video yozishni qo‘llab-quvvatlamaydi.");
    return;
  }

  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
      audio: true
    });
    preview.srcObject = cameraStream;

    recordedChunks = [];
    const supportedType = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"]
      .find(type => MediaRecorder.isTypeSupported(type)) || "";
    mediaRecorder = new MediaRecorder(cameraStream, supportedType ? { mimeType: supportedType } : undefined);
    const recordingMimeType = mediaRecorder.mimeType || "video/webm";

    mediaRecorder.addEventListener("dataavailable", event => {
      if (event.data.size > 0) recordedChunks.push(event.data);
    });

    mediaRecorder.addEventListener("stop", () => {
      if (recordedChunks.length === 0) return;
      if (recordingUrl) URL.revokeObjectURL(recordingUrl);
      const blob = new Blob(recordedChunks, { type: recordingMimeType });
      recordingUrl = URL.createObjectURL(blob);
      downloadButton.disabled = false;
      status.textContent = "Yozuv tayyor";
    });

    mediaRecorder.start();
    status.textContent = "Yozilmoqda";
  } catch (error) {
    status.textContent = "Kameraga ruxsat berilmadi";
    alert("Testni yozib olish uchun kamera va mikrofon ruxsatini bering.");
  }
}

function stopCameraRecording() {
  const preview = document.getElementById("cameraPreview");
  const status = document.getElementById("cameraStatus");

  if (mediaRecorder && mediaRecorder.state !== "inactive") {
    mediaRecorder.stop();
  }
  mediaRecorder = null;

  if (cameraStream) {
    cameraStream.getTracks().forEach(track => track.stop());
    cameraStream = null;
  }
  preview.srcObject = null;
  status.textContent = "Kamera yopildi";
}

document.getElementById("downloadVideoButton").addEventListener("click", () => {
  if (!recordingUrl) return;
  const name = `${student?.firstName || "oquvchi"}-${student?.lastName || "test"}-${Date.now()}.webm`;
  const link = document.createElement("a");
  link.href = recordingUrl;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
});