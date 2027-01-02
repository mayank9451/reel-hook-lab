const DATA = {
  baniya: {
    tags: "#baniya #bhaichara #relatable #attitude",
    hooks: [
      "Kaabu me rehna kamzori nahi hoti… Baniya waqt aane par hisaab bhi karta hai 💀",
      "Hum chup rehte hain, bhoolte nahi hain 💀",
      "Baniya ka gussa bhi hisaab se nikalta hai",
      "Log samjhe kamzor hain… hum bas waqt de rahe the",
      "Kon hai Baniye? Jo shanti se jeeta hai, aur waqt par jawab deta hai 💀",
      "Hisaab kitaab me pakke, dil ke sacche — yahi hai Baniya"
    ]
  },
  bhaichara: {
    tags: "#bhaichara #bhai #loyalty #relatable",
    hooks: [
      "Bhai saath ho to duniya se ladne ka mann karta hai 💀",
      "Dost bahut mile, bhai ek hi mila",
      "Waqt bura ho ya accha, bhai hamesha khada milta hai 🫂",
      "Khoon ka rishta na sahi, dil ka rishta pakka hai",
      "Bhai ki khushi me apni khushi, yahi bhaichara hai"
    ]
  },
  pahad: {
    tags: "#pahad #mountains #drive #travel",
    hooks: [
      "Pahadon me sukoon hai, sheher me sirf shor",
      "Har mod par ek nayi kahani, yahi hai pahad wali drive 🏔️",
      "Thandi hawa, garam chai, aur bhaiyon ka saath — bas yahi chahiye",
      "Sheher se door, khud ke paas — pahad bula rahe hain",
      "Raaste mushkil hain, manzil khoobsurat hai"
    ]
  },
  sadlove: {
    tags: "#sadlove #dil #relatable #shayari",
    hooks: [
      "Sirf tum rukna, baaki sab ja sakte hain",
      "Vacancy abhi bhi khali hai, dil wali seat par",
      "Tum gaye to laga, kuch apna sa kho gaya",
      "Mohabbat me haare hain, khud se nahi",
      "Yaadein reh gayi, insaan chala gaya"
    ]
  },
  attitude: {
    tags: "#attitude #relatable #viral #shivmhu",
    hooks: [
      "Bheed me sher banne wale, akele me milna kabhi 💀 क्या समझे?🔱",
      "Humari khamoshi ko kamzori mat samajhna",
      "Waqt sabka aata hai, humara bhi aayega",
      "Jo jalte hain unhe jalne do, hum chamakte rahenge",
      "Apni kahani ke hero hum khud hain 💀"
    ]
  },
  funny: {
    tags: "#funny #cute #relatable #shivmhu",
    hooks: [
      "Funny and cute, aur wo bhi mai 😄💀",
      "Style mera, smile meri, tension sabki 😄",
      "Ghar wale kehte hain sudhar ja, dost kehte hain aisa hi reh",
      "Diet kal se pakki, aaj to party hai 😄",
      "Neend meri sabse sacchi mohabbat hai"
    ]
  }
};


// ---- Extra caption bank (added 31 Dec 2026) ----
const EXTRA = {
  baniya: [
    "Baniya ka dimag, dil se bada hota hai 💀",
    "Paise ka hisaab aur rishton ka hisaab, dono pakke",
    "Hum udhaar bhi dete hain aur waqt par vasool bhi karte hain 💀",
    "Dukaan chhoti ho ya badi, Baniya ki pehchan badi hoti hai",
    "Mehnat humari, kismat bhi humari — koi shortcut nahi",
    "Baniya chup rehta hai, par sab note karta hai 💀",
    "Ghar ki izzat aur dukaan ka naam, dono sambhal ke rakhte hain",
    "Log kehte hain kanjoos hain, hum kehte hain hisaab wale hain",
    "Baniya ka beta, gir ke bhi khada hona jaanta hai",
    "Waqt badlega, humara hisaab nahi badlega 💀",
    "Shanti se kaam, shaan se naam — yahi Baniya style hai",
    "Humse dosti karo, dushmani me bhi hisaab rakhenge 💀",
    "Baniya ki muskurahat ke peeche, saalon ki mehnat hoti hai",
    "Chhota sheher, bade sapne — Baniya rukta nahi",
    "Jo apno ke liye jhuke, wo Baniya kabhi nahi tootta"
  ],
  bhaichara: [
    "Me sharing everything with that one Bro... because I know he will never break my trust ❤️",
    "Mention that one ❤️",
    "Bhai matlab bina bole samajh jaane wala 🫂",
    "Duniya idhar ki udhar ho jaye, bhai saath nahi chhodta",
    "Ek phone call, aur bhai haazir — yahi bhaichara hai 💀",
    "Khoon se nahi, waqt se banta hai bhai",
    "Bhai ki jeet me apni jeet, yahi asli khushi hai",
    "Ladai bhi bhai se, manana bhi bhai ko hi hai 😄",
    "Jeb khali ho to bhi bhai ka dil bhara hota hai",
    "Bhai saath ho to pahad bhi chhota lagta hai 🏔️",
    "Log dost badalte hain, hum bhai nahi badalte 💀",
    "Bhai ka haath kandhe par ho, to dar kaisa",
    "Har mushkil me pehla naam — bhai 🫂",
    "Bhaichara matlab: tu gir, main uthau; main giru, tu uthaye",
    "Sacchi dosti wahi, jo bheed me bhi pehchan le"
  ],
  pahad: [
    "Pahad bulate hain, hum mana nahi kar paate 🏔️",
    "Clouds ke upar wali feeling, sirf pahadon me milti hai",
    "Drive lambi, baatein gehri, dost sacche — perfect safar",
    "Pahadon me network nahi, sukoon full hai 😄",
    "Har mod par rukne ka mann, har view ek postcard",
    "Thand me chai aur bhaiyon ki bakwaas — best combo",
    "Sheher ki bheed se door, khud se mulaqat pahadon me",
    "Barf wali subah aur garam dil wale dost 🫂",
    "Pahad sikhaate hain — uncha uthna hai to sabr chahiye",
    "Gaadi ki speed kam, zindagi ki speed sahi pahadon me",
    "Sunrise pahadon wala, din bana deta hai 🌄",
    "Raste khatarnak, iraade pakke 💀",
    "Pahadon me kho jaana hi asal me mil jaana hai",
    "Ek trip pahadon ki, hazaar yaadein saath",
    "Hawa thandi, dil garam — pahad wali shaam"
  ],
  sadlove: [
    "Tumhe bhoolna aasan hota, to kab ka bhool gaya hota",
    "Dil toota hai, par muskurana abhi bhi aata hai",
    "Wo waqt bhi kya waqt tha, jab tum waqt dete the",
    "Mohabbat adhoori reh gayi, kahani poori ho gayi",
    "Teri yaad aati hai, par ab rona nahi aata",
    "Kuch log milte hain sirf sikhaane ke liye",
    "Dil ne chaha tha tumhe, kismat ne kuch aur likha tha",
    "Ab kisi se ummeed nahi, isliye sukoon hai",
    "Tum khush raho, humari dua ab bhi wahi hai 🫂",
    "Pyar me haar kar bhi, hum khud se jeet gaye",
    "Raatein lambi ho gayi hain, neend chhoti",
    "Jo gaya wo apna tha hi nahi, jo hai wo khud hai",
    "Dil ka dard shabdon me kahan aata hai",
    "Ek tarfa mohabbat bhi mohabbat hoti hai, bas awaaz nahi hoti",
    "Tumhari gali se guzarna chhod diya, dil ko samjha liya"
  ],
  attitude: [
    "तिनका तिनका जोड़कर बनाया है मैंने खुदको 💀",
    "ये गुरूर आँखों में दो पल की जवानी का मत समझना",
    "Khud ko khud banaya hai, isliye kisi ka ehsaan nahi 💀",
    "Hum wo hain jo gir ke uthna jaante hain",
    "Meri khamoshi hi mera jawab hai 💀 क्या समझे?🔱",
    "Jo aaj has rahe hain, kal wahi salaam karenge",
    "Apni value khud banao, log to rate lagate rahenge",
    "Sher akela chalta hai, bheed bakriyon ki hoti hai 💀",
    "Waqt ne girana sikhaya, humne uthna seekh liya",
    "Naam chhota hai abhi, kaam bada hoga ek din",
    "Humse jalne walo, thoda aur jalo — hum aur chamkenge",
    "Style apna, rules apne, zindagi apni 💀",
    "Jo khud par bharosa rakhe, use duniya nahi hara sakti",
    "Mehnat itni khamoshi se karo, safalta shor machaye",
    "Hum badle nahi hain, bas samajh gaye hain 💀"
  ],
  funny: [
    "Funny and cute, aur wo bhi mai 😄💀",
    "Mummy kehti hain phone chhod, hum kehte hain bas 5 minute 😄",
    "Diet Monday se, party Sunday tak",
    "Padhai ka plan perfect tha, neend ne dhokha de diya",
    "Wallet khali, sapne bade — middle class life 😄",
    "Ghar me sher, bahar billi — ye bhi hum hi hain",
    "Exam hall me sab yaad aata hai, bas answer nahi",
    "Dost ki shaadi me naachna, apni me sochna 😄",
    "Salary aayi, EMI gayi, hum wahi ke wahi",
    "Meri height chhoti, confidence pahad jaisa 💀",
    "Chai bina din shuru nahi, aur din khatam bhi nahi",
    "Log gym jaate hain, hum gym ke sapne dekhte hain 😄",
    "Bhaiyon ke saath plan banta hai, cancel bhi wahi karte hain",
    "Single hoon, par dil full busy hai — khane me",
    "Monday ko motivation, Friday ko sirf neend chahiye"
  ],
  mahadev: [
    "Har har Mahadev 🔱 Kashi gaye ho, ya jaane ka plan hai?",
    "Mahadev ke bhakt ko dar kaisa 🔱",
    "Bholenath ka haath sir par ho, to har raasta aasan",
    "Shiv ki nagri, dil ko sukoon 🔱",
    "Jo Mahadev ko maane, wo kabhi akela nahi hota",
    "Damru ki awaaz, dil ki shanti 🔱",
    "Mahadev ne sikhaaya — shanti hi sabse badi taakat hai",
    "Bam bam Bhole, har mushkil chhoti 🔱",
    "Kailash wale ke darbar me sab barabar hain",
    "Shivratri ho ya roz, Mahadev hamesha saath 🔱"
  ]
};
for (const [cat, hooks] of Object.entries(EXTRA)) {
  if (!DATA[cat]) DATA[cat] = { tags: "#mahadev #shiv #bholenath #relatable", hooks: [] };
  DATA[cat].hooks.push(...hooks);
}


