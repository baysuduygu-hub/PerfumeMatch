const cardContainer = document.getElementById("cardContainer");
const searchInput = document.getElementById("searchInput");

let perfumes = [];


// JSON dosyasını oku
fetch("perfumes.json")
    .then(response => response.json())
    .then(perfumes => {

        perfumes.forEach(perfume => {

            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `

                <div class="favorite" data-id="${perfume.id}">🤍</div>

                <img src="${perfume.resim}" alt="${perfume.isim}">

                <h2>${perfume.isim}</h2>

                <h3>${perfume.marka}</h3>

                <div class="badges">

                    <span>${perfume.cinsiyet}</span>

                    <span>${perfume.tur}</span>

                </div>

                <div class="rating">

                    ⭐ ${perfume.puan}

                </div>

                <button class="detailBtn" data-id="${perfume.id}">
                    İncele →
                </button>

            `;

            cardContainer.appendChild(card);
            // FAVORİ

const favorite = card.querySelector(".favorite");

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

if(favorites.includes(perfume.id)){

    favorite.textContent="❤️";

}

favorite.addEventListener("click",()=>{

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if(favorites.includes(perfume.id)){

        favorites = favorites.filter(id=>id!==perfume.id);

        favorite.textContent="🤍";

    }else{

        favorites.push(perfume.id);

        favorite.textContent="❤️";

    }

    localStorage.setItem("favorites",JSON.stringify(favorites));

});
            const detailButton = card.querySelector(".detailBtn");

detailButton.addEventListener("click", () => {

    window.location.href = `perfume.html?id=${perfume.id}`;

});

        });

    })
    .catch(error => {

        console.log("JSON okunamadı:", error);

    });



// -----------------------
// CANLI ARAMA
// -----------------------

if(searchInput){

    searchInput.addEventListener("input",()=>{

        const value = searchInput.value.toLowerCase();

        document.querySelectorAll(".card").forEach(card=>{

            const text = card.innerText.toLowerCase();

            if(text.includes(value)){

                card.style.display="block";

            }else{

                card.style.display="none";

            }

        });

    });

}

// -----------------------
// FİLTRELER
// -----------------------

const filterButtons = document.querySelectorAll(".filterBtn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const filter = button.dataset.filter;

        document.querySelectorAll(".card").forEach(card => {

            if(filter === "all"){

                card.style.display = "block";

                return;
            }

            if(card.innerText.includes(filter)){

                card.style.display = "block";

            }else{

                card.style.display = "none";

            }

        });

    });

});



// -----------------------
// FAVORİLER
// -----------------------

const favoriteBtn = document.getElementById("favoriteBtn");

if(favoriteBtn){

    let onlyFavorites = false;

    favoriteBtn.addEventListener("click",()=>{

        onlyFavorites = !onlyFavorites;

        favoriteBtn.classList.toggle("active");

        const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

        document.querySelectorAll(".card").forEach(card=>{

            const button = card.querySelector(".detailBtn");

            const id = Number(button.dataset.id);

            if(!onlyFavorites){

                card.style.display="block";

            }else{

                if(favorites.includes(id)){

                    card.style.display="block";

                }else{

                    card.style.display="none";

                }

            }

        });

    });

}


    // ----------------------
// DETAY SAYFASI
// ----------------------

if(window.location.pathname.includes("perfume.html")){

    const params = new URLSearchParams(window.location.search);

    const perfumeId = Number(params.get("id"));

    fetch("perfumes.json")
    .then(response => response.json())
    .then(perfumes=>{

        const perfume = perfumes.find(p=>p.id===perfumeId);

        if(!perfume) return;

        document.getElementById("perfumeImage").src=perfume.resim;

        document.getElementById("perfumeName").textContent=perfume.isim;

        document.getElementById("perfumeBrand").textContent=perfume.marka;

        document.getElementById("perfumeInfo").innerHTML = `

<div>⭐ ${perfume.puan}</div>

<div>👤 ${perfume.cinsiyet}</div>

<div>💧 ${perfume.tur}</div>

<div>🌸 ${perfume.mevsim || "-"}</div>

<div>⏱️ ${perfume.kalicilik || "-"}</div>

`;

    });

}

// -----------------------------
// DETAY SAYFASI SEKMELERİ
// -----------------------------

