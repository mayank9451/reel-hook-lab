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


// ---- Generated viral caption bank: 1000+ total captions ----
const GEN = {
  motivation: { tags:"#motivation #success #hustle #relatable",
    a:["Mehnat kabhi dhokha nahi deti","Sapne bade rakho","Girna haar nahi hoti","Waqt sabka aata hai","Khud par bharosa rakho","Aaj ka sangharsh kal ki pehchan hai","Rukna mana hai","Manzil unhi ko milti hai","Thak kar baithna nahi hai","Apni kahani khud likho","Dard ko taakat banao","Subah jaldi uthne wale jeette hain","Kismat mehnat walon ka saath deti hai","Chhoti shuruaat, badi manzil","Log kya kahenge, ye sochna chhodo","Har din ek naya mauka hai"],
    b:["bas iraade pakke rakho 🔥","kyunki jeet tumhari hogi 💀","duniya dekhti reh jayegi","apna waqt bhi aayega","haar manna seekha nahi humne","safalta shor machayegi ek din","kyunki rukne wale bhool jate hain","jo chalte rehte hain","manzil abhi door hai par pakki hai","kalam tumhare haath me hai"]},
  success: { tags:"#success #paisa #business #motivation",
    a:["Paisa bolta hai","Success khamoshi se aati hai","Ameer banna hai to soch badlo","Kaam bada, naam bada","Business me dil nahi, dimag chalta hai","Risk lene wale hi aage badhte hain","Pehla lakh sabse mushkil hota hai","Soch ameer wali rakho","Mehnat ka paisa meetha hota hai","Brand bano, bheed nahi","Value banao, paisa khud aayega","Chhota kaam, badi soch","Hisaab pakka, iraada pakka","Grahak khush to business khush","Seekho, kamao, badho","Apna kaam, apni shaan"],
    b:["gareebi sirf soch ki hoti hai 💸","shor sirf dikhawa karta hai","jeb khud bhar jayegi","duniya salaam karegi ek din 💀","yahi asool hai kamyabi ka","darne wale peeche reh jate hain","phir raasta khul jata hai","haalaat khud badal jayenge","isliye mehnat se kamao","pehchan khud banegi ek din"]},
  love: { tags:"#love #pyar #romantic #relatable",
    a:["Tum mile to laga","Dil ne tumhe chuna hai","Teri muskurahat meri duniya hai","Mohabbat tumse hai","Har dua me tum ho","Tum saath ho to","Dil ka sukoon tum ho","Teri baaton me jaadu hai","Pyar wo hai jo","Tum meri aadat ban gaye ho","Chand bhi sharma jaye","Tera naam dil par likha hai","Zindagi khoobsurat lagti hai","Tum ho to har din tyohar hai","Dil chahta hai bas tumhe","Teri ek jhalak kaafi hai"],
    b:["zindagi mil gayi ❤️","ab koi aur nahi chahiye","isliye haste rehna hamesha","bina kahe bhi samajh jana","kabhi door mat jana","har mushkil aasan lagti hai","tum bin adhoora hoon main","sunne ko dil karta hai roz","bina matlab ke ho","chhodna mushkil hai ab","jab tum muskurati ho"]},
  life: { tags:"#life #zindagi #relatable #quotes",
    a:["Zindagi sikha deti hai","Waqt badal jata hai","Log badal jate hain","Sukoon paiso se nahi milta","Chhoti khushiyan badi hoti hain","Zindagi ek safar hai","Jo hai usi me khush raho","Ummeed kam, sukoon zyada","Har din kuch naya sikhaata hai","Rishte waqt maangte hain","Khud ko waqt do","Zindagi ka maza sadgi me hai","Kal ki chinta chhodo","Jo gaya so gaya","Dil saaf rakho","Zindagi khoobsurat hai"],
    b:["jo kitaabein nahi sikhaati 🌿","par yaadein reh jati hain","par sacche log nahi badalte","dil ke sukoon se milta hai","bas dekhne wali aankh chahiye","manzil se zyada raasta khoobsurat hai","shikayat se kuch nahi milta","yahi zindagi ka asool hai","bas seekhne wala chahiye","paisa nahi","tum bhi zaroori ho apne liye","dikhave me thakan hai","aaj jee lo dil se","aane wala kal tumhara hai","duniya khud saaf lagegi"]},
  friendship: { tags:"#friends #dosti #yaari #relatable",
    a:["Dost wo hota hai","Yaari nibhana aata hai humein","Saccha dost kismat se milta hai","Dosti me no sorry no thank you","Dost ke saath waqt ruk jata hai","Har khushi dost ke bina adhoori hai","Dost matlab family","Bachpan ke dost kabhi purane nahi hote","Dosti ka matlab hai saath","Ek saccha dost hazaar rishton se bada hai","Dost ki hasi sabse badi dawa hai","Yaaron ke saath har din party hai","Dosti me hisaab nahi hota","Dost girne nahi deta","Purane dost, purani yaadein","Dost ho to aisa"],
    b:["jo mushkil me khada mile 🤝","waqt chahe jaisa bhi ho","isliye sambhal ke rakho use","bas dil se nibhao","yaadein ban jati hain hamesha ke liye","isliye dost ko bula lo","khoon se nahi dil se banti hai","waqt badle par dost nahi","chahe duniya khilaf ho","ye baat samajh lo"]},
  sad: { tags:"#sad #dard #broken #relatable",
    a:["Dil toota hai","Aankhein nam hain","Yaadein rula deti hain","Khamoshi me dard hai","Koi apna nahi raha","Raat bhar jaagta hoon","Dard chhupana seekh liya hai","Log matlab ke hote hain","Dil bhar aaya hai","Tanhai dost ban gayi hai","Muskaan ke peeche dard hai","Waqt ne sab sikha diya","Umeed tooti hai","Dil udaas hai aaj","Kuch baatein adhoori reh gayi","Akele rehna seekh liya"],
    b:["par muskurana padta hai 💔","par koi dekhne wala nahi","jo gaya wo lautta nahi","bolne ko kuch bacha nahi","sab waqt ke saath badal gaye","neend bhi रूठ gayi hai","ab kisi se shikayat nahi","matlab khatam, rishta khatam","par kehne ko koi nahi","bheed me bhi akela hoon"]},
};
for (const [cat, g] of Object.entries(GEN)) {
  const hooks = [];
  for (const a of g.a) for (const b of g.b) hooks.push(a + ", " + b);
  DATA[cat] = { tags: g.tags, hooks };
}