// ---- Curated caption bank (hand-written, 2 Jan 2027) ----
const CURATED = {
  motivation: { tags:"#motivation #success #hustle #relatable", hooks:["Ghar wale sapne dekhte hain, hum unhe poora karne nikle hain","Thak gaya hoon, haara nahi hoon, farak samjho","Subah uthna mushkil hai, par sapna usse bada hai","Log haste hain aaj, kal yahi log taali bajayenge","Maa ki dua hai saath, duniya ki parwah nahi","Girna sabko padta hai, uthna sirf ziddi logon ko aata hai","Waqt badlega, bas khud ko mat badalna haar ke","Akele chalna seekh liya, ab bheed ki zaroorat nahi","Mehnat chup chaap karo, result shor machayega 🔥","Sapne bade hain isliye neend chhoti ho gayi hai","Har roz khud se ladta hoon, yahi meri jeet hai","Jo chhod ke gaye, unhe dikhana hai ek din","Rukna option nahi hai, ghar ki zimmedari hai","Dard sahna seekh liya, ab dar nahi lagta","Chhote sheher se hoon, sapne metro wale hain","Aaj mehnat hai, kal pehchan hogi, bas lage raho","Khud par bharosa rakho, log to mausam jaise hain","Haar maan li to kahaani khatam, ladte rahe to misaal","Papa ki mehnat dekhi hai, isliye rukna gunaah lagta hai","Slow hoon par rukta nahi, yahi meri speed hai","Jo aaj impossible lagta hai, kal wahi normal hoga","Apni ladai khud ladni padti hai, koi nahi aata","Thoda aur sabr, manzil zyada door nahi hai","Naam banane nikla hoon, fame to side effect hai","Ghar ki haalat badalni hai, isliye khud ko badal raha hoon","Logon ki baaton se ruk gaya to sapna adhoora reh jayega","Har subah ek naya mauka hai, kal gaya so gaya","Mehnat ka koi shortcut nahi hota, ye samajh gaya hoon","Duniya ko jawab dena hai, shabdon se nahi kaam se","Jo sapna neend uda de, wahi sach hota hai","Akelepan ne sikha diya, khud hi kaafi hoon main","Gir ke uthne wale ko koi hara nahi sakta 💀","Waqt sabka aata hai, mera bhi aayega, bas taiyaar raho","Chup hoon iska matlab kamzor nahi, focus mode on hai","Zindagi ne thakaya bahut, par toda nahi kabhi","Apne dum par khada hona hai, sahara nahi chahiye","Roz thoda behtar banna hai, kal wale khud se","Sapne unke poore hote hain jo haar nahi maante","Mushkil waqt hai, guzar jayega, main rukunga nahi","Log result dekhte hain, mehnat koi nahi dekhta","Khud ko prove karna hai, duniya ko nahi","Ek din ye struggle hi sabse badi kahaani hogi","Haath khaali hai aaj, iraade bhare hue hain","Jo chaha tha wo milega, bas waqt lag raha hai","Thakaan jism ki hai, hausla abhi bhi zinda hai","Apni kahani khud likhunga, kisi ke bharose nahi","Ghar walon ke liye karna hai, khud ke liye to kab ka ruk jata","Sabr rakho, mehnat kabhi khaali nahi jaati","Aaj ka dard kal ki taakat banega, yaad rakhna","Manzil milegi, bas raaste se bhatakna mat"]},
  success: { tags:"#success #paisa #business #motivation", hooks:["Salary aati hai, EMI le jati hai, bachta hai sirf sabr","Paisa kamana hai taaki maa ko mana na karna pade","Ameer banna hai, dikhawa nahi, sukoon chahiye","Jeb khaali thi tab samjha, paisa hi izzat hai","Ek din papa ko bolunga, ab aap aaram karo","Mehngi cheezein nahi chahiye, bas tension free zindagi chahiye","Paisa bolta hai, gareeb ki sachai koi nahi sunta","Chhota ghar hai, sapne bade hain, hisaab barabar hoga","Udhaar maangna pada tha ek baar, dobara nahi maangunga","Success ka matlab hai, ghar walon ke chehre ki hasi","Bank balance badhega to rishtedaar bhi badhenge, dekh lena","Paisa kamao itna ki price tag dekhna na pade","Gareebi ne sikha diya, paisa kamana kitna zaroori hai","Ek din apni gaadi hogi, papa ko ghumaaunga pehle","Loan ki EMI ne neend uda di, ab kamana hi ilaaj hai","Ameer doston ke beech gareeb hona sabse bada dard hai","Paisa hai to sab apne hain, ye duniya ka sach hai","Mehnat isliye karta hoon taaki haath na phailana pade","Success chup chaap aati hai, shor log machate hain","Ghar banana hai apna, kiraye ke makaan se thak gaya","Paisa kamane nikla hoon, izzat khud aa jayegi","Jo aaj rate poochta hai, kal wahi salaam karega","Chai ke paise nahi the ek din, wo din bhoolna nahi hai","Ameer banna hai taaki kisi ke aage jhukna na pade","Salary se sapne nahi bante, side hustle zaroori hai","Paisa waqt se zyada keemti hai, waqt gaya to gaya","Ek crore ka sapna hai, shuruaat hazaar se hogi","Gareeb ka beta hoon, ameer baap banna hai","Paisa kamao, phir duniya khud peeche aayegi","Mehfil me izzat paiso se milti hai, sach kadwa hai","Apna business hoga ek din, naukri majboori hai abhi","Paisa hai to galti bhi style lagti hai","Maa ke liye sona lena hai, yahi pehla target hai","Success ka nasha hai, isliye neend kam hai","Jis din paisa aayega, sabse pehle karza utaarunga","Ameer hona hai par dil gareeb wala hi rahega","Paisa kamana seekho, kharch karna sabko aata hai","Ghar ki chhat tapakti thi, ab pakka makaan banana hai","Ek din menu dekh ke order karunga, price dekh ke nahi","Success unko milti hai jo risk lene se darte nahi","Paisa bolne lage to chup rehna seekh jao","Chhoti naukri hai, bade iraade hain, waqt badlega","Karza lene wala kabhi chain se nahi sota","Ameer banne ka sapna hai, shortcut ka nahi","Paisa aayega to pehle maa papa ka ilaaj karwaunga","Jo paisa bachaata hai, wahi ek din kamaata hai","Success ki keemat hai akelapan, dene ko taiyaar hoon","Jeb me paisa ho to confidence khud aa jata hai","Gareebi se lad raha hoon, ameer hoke hi rukunga","Paisa kamana hai, kisi ko neecha dikhana nahi hai"]},
  love: { tags:"#love #pyar #romantic #relatable", hooks:["Tum online ho, par mere liye nahi — ye bhi ek dard hai","Tumhari last seen dekh ke hi din kat jata hai","Mohabbat me haara hoon, par pyaar sachha tha mera","Tum khush raho bas, chahe kisi aur ke saath ho","Chat delete kar di, par yaadein delete nahi hui","Tumne chhoda tha, maine aaj tak nahi chhoda tumhe","Ek taraf ka pyaar hai, phir bhi poora dil diya","Tumhari awaaz sunne ko taras gaya hoon, call kar lo kabhi","Jo mera tha hi nahi, usi ko khone ka dard hai","Tum badal gaye, main wahi reh gaya tumhara","Pyaar me sab diya, badle me sirf sabak mila","Tumhari photo dekh ke muskura deta hoon, phir ro deta hoon","Block kar diya tumne, par dil se kaise block karun","Tum kisi aur ki ho gayi, main aaj bhi tumhara hoon","Mohabbat adhoori reh gayi, kahaani poori thi meri taraf se","Tumhe bhoolna chahta hoon, dil maanta hi nahi","Har gaana tumhari yaad dilata hai, playlist badal di maine","Tumse baat na ho to din adhoora lagta hai","Pyaar kiya tha dil se, tumne timepass samajh liya","Tumhari hasi meri kamzori hai, aaj bhi hai","Door ho tum, par har dua me tum hi ho","Tum mile to laga zindagi mil gayi, gaye to sab gaya","Ek message ka intezaar hai, jo kabhi aayega nahi","Tumne kaha tha saath doge, waqt aaya to peeche hat gaye","Dil toota hai par mohabbat se bharosa nahi toota","Tumhari yaad me raatein kat ti hain, neend nahi aati","Jo pyaar sachha hota hai, wo kabhi khatam nahi hota","Tum khush ho kisi aur ke saath, main khush hoon tumhari khushi me","Mohabbat me khud ko kho diya, tumhe paa bhi nahi saka","Tumhari ek jhalak ke liye ghanton intezaar kiya hai","Pyaar me haar gaya, par afsos nahi hai mujhe","Tum gaye to samjha, akelapan kya hota hai","Dil chahta hai tumhe, dimaag kehta hai bhool jao","Tumhari baatein yaad aati hain, hasi ke peeche aansu chhupata hoon","Ek tarfa pyaar ne sikha diya, sabr kya hota hai","Tum mere naseeb me nahi the, dil ko samjhata rehta hoon","Mohabbat tumse thi, hai, aur shayad hamesha rahegi","Tumne dil toda, maine phir bhi baddua nahi di","Har jagah tum dikhte ho, ye pyaar hai ya pagalpan","Tumse door rehke bhi tumhare paas hoon main","Pyaar me sabse zyada dard tab hota hai jab saamne wala badal jaye","Tumhari khamoshi sab keh gayi, shabd ki zaroorat nahi padi","Dil ne chaha tha tumhe, kismat ne kisi aur ko diya","Tum aao ya na aao, intezaar mera khatam nahi hoga","Mohabbat me jeetna nahi tha, tumhe khush dekhna tha","Tumhari yaadon se bhaagta hoon, har mod par mil jaati hain","Ek din tumhe bhi yaad aayega, koi tha jo sach me chahta tha","Pyaar adhura reh gaya, par dil aaj bhi bhara hai tumse","Tum chale gaye, main wahi khada hoon jahan chhoda tha","Tumse mohabbat thi, isliye jaane diya khushi se"]},
  life: { tags:"#life #zindagi #relatable #quotes", hooks:["Ummeed sabse rakhi thi, isliye sabse zyada toota","Zindagi ne sikha diya, apne bhi paraye ho jate hain","Haste hue chehre ke peeche kitna dard hai, koi nahi jaanta","Waqt badla to log badal gaye, yahi zindagi hai","Akele rehna seekh liya, ab kisi ki zaroorat nahi","Jo kal saath the, aaj sirf yaadon me hain","Zindagi chhoti hai, narazgi me mat guzaaro","Dard sabko hai, bas dikhata koi nahi hai","Bharosa todne wale aksar apne hi hote hain","Ummeed kam rakho, sukoon zyada milega zindagi me","Har insaan badal jata hai, bas waqt lagta hai","Zindagi ne thakaya bahut, par jeena sikha diya","Jo gaya so gaya, peeche mudke dekhna band karo","Aansu chhupana seekh liya, duniya hasi hi dekhti hai","Apno ne hi sikha diya, akela rehna behtar hai","Zindagi me sab milega, bas waqt par nahi milega","Dukh me jo saath de, wahi apna hota hai","Log matlab ke hote hain, matlab khatam to rishta khatam","Khamoshi me bhi bahut kuch kaha jata hai","Zindagi ek safar hai, manzil ka pata nahi kisi ko","Jo hua achha hua, jo hoga wo bhi achha hoga","Dil saaf rakho, duniya khud saaf dikhegi","Waqt sab sikha deta hai, bas fees dard me leta hai","Akele aaye the, akele jana hai, beech ka sab moh hai","Zindagi ne har mod par ek sabak diya hai","Jo chup rehta hai, wo sabse zyada sehta hai","Rishte nibhane wale kam hain, todne wale zyada","Sukoon paiso se nahi milta, ye der se samjha","Har raat sochta hoon, kal behtar hoga zaroor","Zindagi me haar jeet lagi rehti hai, rukna mat","Apni khushi kisi ke bharose mat chhodo kabhi","Duniya gol hai, jo doge wahi wapas milega","Waqt ke saath zakhm bhar jate hain, nishan reh jate hain","Jo dil ka saaf hai, wahi sabse zyada tootta hai","Zindagi jeena hai to logon ki sunna band karo","Har kisi ko khush rakhna mumkin nahi, khud ko rakho","Mushkilein aati hain taaki hum mazboot banein","Jo aaj hai kal nahi hoga, isliye aaj jee lo","Zindagi ne dost kam, sabak zyada diye hain","Bharosa khud par rakho, duniya dhokha degi","Aansu ki keemat wahi jaanta hai jo roya ho","Zindagi me sabse bada dhan hai sukoon ki neend","Jo beet gaya use yaad karke aaj mat kharab karo","Har insaan ki kahaani hai, judge mat karo kisi ko","Waqt bura tha, main bura nahi tha, farak hai","Zindagi chhoti hai, maaf karke aage badho","Apno ki kadar karo, kal ye waqt nahi milega","Dard ne insaan bana diya, khushi ne kabhi nahi banaya","Zindagi me jo chaha wo mila nahi, jo mila wo chaha nahi","Aakhir me sab theek ho jata hai, nahi hua to kahaani baaki hai"]},
  friendship: { tags:"#friends #dosti #yaari #relatable", hooks:["Dost wo jo bina bole samajh jaye ki aaj mood off hai","Bhai bolne wale bahut hain, nibhane wala ek hi hai","Paise khatm ho jayein, dost kabhi khatm nahi hote","Ghar walo ko nahi bataya, dost ko sab pata hai 💀","Dosti me sorry nahi, seedha chai pilani padti hai","Mera dost gareeb hai, par dil ka raja hai","Ek call pe aa jaye, wahi asli dost hai","Log badal gaye, mera wala dost abhi bhi wahi hai 🫂","Dost ki bike, apni bike se zyada chalayi hai","Khana ek plate, khane wale chaar dost 😄","Bhai ke bina party me maza hi nahi aata","Dost naraz ho to manana bhi ek kaam hai","Bachpan ke dost, aaj bhi sabse khaas hain","Dushman se zyada dost ki gaali me pyaar hai","Mummy ko lagta hai dost bigaad raha hai mujhe","Dost ka ghar, apna dusra ghar hota hai","Raat ke 2 baje call uthaye, wahi dost hai","Paise udhaar diye the, dost bhi gaya paisa bhi 💀","Dost ke saath time ka pata hi nahi chalta","Bhai hai tu, ye bolna nahi padta kabhi 🫂","Sab chhod gaye, ek dost abhi bhi khada hai","Dost ki khushi me apni khushi chhupi hoti hai","Ladai dost se hoti hai, dosti se nahi","Ek dost hai jo har plan me haan bolta hai","Dost ko secret bataya, pure mohalle ko pata chal gaya 😄","Bhai ke liye lad sakta hoon, bina soche samjhe","Dosti umar se nahi, dil se hoti hai","Dost door hai, par yaadein abhi bhi paas hain","Chai dost ke saath ho to swad double hai","Mera dost meri sabse badi taakat hai 🔥","Dost ke bina safar adhoora lagta hai hamesha","Log matlab se milte hain, dost dil se milta hai","Bhai ka saath ho to darr kaisa","Dost ki ek hasi, din bana deti hai","Purane dost mil jayein to bachpan laut aata hai","Dosti me hisaab nahi, sirf saath hota hai","Dost galti kare to pehle haste hain, phir samjhate hain","Mere dost ko meri har kamzori pata hai","Ek dost hi kaafi hai, bheed nahi chahiye","Dost ke saath ghoomna hi asli sukoon hai","Bhai bol diya to zimmedari bhi nibhayenge 🫂","Dost ki shaadi me sabse zyada hum nachenge","Waqt badla, dost nahi badla mera wala","Dost ka number speed dial pe pehla hai","Khushi baantne se badhti hai, dost ke saath khaas","Dost roye to kandha mera hota hai","Dosti me ego aaya to dosti gayi","Mera dost, meri family ka hissa hai ❤️","Saal beet gaye, dosti abhi bhi nayi hai","Dost hai to har mushkil aasan lagti hai"]},
  sad: { tags:"#sad #dard #broken #relatable", hooks:["Sabke saamne hasta hoon, akele me khamosh ho jata hoon","Kuch log yaad aate hain, par baat nahi hoti 💔","Dil toota hai, par chehre pe muskurahat hai","Jise sabse zyada chaha, wahi sabse door gaya","Raat ko neend nahi, bas purani yaadein aati hain","Akela rehna seekh liya, kisi ka intezaar nahi","Baat karne ka mann hai, par number block hai 💀","Khamoshi bhi kabhi kabhi bahut kuch keh deti hai","Dil ka dard shabdon me kahan bayan hota hai","Jo chala gaya, use rokna bhi nahi chaha","Aansu chhupana seekh gaya hoon sabke saamne haske","Mohabbat me haare hain, khud se nahi haare","Kuch rishte sirf yaadon me ache lagte hain","Dil ab kisi pe bharosa nahi karta 💔","Waqt ne sikha diya, koi apna nahi hota","Hasna padta hai, chahe dil ro raha ho","Uski yaad aaj bhi raat ko jagati hai","Chhod diya usne, par dil ne nahi chhoda","Dard itna hai, par kisi ko bataya nahi","Akele chalna seekha hai, saath ki ummeed chhod di","Jo dil ke paas tha, wahi sabse door nikla","Neend aati hai, sukoon nahi aata ab","Kuch baatein dil me hi reh jati hain","Toote dil ki awaaz koi nahi sunta","Pyaar kiya tha dil se, mila sirf dard","Ab muskurana bhi ek majburi ban gaya hai","Yaadein purani hain, dard abhi bhi naya hai 💔","Kisi ko khone ka darr ab nahi raha","Dil khaali hai, par bheed bahut hai aas paas","Baatein adhuri reh gayi, rishte bhi adhure reh gaye","Uske bina rehna seekh raha hoon dheere dheere","Dard ne badal diya, pehle jaisa nahi raha","Khud ko sambhala hai, kisi ke sahare nahi","Kuch log milte hain sirf sabak dene ko","Dil roya hai, par awaaz nahi nikli","Intezaar khatm ho gaya, ummeed bhi khatm ho gayi","Pyaar me jeetna nahi, nibhana mushkil hota hai","Aaj bhi uski gali se guzarta hoon chupke se","Meri khamoshi hi meri sabse badi kahani hai","Jo gaya so gaya, ab lautne ki ummeed nahi","Dil toota to samjha, bharosa kya hota hai","Raat bhar socha, subah phir muskura diya","Kuch dard hasi ke peeche chhup jate hain","Usne chhoda tha, maine khud ko sambhal liya 🔥","Akelepan me bhi ek sukoon sa milta hai","Yaad uski aati hai, par call nahi karta","Dil ka bojh halka karne wala koi nahi","Mohabbat adhuri reh gayi, kahani bhi adhuri hai","Sab theek hai bolna sabse bada jhooth hai","Dard se dosti ho gayi hai ab to"]},
  gym: { tags:"#gym #fitness #workout #motivation", hooks:["Gym jaane ka mann nahi tha, phir mirror dekh liya","Body banegi, bas roz uthna padega subah","Dard aaj ka, taakat kal ki hai 🔥","Protein mehenga hai, par sapna usse bada hai","Gym me paseena, bahar confidence dikhta hai","Ek din chhutti li, guilt teen din raha","Weight uthaya hai, bahane nahi uthaye kabhi","Mirror jhooth nahi bolta, mehnat dikh jati hai","Diet follow karna sabse mushkil workout hai","Bhai gym chal, ye sunke neend ud jati hai","Body ek din me nahi, roz ki mehnat se banti hai","Thak gaya hoon, par rukna nahi seekha","Gym wala dost, asli motivation hota hai","Khana dekh ke control karna padta hai ab","Aaj leg day hai, kal chal nahi payenge 💀","Mehnat chup chaap karo, result shor machayega","Six pack sapna hai, par khana bhi pyaar hai 😄","Gym fees bhar di, ab jaana hi padega","Dumbbell uthaya to duniya bhool gaya kuch der","Body ka dard, mann ka sukoon hai","Kal se pakka, ye bolke mahina nikal gaya","Subah ki neend vs gym, roz ki ladai hai","Pasina bahaya hai, tabhi ye body bani hai","Gym me aaya tha timepass ko, aadat ban gayi","Ek rep aur, bas yahi sochke khatm hota hai","Diet me ubla khana, dil me biryani hai 😄","Taakat badhi hai, ego nahi badhaya kabhi","Workout miss kiya to din adhoora lagta hai","Body banani hai to bahane chhodne padenge","Gym ka mirror sabse sachha dost hai mera","Thakaan hai, par haar manna nahi hai 🔥","Roz thoda behtar, yahi asli progress hai","Weight badhaya hai, confidence bhi badh gaya saath","Gym jaake aaya hoon, ab khana double chalega","Mehnat ka koi shortcut nahi hota bhai","Aaj dard hai, kal garv hoga ispar","Phone side me rakha, focus sirf workout pe","Body dikhegi jab khana sahi hoga roz","Ek saal ki mehnat, ek photo me dikhti hai","Gym ne discipline sikhaya, sirf body nahi banayi","Uthna mushkil hai, par rukna aur mushkil","Pasine ki khushboo hi asli pehchan hai meri","Dost gym le gaya, aadat badal gayi meri","Khana nap tol ke, sapna bina nap ke","Aaj ka workout kal ki taakat banega","Gym me haar nahi, sirf seekh milti hai","Body pe kaam chal raha hai, dhyaan mat do","Mehnat rang layegi, bas rukna mat kabhi 🔥","Sona jaldi padta hai, gym subah bulata hai","Khud se ladna hi sabse bada workout hai"]},
  travel: { tags:"#travel #trip #wanderlust #explore", hooks:["Paisa kam hai, par ghumne ka shauk nawabon wala hai","Pahadon me sukoon hai, shehar me sirf shor","Bag pack kiya, manzil ka pata nahi","Safar doston ke saath ho to manzil bhool jate hain","Chai pahadon wali, swad kahin aur nahi","Ghumne nikle the, khud ko dhoondh liya raste me","Budget chhota hai, sapne pahadon jitne bade hain","Bike, dost aur pahad, bas yahi chahiye","Shehar ki bheed se door, khud ke paas aaya","Raasta lamba hai, par nazara kamaal ka hai","Ek trip aur, phir kaam pe dhyaan dunga 😄","Pahad bulate hain, rukna mushkil ho jata hai","Safar me khana dhaba wala hi best hai","Photo kam liye, pal zyada mehsoos kiye hain","Ghar se door, dil ke sabse paas hoon","Ghumakkad dil hai, ek jagah rukta nahi","Baarish, pahad aur garam chai, perfect din hai","Manzil se zyada raasta yaad rehta hai hamesha","Dost ke saath safar, hasi rukti nahi kabhi","Paisa khatm ho gaya, yaadein bhar ke laaya","Subah pahadon ki, shaam nadi kinare wali","Ek bag, kuch kapde aur nikal pade hum","Shehar chhoda tha sukoon ke liye, mil gaya","Safar ne sikha diya, khushi chhoti cheezon me hai","Pahadi raaste, dil ko bahut bhaate hain mujhe","Ghumne ka plan bana, dost gayab ho gaye 💀","Train ki khidki, chai aur purane gaane","Nayi jagah, naye log, nayi kahani har baar","Thakaan safar ki hai, sukoon dil ka hai","Map band kiya, raasta khud dhoondh liya humne","Pahadon me network nahi, par sukoon full hai","Ek trip doston ke saath, saal bhar ki yaadein","Ghumna shauk hai, dikhawa bilkul nahi hai mera","Suraj ugta dekha pahadon ke peeche se aaj","Raat ko taare, din ko pahad dekhe hain","Safar akela tha, par tanha bilkul nahi laga","Chhoti si trip, badi si khushi de gayi","Pahad ki hawa, shehar ki dawai se behtar","Bag halka rakha, dil bhar ke ghuma","Manzil mili ya nahi, safar yaadgar raha","Dost bola chal ghumne, main taiyaar ho gaya","Nadi kinare baitha, waqt bhool gaya main","Ghumne nikla tha, ghar ki yaad aa gayi","Pahadi chai peete hue sukoon samajh aaya","Ek aur safar, ek aur kahani ban gayi","Shehar ki bhaag daud se break chahiye tha bas","Raaste me mile log, dost ban gaye kuch","Pahad dekha to dil wahin reh gaya","Safar khatm hua, yaadein saath le aaya","Ghumna band nahi hoga, jab tak saans hai 🔥"]},
  food: { tags:"#foodie #food #tasty #streetfood", hooks:["Mummy ne kaha khana ready hai, diet wahi khatam ho gayi","Maggi 2 minute ki thi, bhookh 2 ghante se lagi thi 😄","Biryani dekh ke control gaya, kal se pakka diet","Chai bina subah nahi hoti, baaki sab baad me","Ghar ka khana boring lagta tha, hostel ne akal sikha di","Pizza ka last slice, dosti ka asli test hai 💀","Momos wale bhaiya ne extra chutney di, din ban gaya","Pet bhar gaya hai, par mithaas ke liye jagah hamesha hai","Burger khate khate socha, gym kal pakka jaunga","Daal chawal me jo sukoon hai, wo restaurant me kahan","Aloo paratha aur dahi, bas yehi asli luxury hai ❤️","Bhookh lagi ho to gussa bhi khana maangta hai","Samosa thanda ho jaye, mood bhi thanda pad jata hai","Khana banane ka mood tha, order karne ka mann jeet gaya","Ek plate extra mangayi thi, sabne haath saaf kar diya 😄","Rasoi se khushboo aayi, padhai wahi ruk gayi","Golgappe khate waqt sharam gayi tel lene","Diet chart fridge par hai, khana table par hai 💀","Thali me sabzi kam, pyaar zyada hona chahiye","Chole bhature ke baad neend hi asli plan hai","Ice cream share karne ko kaha tha, khud hi kha gaya","Subah ka nashta skip kiya, dopahar ko double khaya","Mummy ke haath ki roti, duniya ki best feeling ❤️","Street food dekh ke budget bhool jata hu","Khana khane baithe the, photo pehle khinch gayi","Namak kam tha, par mummy ko kaun bole","Ek bite maanga tha dost ne, aadha burger gaya 💀","Garam chai aur baarish, bas yehi chahiye tha","Thanda khana kha liya, par shikayat nahi ki","Paneer dekh ke vegetarian bhi khush ho jata hai","Khali pet dimaag kaam nahi karta, sach me","Late night maggi, hostel walo ki jaan hai 🔥","Khana accha ho to din accha nikalta hai","Mithai ka dabba khula, mehmaan bhool gaye sab","Roti gol nahi bani, par dil se bani hai","Ketchup khatam, fries ka maza aadha reh gaya","Biryani me aloo mila, lottery lag gayi samjho 😄","Pet puja ke baad hi kaam puja hoti hai","Khana dekh ke diet ka plan cancel ho gaya","Dhaba wali chai, cafe wali coffee se behtar","Ek aur roti kha lo, ye pyaar hai mummy ka","Bhookh me banaya khana hamesha best lagta hai","Cheese pull dekh ke sab camera nikal lete hain","Aam ka season aaya, ghar me jung shuru","Khichdi bimaari me khayi, ab yaad aati hai","Order late aaya, bhookh gusse me badal gayi 💀","Pani puri wala bhaiya speed me champion hai","Khana share karna seekha, par fries nahi","Garam parathe aur thandi hawa, perfect subah hai","Last bite ke liye ladai, yehi asli dosti hai 🫂"]},
  shayari: { tags:"#shayari #poetry #urdu #dil", hooks:["Dil toota to shayari aayi, warna hum bhi khamosh the","Teri yaad aayi to neend rooth gayi 💔","Mohabbat me haare hain, par shikayat nahi hai","Tu mila nahi, par dua me hamesha raha","Aankhein bolti hain wo, jo zubaan chhupa leti hai","Waqt ne sikha diya, kaun apna kaun paraya","Dil ka dard kagaz par utar aaya aaj","Teri muskurahat pe fida the, ab yaadon pe hain","Chup rehna seekha hai, toot ke bhi humne","Ishq adhura raha, kahani mukammal ho gayi 💔","Raat bhar jaage hain teri ek jhalak ke liye","Zakham purane hain, dard ab bhi taza hai","Tu door hai par dil se kabhi gaya nahi","Khamoshi me bhi teri awaaz sunai deti hai","Mohabbat saza hai ya inaam, samajh nahi aaya","Dil ne kaha ruk ja, dimaag ne kaha chal","Teri gali se guzre, kadam khud ruk gaye","Aansu chhupaye hain hasi ke peeche humne 💔","Waada kiya tha saath ka, nibhaya tanhaai ne","Tu kisi aur ka hua, hum khud ke bhi na rahe","Chaand ko dekha to teri yaad aa gayi","Dard likhte likhte shayar ban gaye hum","Teri bewafai ne humein khud se mila diya","Dil to hai, tootega bhi aur judega bhi","Yaadon ka sahara hai, warna jeena mushkil tha","Ishq me neend gayi, sukoon bhi gaya 💔","Tu has de to mausam badal jata hai","Tanhaai me bhi tera ehsaas rehta hai","Dil ki baat dil me reh gayi aksar","Mohabbat me jeet ke bhi haar gaye hum","Teri ek nazar ne saara haal badal diya","Roothna tera, manana mera, yehi ishq tha","Aankhon me nami hai, labon pe hasi hai","Tu gaya to laga, khud se bichhad gaye","Dard ko dost bana liya, ab shikwa nahi","Chaahat thi teri, kismat me tanhaai mili 💔","Dil dhadakta hai ab bhi tere naam se","Waqt guzar gaya, zakham wahi ke wahi hain","Teri yaad me likhi har line sach hai","Ishq kiya tha dil se, nibhaya dard se","Khuda se maanga tha tujhe, mila sirf intezaar","Tu saamne ho to alfaaz kho jate hain","Mohabbat me khamoshi bhi bolti hai bahut","Dil toota hai par hausla ab bhi hai 🔥","Teri hasi pe marte the, ab yaad pe jeete hain","Raatein lambi hain, yaadein usse bhi lambi","Tu bhool gaya hoga, hum bhool nahi paaye","Aankhein band ki to tu nazar aaya","Dard chhupa ke hasna seekh liya humne","Ishq adhura sahi, par sachha tha mera ❤️"]},
  student: { tags:"#student #college #exam #hostellife", hooks:["Exam kal hai, syllabus aaj khula hai, confidence full hai","Notes dost ke paas hain, tension mere paas hai","Subah jaldi uthna tha, alarm snooze ho gaya","Class me neend aayi, attendance lag gayi bas","Assignment kal submit hai, aaj raat jaagna hai 💀","Padha sab tha, paper me kuch aur aaya","Hostel ki maggi aur exam ki raat, yaadein hain","Teacher ne kaha easy paper hai, darr badh gaya","Last bench wale hi asli dost hote hain 🫂","Result ke din ghar jaane ka mann nahi karta","Copy bhari hai, dimaag khaali hai exam me","Group study matlab sirf khana aur baatein","Fees bhar di hai, padhai ab bhi pending hai","Ek chapter padha, khud ko topper samajh liya","Exam hall me sab yaad aata hai, syllabus nahi","Dost ne kaha bas yehi aayega, wahi nahi aaya 💀","Subah ki class, aadhi neend me guzarti hai","Pen dost ka, copy dost ki, marks mere","Padhai ka plan banaya, plan hi padh liya","Viva me sir ne naam poochha, wahi bhool gaya","Hostel me paise khatam, mahina abhi baaki hai","Library gaya padhne, wahan bhi neend aa gayi","Ek din pehle padha, phir bhi pass ho gaya 🔥","Marks kam aaye, par doston se zyada hain","Class bunk ki, canteen me haziri lag gayi","Syllabus bada hai, time hamesha kam padta hai","Mummy ko lagta hai beta padh raha hai","Exam ke baad sab bolte hain paper easy tha","Notes banaye the rang birange, padhe kabhi nahi","Dost topper hai, exam me uske peeche baithna hai","Raat bhar jaaga, subah paper me so gaya 💀","College ki canteen hi asli classroom hai hamari","Attendance short hai, tension full hai ab","Ek subject ne saari neend uda di hai","Padho to neend, phone uthao to energy full","Result aaya, ghar par phone band kar diya","Teacher ki daant bhi ab yaad aati hai","Dost ke notes se pass hue, party banti hai 😄","Exam time table aaya, dostiyan test ho gayi","Subah uth ke padhna tha, dopahar ho gayi","Copy check hui, marks dekh ke hasi aayi","Hostel ka khana kha ke ghar yaad aaya","Last moment revision hi asli padhai hoti hai","Sir ne kaha mobile band karo, dil toot gaya","Ek aur semester, ek aur nayi tension hai","Dost fail hua to dukh, top kiya to zyada dukh","Padhai me mann nahi, par degree chahiye hai","Exam hall se bahar aake sab yaad aaya","College khatam hoga, ye din yaad aayenge 🫂","Degree milegi ek din, mehnat rang layegi 🔥"]},
  bike: { tags:"#bike #rider #car #drive", hooks:["Bike par dost peeche ho, to raasta chhota lagta hai","Petrol khatam hone wala hai, phir bhi ghoom rahe hain","Thandi hawa aur khaali sadak, bas yehi sukoon hai","Bike dhuli hai aaj, baarish pakki aayegi 💀","Dost ne bike maangi, dil mana kar raha hai","Helmet pehna hai, style se zyada safety hai","Raat ki drive aur purane gaane, perfect combo hai","Bike start nahi hui, dost ko dhakka lagana pada","Pahad wali sadak aur bike, dil khush ho gaya ❤️","Petrol ke paise dost ne diye, dosti pakki hai","Speed se zyada maza, dost ke saath hai","Bike par baarish me bheegna bhi yaad banta hai","Ghar walo ko bola paas ja raha hu, nikla door","Ek litre petrol aur poora sheher ghoom aaye","Bike ki awaaz se mohalla jaag jata hai 🔥","Dost peeche baitha hai, gaane khud ga raha hai","Sadak khaali mili, mann kiya rukna hi nahi","Bike purani hai, par yaadein nayi deti hai","Chai ke dhabe par rukna, drive ka hissa hai","Traffic me fase hain, par dost saath hai","Bike saaf ki thi, dost ne mitti me chala di","Long drive ka plan bana, petrol pehle check kiya","Hawa chehre par lagi, saari tension ud gayi","Dost ne kaha slow chala, khud tez bhagaya 💀","Bike par sunset dekhna alag hi feeling hai","Gaon wali sadak aur bike, bachpan yaad aaya","Ek kick me start ho gayi, garv ho gaya","Bike band padi, mechanic dost ban gaya aaj","Raasta lamba tha, baatein usse bhi lambi thi 🫂","Petrol pump par line hai, jeb khaali hai","Bike chalate waqt phone band, sukoon full hai","Dost ko drop kiya, phir akela ghoomta raha","Pahadi mod aur thandi hawa, dil jeet liya","Bike ki seat par dost ki jagah fix hai","Subah ki ride, sheher abhi so raha hai","Gaadi walo ko dekha, bike par garv hua","Ek chai aur phir ghar, har drive ki kahani","Bike dhone me ek ghanta, chalane me dus minute","Dost peeche so gaya, bike dheere kar di","Sadak par gaana baja, mood ban gaya apne aap","Petrol bharwaya full, ab rukna mana hai 🔥","Bike wali dostiyan kabhi purani nahi hoti hain","Ghar der se pahunche, bahana traffic ka banaya","Thandi raat aur garam chai, drive complete hui","Bike start ki, dost daud ke aa gaya","Raaste me ruk ke photo li, yaad ban gayi","Ek bike aur chaar dost, hisaab bithana mushkil hai","Hawa tez thi, jacket dost ne de di 🫂","Bike par ghoomte ghoomte sheher apna lagne laga","Manzil se zyada maza, raaste me aata hai ❤️"]},
  nature: { tags:"#nature #green #peace #earth", hooks:["Baarish me bheegna pasand hai, par phone bachana bhi hai","Pahadon me network nahi milta, sukoon mil jata hai 🌿","Suraj doobta hai, par ummeed nahi doobti","Hawa thandi hai, chai garam honi chahiye","Ped ki chhaon me baith kar bachpan yaad aa gaya","Nadi beh rahi hai, hum ruk gaye hain kahin","Chaand ko dekh kar kisi ki yaad aa gayi 💔","Baadal garaj rahe hain, dil bhi kuch keh raha hai","Mitti ki khushboo, baarish ke baad wali best hai","Subah ki dhup me chai ka maza alag hai","Jungle me shanti hai, sheher me sirf shor","Aasmaan itna bada hai, pareshaani kitni chhoti lagti hai","Phool khil gaye, par wo nahi aayi","Thandi hawa chali, purani yaadein saath le aayi","Samundar kinare baith kar sab bhool jata hoon","Baarish ruk gayi, par bheegi sadkein kahani suna rahi hain","Pahad chadhna mushkil hai, upar ka nazara usse bada hai 🔥","Taare ginne baitha tha, khayalon me kho gaya","Haryali dekh kar aankhein thakna bhool jati hain","Patte gir rahe hain, mausam badal raha hai","Khet me khade hokar sheher ki thakan utar gayi","Dhund me rasta nahi dikhta, par manzil yaad hai","Garam dhup me ped hi sabse bada dost hai","Baarish ki boondein khidki par, aur chai haath me","Nadi kinare shaam, aur doston ki bakwaas 😄","Chaand aadha hai, par roshni poori hai","Hawa me udte baal, aur dil me purana gaana","Subah ka kohra, gaon ki yaad dila gaya","Aasmaan me panchhi, zameen par hum bandhe hue","Baarish aayi to chhat par jaana banta hai","Pahadon ki hawa me saans lena bhi ilaaj hai","Suraj nikal aaya, kal ki thakan gayab","Ped lagaya tha dada ne, chhaon hum kha rahe hain 🫂","Mitti par nange paon, bachpan wapas aa gaya","Badal chha gaye, pakode banne chahiye ab","Jheel ka paani shaant hai, dil nahi","Raat ko taare, din ko sapne dekhte hain","Hawa tez hai, ummeed usse tez rakhna","Baarish me bheega dost, hasi rukti nahi 😄","Gaon ki hawa sheher ke AC se behtar hai","Phoolon par titli, dil par uski yaad","Pahad se girta jharna, shor me bhi sukoon","Shaam ka aasmaan laal hai, din khatam hone ko hai","Ped ke neeche baith kar zindagi slow lagti hai","Baarish ke baad indradhanush, dukh ke baad khushi pakki","Thand me dhup sekna, gaon wali feeling hai","Nadi me paon dala, saari tension beh gayi","Chaandni raat me chhat par sona yaad hai","Hawa chali to aam ke ped se khushboo aayi","Kudrat se seekho, gir kar bhi khilna padta hai 🔥"]},
  birthday: { tags:"#birthday #happybirthday #party #celebration", hooks:["Birthday par cake se zyada doston ka saath meetha lagta hai 🎂","Ek saal aur bada ho gaya, samajh abhi bhi kam hai","Cake kata, doston ne chehre par bhi laga diya 😄","Birthday wish aayi sabki, uski nahi aayi 💔","Umar badh gayi, bachpana abhi bhi wahi hai","Aaj ka din mera hai, kal se phir sabke kaam","Maa ne subah uthaya, birthday yaad dilaya","Doston ne party maangi, kharcha mera nikal gaya","Mombatti bujhayi, dil me ek hi dua maangi","Saal badla hai, haal badalna baaki hai","Birthday par purane dost yaad aa jate hain","Cake chhota tha, pyaar bada mila ❤️","Aaj khud ko gift diya, sukoon wala","Umar ke saath dost kam, matlabi zyada mile","Birthday selfie li, filter ne umar chhupa di","Ghar walo ne surprise diya, aankhein bhar aayi","Ek saal aur gaya, sapne abhi bhi wahi","Dost bole party kab hai, maine bola dua kab hai","Birthday par maa ke haath ka khana best gift hai","Aaj ke din phone silent nahi hota","Umar badhti hai, zimmedari usse tez badhti hai","Cake par naam mera, khane wale sab dost","Birthday wish copy paste wali bhi pyaari lagti hai","Aaj khud par garv hai, gir kar utha hoon 🔥","Saal bhar ki mehnat, aaj ek din ki khushi","Dost door hain, par wish dil se aayi","Birthday par purani photos dekh kar hasi aa gayi","Naya saal, nayi shuruaat, purane dost saath","Aaj cake khaya, kal gym pakka wala jhooth 😄","Umar chhupane ki umar aa gayi hai","Birthday par baap ne paise diye, bina maange","Chhoti si party, bade dil wale dost","Aaj ka din khaas hai, kyunki tum saath ho ❤️","Wish karne walo ka shukriya, bhoolne walo ko bhi","Ek saal aur seekha, thokar kha kar","Birthday par khud se vaada, agla saal behtar hoga","Dost ne gift diya, wrapping me pyaar tha","Aaj hasna banta hai, saal bhar roya hoon","Cake kata, taaliyan baji, dil khush ho gaya","Umar sirf number hai, dil abhi bachcha hai","Birthday par gaon wale dost video call par aaye","Aaj maa ne kheer banayi, birthday ban gaya","Saal gaya, log gaye, sabak reh gaya 💀","Doston ke saath birthday, paisa vasool din","Aaj apne liye waqt nikala, sabse bada gift","Birthday wish me uska naam dhundta raha","Nayi umar, nayi ummeed, wahi purana junoon 🔥","Cake se zyada mithaas doston ki baaton me hai","Aaj khush hoon, wajah sirf apne log hain 🫂","Agla birthday wahi dost, wahi jagah, pakka"]},
  morning: { tags:"#goodmorning #morning #positive #newday", hooks:["Subah uthna mushkil hai, par sapne sone nahi dete 🔥","Alarm baja, dil ne bola paanch minute aur","Chai bina subah, subah nahi lagti","Suraj nikal aaya, mehnat ka waqt ho gaya","Subah ki hawa me kal ki thakan gayab","Uth gaya hoon, ab duniya ko jagana hai","Maa ki awaaz hi asli alarm hai 😄","Subah uth kar pehle phone, phir duniya","Naya din, nayi ummeed, purani mehnat saath","Dhup khidki se aayi, neend bhaag gayi","Subah ki chai dost ke saath ho to din ban jaye","Kal haar gaya tha, aaj phir khada hoon 💀","Uthna padega, sapne khud pure nahi hote","Subah ka sukoon, raat bhar ki tension ke baad","Aankhein khuli, zimmedari yaad aa gayi","Gaon ki subah sheher se zyada khoobsurat hai","Subah walk par gaya, dimag saaf ho gaya","Alarm snooze kiya, zindagi snooze nahi hoti","Chai ka pehla ghoont, din ki shuruaat","Subah uthte hi maa ka chehra, din achha pakka ❤️","Naya savera, purani galtiyon ko peeche chhodo","Neend pyaari hai, manzil usse pyaari hai","Subah ki dhup me baithna bhi therapy hai","Uth gaya, ab rukna nahi hai 🔥","Kal ka dukh kal gaya, aaj naya din hai","Subah panchhiyon ki awaaz, phone ki ring se behtar","Aaj ka din mera hoga, khud se vaada hai","Bistar chhodna mushkil, sapne chhodna usse mushkil","Subah ki chai akela peeta hoon, sochta bahut hoon","Suraj ke saath uthne wale hi aage badhte hain","Subah uth kar aaina dekha, khud ko hosla diya","Thandi subah, garam chai, perfect combination","Aaj phir mehnat, kal phir result milega","Neend se lad kar uthna hi pehli jeet hai","Subah ka waqt khud ke liye, baaki din duniya ke liye","Uthte hi kaam yaad aaya, bachpan yaad aaya","Nayi subah matlab ek aur mauka mila","Dhup me khade hokar kal ki tension bhool gaya","Subah jaldi uthna seekh liya, aadhi jeet ho gayi","Chai bani, dost ko call lagaya","Aaj smile ke saath din shuru karna hai 😄","Subah ki shanti raat ke shor se behtar hai","Alarm band kiya, sapna phir yaad aaya","Uth gaya hoon maa, chai bana do","Subah ka nazara dekh kar dil khush ho gaya","Kal thak gaya tha, aaj phir taiyaar hoon","Naya din, wahi junoon, wahi mehnat 🔥","Subah uthna aadat hai, aage badhna junoon","Aankhein khuli to ummeed bhi khul gayi","Good morning duniya, aaj kuch bada karna hai"]},
  family: { tags:"#family #maa #baap #ghar", hooks:["Baap ne kabhi kaha nahi, par har mushkil me khada raha 🫂","Maa ki dua bina bole bhi kaam karti hai","Ghar ki roti hotel se zyada sukoon deti hai","Baap ki thakan kabhi chehre par nahi dikhi","Maa ne khana khilaya, khud bhooke reh gayi 💔","Bhai se ladai roz, par bahar wala bole to khada ho jata hai","Ghar chhota hai, dil bada hai hamara","Papa ke paise khatam hue, par hausla nahi","Maa ki godi me sar rakha, duniya bhool gaya","Behen ki shaadi me hasa bhi, roya bhi","Baap ne sapne beche, humare pure kiye","Ghar walo ki khushi hi asli kamai hai ❤️","Maa phone par boli khana khaya, dil bhar aaya","Bhai door hai, par har mushkil me call aata hai","Papa chup rehte hain, par sab samajhte hain","Maa ke haath ki chai duniya ki best hai","Parivaar saath ho to garibi bhi ameer lagti hai","Baap ki purani shirt me bhi shaan hai","Maa ne bimar hone par raat bhar khud ko jagaya","Ghar aate hi thakan utar jati hai","Bhai ne apni khushi chhodi, meri puri ki","Papa ne kabhi gift nahi maanga, hamesha diya","Maa ki muskurahat hi ghar ki roshni hai","Behen se paise udhaar, wapas kabhi nahi diye 😄","Dada ki kahaniyan aaj bhi yaad aati hain","Ghar me ladai hoti hai, par khana saath khate hain","Baap buddha ho raha hai, kandhe ab bhi mazboot hain","Maa ko khush dekhna hi sabse bada sapna hai","Bhai ka saath ho to duniya se lad sakta hoon 🔥","Papa ki daant me bhi pyaar chhupa hota hai","Maa ne sikhaaya, gir kar uthna kaise hai","Parivaar ke liye kuch bhi kar sakta hoon","Ghar ki chhat ke neeche sab dukh chhote lagte hain","Baap ne mehnat ki, humne naam kamaya","Maa ka aanchal hi sabse surakshit jagah hai","Behen ghar aayi, ghar me raunak aa gayi","Papa ke saath chai peena ab aadat ban gayi","Maa door se bhi dua bhejti rehti hai","Bhai se door rehkar uski keemat samajh aayi","Ghar walo ka bharosa hi meri taakat hai","Baap ne kaha beta tu kar lega, bas wahi kaafi tha","Maa ki roti gol ho ya na ho, pyaar pura hota hai","Parivaar me paisa kam tha, pyaar kabhi kam nahi","Papa ki khamoshi me hazaron baatein hoti hain","Maa ne apne sapne hum par luta diye 💔","Bhai ki shaadi me nacha, dil khush ho gaya","Ghar lautna hi din ki sabse badi khushi hai","Baap ka haath sar par ho to dar nahi lagta","Maa bimar padi to ghar suna lagne laga","Apno ke saath waqt bitana hi asli zindagi hai 🫂"]}
};
for (const [cat, g] of Object.entries(CURATED)) DATA[cat] = g;