const detailContent = document.getElementById("detailContent");

const tabs = document.querySelectorAll(".tab");

if(detailContent){

    fetch("perfumes.json")
    .then(response=>response.json())
    .then(perfumes=>{

        const params = new URLSearchParams(window.location.search);

        const perfumeId = Number(params.get("id"));

        const perfume = perfumes.find(p=>p.id===perfumeId);

        if(!perfume) return;

        showPrices();

        tabs.forEach(tab => {

    tab.addEventListener("click", () => {

        tabs.forEach(t => t.classList.remove("active"));

        tab.classList.add("active");

        if(tab.dataset.tab === "prices"){
            showPrices();
        }

        if(tab.dataset.tab === "dupes"){
            showDupes();
        }

        if(tab.dataset.tab === "notes"){
            showNotes();
        }

    });

});

function showPrices(){

    detailContent.innerHTML = "";

    perfume.fiyatlar.forEach(item=>{

        detailContent.innerHTML += `

        <div class="infoCard">

            <h3>🛍️ ${item.site}</h3>

            <h2>${item.fiyat}</h2>

            <a class="priceButton"
               href="${item.link}"
               target="_blank">

               Siteye Git →

            </a>

        </div>

        `;

    });

}

function showDupes(){

    detailContent.innerHTML = "";

    perfume.muadiller.forEach(item=>{

        let logo = "";

        if(item.isim.startsWith("MAD")){
    logo = "images/logos/mad.png";
}

else if(item.isim.startsWith("Bargello")){
    logo = "images/logos/bargello.png";
}

else if(item.isim.startsWith("Zara")){
    logo = "images/logos/zara.png";
}

        detailContent.innerHTML += `

<div class="infoCard">

    <div class="dupeHeader">

        <img src="${logo}" class="dupeLogo">

        <h3 class="dupeName">${item.isim}</h3>

    </div>

    <div class="progress">

        <div class="progressFill"
             style="width:${item.benzerlik}%">
        </div>

    </div>

    <p><strong>%${item.benzerlik}</strong> Benzerlik</p>

</div>

`;
        

    });

}

function showNotes(){

    detailContent.innerHTML = `

        <h2>Üst Notalar</h2>
        <p>${perfume.notalar.ust.join(", ")}</p>

        <br>

        <h2>Orta Notalar</h2>
        <p>${perfume.notalar.orta.join(", ")}</p>

        <br>

        <h2>Alt Notalar</h2>
        <p>${perfume.notalar.alt.join(", ")}</p>

    `;

}

// -----------------------------
// ÖNERİLEN PARFÜMLER
// -----------------------------

const relatedContainer = document.getElementById("relatedContainer");

if(relatedContainer){

    const related = perfumes
        .filter(p => p.id !== perfume.id)
        .slice(0,3);

    related.forEach(item=>{

        const card = document.createElement("div");

        card.className = "relatedCard";

        card.innerHTML = `

            <img src="${item.resim}" alt="${item.isim}">

            <h3>${item.isim}</h3>

            <p>${item.marka}</p>

        `;

        card.addEventListener("click",()=>{

            window.location.href = `perfume.html?id=${item.id}`;

        });

        relatedContainer.appendChild(card);

    });

}
    });

}

const assistantBtn = document.getElementById("assistantBtn");

const assistantModal = document.getElementById("assistantModal");

const closeAssistant = document.getElementById("closeAssistant");

if(assistantBtn){

    assistantBtn.addEventListener("click",()=>{

        assistantModal.style.display="flex";

    });

}

if(closeAssistant){

    closeAssistant.addEventListener("click",()=>{

        assistantModal.style.display="none";

    });

}

closeAssistant.addEventListener("click",()=>{

    assistantModal.style.display="none";

});


let answers = {

    feelings:[],

    gender:null,

    usage:[],

    season:[],

    budget:null

};

const nextStep = document.querySelector(".nextStep");

let currentStep = 1;

const stepTitle = document.getElementById("stepTitle");

const notes = document.querySelector(".notes");

const steps = document.querySelectorAll(".step");

nextStep.addEventListener("click",()=>{

    saveAnswers();

    if(currentStep < wizardSteps.length){

        currentStep++;

        updateStep();

    }

});