// ---- More niches (added 31 Dec 2026) ----
const GEN2 = {
  gym:{tags:"#gym #fitness #workout #motivation",
    a:["No pain no gain","Body banti hai mehnat se","Gym mera mandir hai","Pasina bahao, result pao","Kal se nahi, aaj se","Discipline hi power hai","Mirror jhooth nahi bolta","Thakna mana hai","Ek rep aur","Fitness lifestyle hai","Protein aur patience","Subah ki workout, din bhar energy","Kamzor soch, kamzor body","Apne aap se competition hai","Gym jaana aadat hai","Strong bano, excuse nahi"],
    b:["result khud bolega 💪","shortcut koi nahi hota","roz aana padta hai","body khud jawab degi","yahi asool hai fitness ka","motivation kabhi kabhi aata hai","mehnat dikh jati hai","manzil abhi baaki hai","yahi jeet hai asli","diet bhi utni hi zaroori hai"]},
  travel:{tags:"#travel #trip #wanderlust #explore",
    a:["Safar khoobsurat hai","Duniya ghumna hai","Bag pack karo","Nayi jagah, nayi kahani","Travel dil ko sukoon deta hai","Raaste bulate hain","Ek trip zindagi badal deti hai","Ghoomna shauk hai","Map se zyada dil ki suno","Har sheher ek kahani hai","Sunset har jagah khoobsurat hai","Travel matlab yaadein","Paisa ghumne me lagao","Zindagi chhoti hai","Photo se zyada pal jiyo","Wanderlust dil me hai"],
    b:["manzil se zyada raasta pyara hai ✈️","ek ek karke sab jagah jaana hai","zindagi wait nahi karti","har mod par kuch naya milta hai","isliye nikal pado","mana karna mushkil hai","bas himmat chahiye","kaam to chalta rahega","wahi le jayega sahi jagah","bas sunne wala chahiye"]},
  food:{tags:"#foodie #food #tasty #streetfood",
    a:["Khana matlab khushi","Chai bina din adhoora","Street food ka maza hi alag hai","Pet bhara, dil khush","Mummy ke haath ka khana best hai","Biryani dil ki dhadkan hai","Pizza party kab hai","Meetha khane ka mann hai","Foodie hona gunaah nahi","Garam samosa, thandi shaam","Khana dekh kar smile aa jati hai","Diet kal se pakki","Momos bina life adhoori","Chole bhature Sunday special","Khana share karna pyar hai","Bhookh lagi hai boss"],
    b:["diet gayi tel lene 🍔","pehle chai phir baat hogi","hotel bhi fail hai iske aage","ab neend pakki hai","duniya ka koi chef nahi bana sakta","mana karna mushkil hai","dost bulaye to mana nahi karte","cake dekh kar rukna mushkil hai","ye to talent hai","best combo hai ye"]},
  shayari:{tags:"#shayari #poetry #urdu #dil",
    a:["Dil ki baat labon par aayi hai","Teri yaad me raat guzri hai","Mohabbat me dard bhi meetha hai","Chand se baatein ki hain aaj","Tera naam liya to muskurahat aayi","Ishq me haar bhi jeet hai","Dil ne kaha tha ruk ja","Aankhon me sapne tere hain","Waqt ne sikha diya sabr","Teri gali se guzre to dil dhadka","Khamoshi bhi ek shayari hai","Dil ka haal kya sunayein","Tum mile to lafz mil gaye","Dard ko shayari bana diya","Raaton ko jaagna aadat ban gayi","Tere bina adhoori hai kahani"],
    b:["sunne wala koi apna ho 📜","neend phir bhi nahi aayi","ye baat sirf dil jaanta hai","wo bhi tera naam leta hai","ye asar hai mohabbat ka","jo dil se khele wo kya jaane","par kismat ne suna nahi","neend me bhi tum hi ho","ab shikayat nahi kisi se","purani yaadein taaza ho gayi"]},
  student:{tags:"#student #college #exam #hostellife",
    a:["Exam aa gaya hai","Hostel life best life hai","Notes maangna talent hai","Last night study zindabad","Attendance short hai","College ke dost family hain","Assignment kal submit hai","Result ka dar sabko hai","Class bunk plan ready hai","Canteen ki chai best hai","Padhai aur neend ki ladai hai","Syllabus pahad jaisa hai","Topper dost chahiye sabko","Library me neend aati hai","Degree sapna hai","Student life golden hai"],
    b:["padhai abhi shuru nahi hui 🎓","ghar ki yaad bhi aati hai","topper dost zindabad","subah paper hai phir bhi confidence hai","proxy ka jugaad karo","ye din phir nahi aayenge","likhna abhi baaki hai","mummy ki daant pakki hai","teacher ko pata na chale","wahi asli adda hai humara"]},
  bike:{tags:"#bike #rider #car #drive",
    a:["Bike meri jaan hai","Long drive ka plan hai","Speed se zyada style hai","Rider kabhi rukta nahi","Gaadi meri pehchan hai","Highway par sukoon hai","Helmet pehno, safe raho","Petrol mehenga, shauk bada","Night drive best drive hai","Engine ki awaaz music hai","Road trip bula rahi hai","Bike par duniya chhoti lagti hai","Car me dost, music full","Raste lambe, iraade pakke","Drive karna therapy hai","Meri gaadi, meri shaan"],
    b:["safar iske bina adhoora hai 🏍️","dost ready ho jao","dikhawa nahi, pasand hai","manzil khud mil jati hai","sambhal ke rakhna padta hai","sheher ka shor peeche reh jata hai","ghar wale wait karte hain","phir bhi ghumna hai","chand saath chalta hai","dil ko sukoon milta hai"]},
  nature:{tags:"#nature #green #peace #earth",
    a:["Nature dil ko sukoon deta hai","Ped lagao, zindagi bachao","Baarish ki khushboo best hai","Subah ki hawa taazi hai","Nadi kinare sukoon hai","Hariyali aankhon ko thandak deti hai","Suraj ki pehli kiran","Panchhiyon ki awaaz music hai","Mitti ki khushboo ghar jaisi hai","Aasmaan kitna bada hai","Phool khilte hain muskurane ko","Thandi hawa dil khush kar deti hai","Nature sabse bada artist hai","Chandni raat khoobsurat hai","Ped ki chhaon maa jaisi hai","Prakriti se pyar karo"],
    b:["sheher me ye kahan milta hai 🌿","aane wali peedhi ke liye","dil khush ho jata hai","din ban jata hai isse","waqt ruk sa jata hai","isliye bahar niklo kabhi","umeed leke aati hai","subah isse khoobsurat hoti hai","dil ko ghar yaad aata hai","hum kitne chhote hain iske saamne"]},
  birthday:{tags:"#birthday #happybirthday #party #celebration",
    a:["Happy birthday bhai","Aaj ka din tumhara hai","Cake kaatne ka time hai","Ek saal aur bada ho gaya","Janamdin mubarak ho","Party kab de raha hai","Tum jiyo hazaar saal","Birthday boy shine kar raha hai","Aaj no diet, sirf cake","Dost ka birthday, full masti","Umar badhi, samajh bhi badhi","Wish karo dil se","Birthday special din hai","Photo session ready hai","Gift se zyada dua hai","Celebration shuru karo"],
    b:["hamesha khush raho 🎂","party pakki hai aaj","dost sab haazir hain","par dil abhi bhi bachcha hai","khushiyan hamesha saath rahein","bina party ke nahi chalega","ye dua hai humari","aaj sabki nazar tum par hai","kal se diet phir shuru","yaadein banegi aaj raat"]},
  morning:{tags:"#goodmorning #morning #positive #newday",
    a:["Good morning doston","Naya din, nayi umeed","Subah ki chai ready hai","Suraj nikal aaya hai","Aaj ka din best hoga","Muskaan ke saath din shuru karo","Positive soch, positive din","Uth jao, duniya wait kar rahi hai","Subah ka sukoon alag hai","Kal gaya, aaj tumhara hai","Mehnat ka din hai aaj","Dil khush rakho subah se","Nayi subah, nayi shuruaat","Chai piyo, tension bhagao","Aaj kuch bada karna hai","Bhagwan ka naam lo, din shuru karo"],
    b:["din aapka shubh ho ☀️","kal ki tension chhod do","ab din shuru hoga sahi se","umeed bhi saath layi hai","bas khud par bharosa rakho","duniya khud acchi lagegi","yahi jeet ka raaz hai","sapne poore karne hain","is pal ko jee lo","isi pal se jeet shuru hoti hai"]},
  family:{tags:"#family #maa #baap #ghar",
    a:["Maa ki dua sabse badi taakat hai","Baap ki mehnat kabhi dikhti nahi","Ghar matlab sukoon","Parivaar hi asli daulat hai","Maa ke haath ka khana best hai","Baap ka saaya hi kaafi hai","Ghar wale khush to hum khush","Maa ki godi jannat hai","Parivaar ke bina sab adhoora hai","Behen bhai ka pyar anmol hai","Ghar ki izzat sabse upar hai","Maa baap ki seva hi pooja hai","Chhota ghar, bada dil","Parivaar saath ho to dar kaisa","Maa ki muskurahat sabse pyari hai","Baap ne sikhaaya hai gir ke uthna"],
    b:["har mushkil aasan ho jati hai 🫂","par usi par ghar chalta hai","bahar ki duniya thaka deti hai","paisa to aata jata hai","hotel fail hai iske aage","duniya ki har taakat chhoti hai","yahi asli kamyabi hai","wahan har dard mit jata hai","ye baat waqt sikhaata hai","ladai bhi pyar bhi wahi hai"]}
};
for (const [cat, g] of Object.entries(GEN2)) {
  const hooks = [];
  for (const a of g.a) for (const b of g.b) hooks.push(a + ", " + b);
  DATA[cat] = { tags: g.tags, hooks };
}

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