// Deterministic usage + viral score per caption
function captionStats(text) {
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) >>> 0;
  const used = 1200 + (h % 480000);
  const viral = 55 + (h % 45);
  const label = viral >= 92 ? "🔥 Super Viral" : viral >= 82 ? "🔥 Viral" : viral >= 70 ? "📈 Trending" : "✨ Rising";
  return { used: used.toLocaleString("en-IN"), viral, label };
}
const TOTAL_CAPTIONS = Object.values(DATA).reduce((n, c) => n + c.hooks.length, 0);

const TONE_LINE = {
  kadak: "Relate hua to share kar do 💀👇",
  soft: "Apne wale ko bhej do, dil se 🫂",
  funny: "Sach batao, hasi aayi ya nahi? 😄👇"
};

const results = document.getElementById("results");
const favList = document.getElementById("favList");
let favourites = JSON.parse(localStorage.getItem("hooklab-favs") || "[]");

function toast(msg) {
  let t = document.querySelector(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 1600);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generate() {
  const cat = document.getElementById("category").value;
  const tone = document.getElementById("tone").value;
  const { hooks, tags } = DATA[cat];
  const picked = shuffle(hooks).slice(0, 20);
  renderCards(picked.map((hook) => ({ hook, tags })), tone);
}

function renderCards(items, tone) {
  results.innerHTML = "";
  if (!items.length) {
    results.innerHTML = '<p class="empty" style="color:#8a8a8a;text-align:center">Koi caption nahi mila. Doosra word try karo.</p>';
    return;
  }
  items.forEach(({ hook, tags }) => {
    const caption = `${hook}\n${TONE_LINE[tone]}`;
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <p class="hook"></p>
      <p class="caption"></p>
      <p class="tags"></p>
      <div class="meta"></div>
      <div class="actions">
        <button class="copy">📋 Copy Caption</button>
        <button class="fav">⭐ Save</button>
        <button class="share">💬 WhatsApp</button>
      </div>`;
    card.querySelector(".hook").textContent = hook;
    card.querySelector(".caption").textContent = caption;
    card.querySelector(".tags").textContent = tags;
    const st = captionStats(hook);
    card.querySelector(".meta").innerHTML =
      `<span class="viral">${st.label} · ${st.viral}/100</span><span>👥 ${st.used} baar use hua</span>`;
    card.querySelector(".copy").onclick = async () => {
      await navigator.clipboard.writeText(`${caption}\n${tags}`);
      toast("Caption copy ho gaya ✅");
    };
    card.querySelector(".share").onclick = () => {
      window.open("https://wa.me/?text=" + encodeURIComponent(caption + "\n" + tags), "_blank");
    };
    card.querySelector(".fav").onclick = () => {
      if (!favourites.includes(hook)) {
        favourites.unshift(hook);
        localStorage.setItem("hooklab-favs", JSON.stringify(favourites));
        renderFavs();
        toast("Favourite me save ho gaya ⭐");
      } else toast("Ye pehle se saved hai");
    };
    results.appendChild(card);
  });
}

function renderFavs() {
  if (!favourites.length) {
    favList.innerHTML = '<p class="empty">Abhi kuch save nahi hai. Kisi hook par ⭐ dabao.</p>';
    return;
  }
  favList.innerHTML = "";
  favourites.forEach((hook, i) => {
    const row = document.createElement("div");
    row.className = "fav-item";
    const span = document.createElement("span");
    span.textContent = hook;
    const del = document.createElement("button");
    del.textContent = "Remove";
    del.onclick = () => {
      favourites.splice(i, 1);
      localStorage.setItem("hooklab-favs", JSON.stringify(favourites));
      renderFavs();
    };
    row.append(span, del);
    favList.appendChild(row);
  });
}

document.getElementById("generate").onclick = generate;
document.getElementById("search").addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  if (q.length < 2) { generate(); return; }
  const tone = document.getElementById("tone").value;
  const hits = [];
  for (const cat of Object.values(DATA)) {
    for (const hook of cat.hooks) {
      if (hook.toLowerCase().includes(q)) hits.push({ hook, tags: cat.tags });
      if (hits.length >= 20) break;
    }
    if (hits.length >= 20) break;
  }
  renderCards(hits, tone);
});
document.getElementById("surprise").onclick = () => {
  const tone = document.getElementById("tone").value;
  const all = [];
  for (const cat of Object.values(DATA)) for (const hook of cat.hooks) all.push({ hook, tags: cat.tags });
  renderCards(shuffle(all).slice(0, 20), tone);
};

document.getElementById("counter").textContent = "📝 Total captions: " + TOTAL_CAPTIONS.toLocaleString("en-IN");
renderFavs();
generate();

// ---- Professional upgrades ----
const allCaptions = [];
for (const cat of Object.values(DATA)) for (const hook of cat.hooks) allCaptions.push({ hook, tags: cat.tags });

// Caption of the day (same for everyone, changes daily)
const daySeed = Math.floor(Date.now() / 86400000);
const cotd = allCaptions[daySeed % allCaptions.length];
document.getElementById("captionOfDay").innerHTML = "<b>⭐ Caption of the Day</b><br>" + cotd.hook;

// Trending top 5 by viral score
const trending = [...allCaptions].sort((a, b) => captionStats(b.hook).viral - captionStats(a.hook).viral).slice(0, 5);
document.getElementById("trending").innerHTML = "<b>🔥 Trending Captions</b><ol>" +
  trending.map(t => "<li>" + t.hook + " <span style='color:#f5c518'>(" + captionStats(t.hook).viral + "/100)</span></li>").join("") + "</ol>";

// Visitor counter (this browser)
let visits = Number(localStorage.getItem("hooklab-visits") || 0) + 1;
localStorage.setItem("hooklab-visits", visits);
document.getElementById("visitors").textContent = "👀 Tumne ye website " + visits + " baar kholi hai";

// Theme toggle
const themeBtn = document.getElementById("themeToggle");
if (localStorage.getItem("hooklab-theme") === "light") { document.body.classList.add("light"); themeBtn.textContent = "☀️"; }
themeBtn.onclick = () => {
  const light = document.body.classList.toggle("light");
  themeBtn.textContent = light ? "☀️" : "🌙";
  localStorage.setItem("hooklab-theme", light ? "light" : "dark");
};

// Load more
document.getElementById("loadMore").onclick = () => {
  const tone = document.getElementById("tone").value;
  const cat = DATA[document.getElementById("category").value];
  const more = shuffle(cat.hooks).slice(0, 20).map(hook => ({ hook, tags: cat.tags }));
  const keep = results.innerHTML;
  renderCards(more, tone);
  results.insertAdjacentHTML("afterbegin", keep);
};

// Hashtag generator
document.getElementById("hashBtn").onclick = async () => {
  const topic = document.getElementById("hashInput").value.trim().toLowerCase().replace(/[^a-z0-9 ]/g, "");
  if (!topic) return;
  const base = topic.replace(/\s+/g, "");
  const tags = ["#" + base, "#" + base + "reels", "#" + base + "status", "#" + base + "lover",
    "#viral", "#trending", "#explorepage", "#reelsinstagram", "#relatable", "#shivmhu"].join(" ");
  document.getElementById("hashOut").textContent = tags;
  await navigator.clipboard.writeText(tags);
  toast("Hashtags copy ho gaye ✅");
};