const wizardSteps = [


{
    title:"✨ Koku Asistanı",
    subtitle:"En fazla 3 seçim yap.",

    multiple:true,

    cards:[
        ["🍪","Kurabiye Gibi","Vanilya • Karamel"],
        ["🧺","Temiz Çamaşır","Misk • Pudra"],
        ["🛁","Yeni Duş Almış","Sabunsu • Ferah"],
        ["🍒","Meyvemsi","Kiraz • Şeftali"],
        ["🌹","Çiçek Bahçesi","Gül • Yasemin"],
        ["🌊","Deniz Esintisi","Ferah • Narenciye"],
        ["🌲","Orman Gibi","Odunsu • Vetiver"],
        ["💎","Lüks","Amber • Misk"]
    ]

},

{
    title:"👤 Kim Kullanacak?",
    subtitle:"Bir seçim yap.",

    multiple:false,

    cards:[
        ["👩","Kadın",""],
        ["👨","Erkek",""],
        ["👤","Unisex",""]
    ]

},

{
    title:"📍 Nerede Kullanacaksın?",
    subtitle:"İstediğin kadar seçebilirsin.",

    multiple:true,

    cards:[
        ["🏢","Ofis",""],
        ["❤️","Date",""],
        ["🎉","Parti",""],
        ["☀️","Günlük",""],
        ["✈️","Tatil",""]
    ]

},

{
    title:"🍂 Hangi Mevsim?",
    subtitle:"",

    multiple:true,

    cards:[
        ["🌸","İlkbahar",""],
        ["☀️","Yaz",""],
        ["🍁","Sonbahar",""],
        ["❄️","Kış",""]
    ]

},

{
    title:"⏳ Kalıcılık",

    subtitle:"",

    multiple:false,

    cards:[

        ["⭐","Orta",""],

        ["⭐⭐","İyi",""],

        ["⭐⭐⭐","Çok Yüksek",""]

    ]

},

{
    title:"💰 Bütçe",

    subtitle:"Bir seçim yap.",

    multiple:false,

    cards:[
        ["💵","0-1000 TL",""],
        ["💰","1000-3000 TL",""],
        ["💎","3000 TL+",""],
        ["🎯","Fark Etmez",""]
    ]

}

,
{

title:"🎯 Sonuç",

subtitle:"Sana en uygun parfümler hazırlanıyor.",

multiple:false,

cards:[]

}

];

function updateStep(){

    steps.forEach(step=>{

        step.classList.remove("active");

    });

    steps[currentStep-1].classList.add("active");

    const stepData = wizardSteps[currentStep-1];

    stepTitle.innerHTML = `

        <h2>${stepData.title}</h2>

        <p>${stepData.subtitle}</p>

    `;

    notes.innerHTML = "";

    if(currentStep===wizardSteps.length){

    notes.innerHTML=`

    <div class="loading">

        ⏳ Sana en uygun parfümler hesaplanıyor...

    </div>

    `;

    nextStep.style.display="none";

    return;

}

nextStep.style.display="block";

    stepData.cards.forEach(card=>{

        notes.innerHTML += `

        <div class="feelingCard">

            <div class="emoji">${card[0]}</div>

            <h3>${card[1]}</h3>

            <p>${card[2]}</p>

        </div>

        `;

    });

    document.querySelectorAll(".feelingCard").forEach(card=>{

        card.addEventListener("click",()=>{

    const value = card.querySelector("h3").textContent;

    if(stepData.multiple){

        card.classList.toggle("active");

    }else{

        document.querySelectorAll(".feelingCard").forEach(c=>{

            c.classList.remove("active");

        });

        card.classList.add("active");

    }

    saveAnswers();

});

    });

}

function saveAnswers(){

    const selected = [];

    document.querySelectorAll(".feelingCard.active").forEach(card=>{

        selected.push(card.querySelector("h3").textContent);

    });

    switch(currentStep){

        case 1:
            answers.feelings = selected;
            break;

        case 2:
            answers.gender = selected[0] || null;
            break;

        case 3:
            answers.usage = selected;
            break;

        case 4:
            answers.season = selected;
            break;

        case 5:
            answers.budget = selected[0] || null;
            break;

    }

    console.log(answers);

}

updateStep();