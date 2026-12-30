const DATA = {
  baniya: {
    tags: "#baniya #bhaichara #relatable #attitude",
    hooks: [
      "Kaabu me rehna kamzori nahi hoti ji… Baniya waqt aane par hisaab bhi karta hai 💀",
      "Hum chup rehte hain ji, bhoolte nahi hain 💀",
      "Baniya ka gussa bhi hisaab se nikalta hai ji",
      "Log samjhe kamzor hain ji… hum bas waqt de rahe the",
      "Kon hai Baniye? Jo shanti se jeeta hai, aur waqt par jawab deta hai 💀",
      "Hisaab kitaab me pakke, dil ke sacche — yahi hai Baniya ji"
    ]
  },
  bhaichara: {
    tags: "#bhaichara #bhai #loyalty #relatable",
    hooks: [
      "Bhai saath ho to duniya se ladne ka mann karta hai 💀",
      "Dost bahut mile ji, bhai ek hi mila",
      "Waqt bura ho ya accha, bhai hamesha khada milta hai 🫂",
      "Khoon ka rishta na sahi, dil ka rishta pakka hai ji",
      "Bhai ki khushi me apni khushi, yahi bhaichara hai"
    ]
  },
  pahad: {
    tags: "#pahad #mountains #drive #travel",
    hooks: [
      "Pahadon me sukoon hai ji, sheher me sirf shor",
      "Har mod par ek nayi kahani, yahi hai pahad wali drive 🏔️",
      "Thandi hawa, garam chai, aur bhaiyon ka saath — bas yahi chahiye ji",
      "Sheher se door, khud ke paas — pahad bula rahe hain",
      "Raaste mushkil hain ji, manzil khoobsurat hai"
    ]
  },
  sadlove: {
    tags: "#sadlove #dil #relatable #shayari",
    hooks: [
      "Sirf tum rukna ji, baaki sab ja sakte hain",
      "Vacancy abhi bhi khali hai ji, dil wali seat par",
      "Tum gaye to laga, kuch apna sa kho gaya",
      "Mohabbat me haare hain ji, khud se nahi",
      "Yaadein reh gayi ji, insaan chala gaya"
    ]
  },
  attitude: {
    tags: "#attitude #relatable #viral #shivmhu",
    hooks: [
      "Bheed me sher banne wale, akele me milna kabhi 💀 क्या समझे?🔱",
      "Humari khamoshi ko kamzori mat samajhna ji",
      "Waqt sabka aata hai ji, humara bhi aayega",
      "Jo jalte hain unhe jalne do ji, hum chamakte rahenge",
      "Apni kahani ke hero hum khud hain ji 💀"
    ]
  },
  funny: {
    tags: "#funny #cute #relatable #shivmhu",
    hooks: [
      "Funny and cute, aur wo bhi mai 😄💀",
      "Style mera, smile meri, tension sabki 😄",
      "Ghar wale kehte hain sudhar ja, dost kehte hain aisa hi reh",
      "Diet kal se pakki ji, aaj to party hai 😄",
      "Neend meri sabse sacchi mohabbat hai ji"
    ]
  }
};

const TONE_LINE = {
  kadak: "Part-2 chahiye to comment me BANIYA likh do 👇",
  soft: "Apne wale ko tag karo, dil se 🫂",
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
  const picked = shuffle(hooks).slice(0, 3);
  results.innerHTML = "";
  picked.forEach((hook) => {
    const caption = `${hook}\n${TONE_LINE[tone]}`;
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <p class="hook"></p>
      <p class="caption"></p>
      <p class="tags"></p>
      <div class="actions">
        <button class="copy">📋 Copy Caption</button>
        <button class="fav">⭐ Save</button>
      </div>`;
    card.querySelector(".hook").textContent = hook;
    card.querySelector(".caption").textContent = caption;
    card.querySelector(".tags").textContent = tags;
    card.querySelector(".copy").onclick = async () => {
      await navigator.clipboard.writeText(`${caption}\n${tags}`);
      toast("Caption copy ho gaya ✅");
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
document.getElementById("surprise").onclick = () => {
  const cats = Object.keys(DATA);
  document.getElementById("category").value = cats[Math.floor(Math.random() * cats.length)];
  generate();
};

renderFavs();
generate();
