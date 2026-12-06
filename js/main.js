let palnats = [];
let idModification = null;

const myDialog = document.querySelector("#my-dialog");

const InputNeme = document.querySelector("#nom");
const SelectCategorie = document.querySelector("#Catégorie-ajouter");
const InputQuantite = document.querySelector("#quantite");

const btn = document.querySelector(".btn-engrgister");
const modfier = document.querySelector("#modfier");

const erreurChanps = document.querySelector("#erreur-chanps");

const inputPrix = document.querySelector("#prix");
const Selectexposition = document.querySelector("#exposition");
const inputImag = document.querySelector("#image");
const formulaireAjouter = document.querySelector("#formulaire-Ajouter");

const erreurNom = document.querySelector("#erreur-nom");
const erreurCatigorie = document.querySelector("#erreur-catigorie");
const erreurPrix = document.querySelector("#erreur-prix");
const erreurExposition = document.querySelector("#erreur-exposition");
const erreurQuentite = document.querySelector("#erreur-quentite");
const erreurUrl = document.querySelector("#erreur-url");

const inputrechrech = document.querySelector(".inputrechrech")

const recharger = document.querySelector("#recharger")

const nomberTotalPlantes = document.querySelector("#nomberTotalPlantes");
const acunProduit = document.querySelector("#acunProduit")


const Vent = document.querySelector("#Vent")
const temperature = document.querySelector("#temperature")
const humidity = document.querySelector("#humidity")


const conntainerParents = document.querySelector("#countainer-cart");

const btnAjouter = document.querySelector(".btn-ajouter");

const btnAnnuler = document.querySelector(".btn-annuler");

const wrapper = document.querySelector(".warrap");

const quantite = document.querySelector("#quantiteTotal");
const totale = document.querySelector("#totale");
const referonce = document.querySelector("#ref");

const inputRechercher = document.querySelector("#inputRecherche"); 

const conseille  = document.querySelector("#conseille")


const inputRecherche = document.querySelector("#inputRecherche")
const loader = document.querySelector("#loader");
const recherche = document.querySelector("#recherche");
const categorie = document.querySelector("#categorie");
const tri = document.querySelector("#tri");

const regexNom = /^[A-Za-zÀ-ÿ ]+$/;
const regexquintite = /^\d+$/;
const regexprix = /^\d+(\.\d+)?$/;


btnAnnuler.addEventListener("click", () => {
  erreurNom.textContent = "";
  InputNeme.style.border = "";

  erreurQuentite.textContent = "";
  InputQuantite.style.border = "";

  erreurPrix.textContent = "";
  inputPrix.style.border = "";

  erreurCatigorie.textContent = "";
  erreurExposition.textContent = "";
  erreurUrl.textContent = "";
  erreurUrl.textContent = "";
  inputImag.style.border = "";

  erreurChanps.textContent = "";
  erreurChanps.style.display = "";
  erreurCatigorie.classList.toggle("message-erreur");

  btn.textContent = "Ajouter";
  modfier.textContent = "Ajouter une plante";
  inputImag.disabled = false;
  Selectexposition.disabled = false;
  InputNeme.disabled = false;
 

  closeDialog();
});

const closeDialog = () => {
  myDialog.close();
  formulaireAjouter.reset();
};

const openDialog = () => {
  myDialog.showModal();
};

btnAjouter.addEventListener("click", () => {
  openDialog();
});

async function recupererDonnee() {
  

  try {

  const response = await fetch("./js/plants.json");

  if(!response.ok){

  
     throw new Error(`HTTP error! Status: ${response.status}`);
    
  }

  let data = await response.json();

  palnats = data.plants;
} catch (error){
  console.error(error.message);
  
}

  AfficherLESCarts(palnats);

  statistique();
}


async function init() {
await recupererDonnee();
await getData(inputRecherche.value)

// if(!localStorage.getItem("plantes")){
//   await recupererDonnee()
//   localStorage.setItem("plantes", JSON.stringify(palnats))
// } else { 
//   palnats = JSON.parse(localStorage.getItem("plantes"));
// }

}
init()

recharger.addEventListener("click", () => {
  AfficherLESCarts(palnats)
  acunProduit.textContent = ""
})


const AfficherLESCarts = (palnats) => {
 nomberTotalPlantes.textContent = palnats.length  

  conntainerParents.replaceChildren();

  palnats.forEach((plante) => {
    const conntainerCarte = document.createElement("article");
    conntainerCarte.classList.add("plant-card-item");
    conntainerCarte.dataset.id = plante.id;

    
    

    const Dsipnible = document.createElement("small");

    if (plante.quantity <= 5) {
      Dsipnible.textContent = "stock critique";
      Dsipnible.className = "stock-critique";
    } else {
      Dsipnible.textContent = "En stock";
      Dsipnible.className = "en-stock";
    }
   
    
     
  
    const imag = document.createElement("img");

    imag.src = plante.image;
    imag.alt = plante.imag;

    const conntainer = document.createElement("div");

    const div = document.createElement("div");
    div.classList.add("stock");

    const name = document.createElement("strong");
    name.textContent = `Nom : ${plante.name}`;
 
 
    const scientificName = document.createElement("small");
    scientificName.textContent = plante.scientificName ?? "Non disponible";
    scientificName.style.color = "color: #1f6b3d;";
    scientificName.style.backgroundColor = "#ffff";

    const conntainerInforamtion = document.createElement("div");
    conntainerInforamtion.classList.add("text");

    const category = document.createElement("p");
    category.textContent = `Catégorie  : ${plante.category}`;

    const exposition = document.createElement("p");
    exposition.textContent = `Exposition : ${plante.exposition}`;

    const quantite = document.createElement("p");
    quantite.textContent = `Quantité : ${plante.quantity} unités`;

    const price = document.createElement("strong");
    price.textContent = `Prix : ${plante.price} DH`;

    const countainerButton = document.createElement("div");
    countainerButton.classList.add("btn");

    const buttonSupprimer = document.createElement("button");
    buttonSupprimer.classList.add("btn-supprimer");

    const iconeSupprimer = document.createElement("i");
    iconeSupprimer.classList.add("fa-solid", "fa-pen-to-square");
    buttonSupprimer.textContent = "Supprimer";

    const buttonMoudfier = document.createElement("button");
    buttonMoudfier.classList.add("btn-modfier");

    const iconeMoudfier = document.createElement("i");
    iconeMoudfier.classList.add("fa-solid", "fa-trash");
    buttonMoudfier.textContent = "Modifier";

    conntainerCarte.append(Dsipnible, imag, conntainer);
    div.append(name, scientificName);
    conntainerInforamtion.append(category, exposition, quantite, price);
    conntainer.append(div, conntainerInforamtion, countainerButton);
    buttonMoudfier.append(iconeSupprimer);
    buttonSupprimer.append(iconeMoudfier);
    countainerButton.append(buttonMoudfier, buttonSupprimer);
    conntainerParents.append(conntainerCarte);
  });
};


const ajouterPlantes = () => {
  const nom = InputNeme.value.trim().toLowerCase();
  const categorire = SelectCategorie.value;
  const quantite = InputQuantite.value;
  const prix = inputPrix.value;
  const exposition = Selectexposition.value;
  const img = inputImag.value.trim();

   if (
    nom === "" ||
    categorire === "" ||
    quantite === "" ||
    prix === "" ||
    exposition === "" 
    
  ) {
    erreurChanps.textContent = "Veuillez remplir tous les champs obligatoires.";
    erreurChanps.style.display = "block";
    return;
  }

    if (
      !regexNom.test(nom) ||
      !regexquintite.test(quantite) ||
      !regexprix.test(prix) 
    ){
      
      return;

    }


  const NouvauPlantes = {
    id: "plt-" + crypto.randomUUID(),
    name: nom,
    category: categorire,
    quantity: Number(quantite),
    price: Number(prix),
    exposition: exposition,
    image: img || "/asset/imgerINtrovable.png",
  };

  palnats.unshift(NouvauPlantes);
console.log(NouvauPlantes);

  closeDialog();

  AfficherLESCarts(palnats);

  // localStorage.setItem("plantes", JSON.stringify(palnats))

  formulaireAjouter.reset();
  InputNeme.style.border = "";
  InputQuantite.style.border = "";
  inputPrix.style.border = "";
  inputImag.style.border = "";
};



function validerFormulaire() {
  
  InputNeme.addEventListener("input", () => {
    const nom = InputNeme.value.trim();

    if (regexNom.test(nom)) {
      erreurNom.textContent = "";
      InputNeme.style.border = "2px solid green";
    } else {
      erreurNom.textContent = "Nom invalide.";
      InputNeme.style.border = "2px solid red ";
    }
  });

 
  InputQuantite.addEventListener("input", () => {
    const quentite = InputQuantite.value;

    if (regexquintite.test(quentite)) {
      erreurQuentite.textContent = "";
      InputQuantite.style.border = "2px solid green";
    } else {
      erreurQuentite.textContent = "Quentite invalide.";
      InputQuantite.style.border = "2px solid red ";
    }
  });

  
  inputPrix.addEventListener("input", () => {
    const prix = inputPrix.value;

    if (regexprix.test(prix)) {
      erreurPrix.textContent = "";
      inputPrix.style.border = "2px solid green";
    } else {
      erreurPrix.textContent = "Prix invalide.";
      inputPrix.style.border = "2px solid red ";
    }
   
  });

}

validerFormulaire()



conntainerParents.addEventListener("click", (e) => {
  const btnSupprimer = e.target.closest(".btn-supprimer");

  
  

  if (btnSupprimer) {
    const cart = e.target.closest(".plant-card-item");
    const id = cart.dataset.id;
  
    if (confirm("Voulez-vous vraiment supprimer cet élément ?")) {
    supprimerPlantes(id);
    filtrerPlantes()
  }
  }

  const btnModification = e.target.closest(".btn-modfier");

  if (btnModification) {
    const cart = e.target.closest(".plant-card-item");
    const id = cart.dataset.id;
    remplirLeschampsModification(id);
    openDialog();
  }
});

const supprimerPlantes = (id) => {
  palnats = palnats.filter((palnat) => palnat.id != id);
 
    AfficherLESCarts(palnats);
    statistique();
  
};

const statistique = () => {
  const ref = palnats.filter((plnat) => plnat.quantity > 0);
  referonce.textContent = ref.length;

  const totalQuantite = palnats.reduce(
    (quantite, plant) => quantite + plant.quantity,
    0,
  );
  quantite.textContent = totalQuantite;

  const valeurTotal = palnats.reduce(
    (acc, plant) => acc + plant.price * plant.quantity,
    0,
  );
  totale.textContent = `${valeurTotal} MAD`;
};

const remplirLeschampsModification = (id) => {
  const moudifcation = palnats.find((plant) => plant.id === id);

  if (!moudifcation) return;




  idModification = moudifcation.id;


  inputPrix.value = moudifcation.price;
  InputNeme.value = moudifcation.name;
  InputQuantite.value = moudifcation.quantity;
  inputImag.value = moudifcation.image;
  Selectexposition.value = moudifcation.exposition;
  SelectCategorie.value = moudifcation.category;

  btn.textContent = "Modifier";
  modfier.textContent = "Modifier une plante";

  inputImag.disabled = true;
  Selectexposition.disabled = true;
  InputNeme.disabled = true;

  

 
};

const enregistrerModification = () => {
  const plante = palnats.find((plant) => plant.id === idModification);
   

  if (!plante) return;

 if (
      !regexquintite.test(InputQuantite.value) ||
      !regexprix.test(inputPrix.value)  ||
      SelectCategorie.value === ""
    ){
      
      return;

    }


  plante.quantity = InputQuantite.value;
  plante.price = inputPrix.value;
  plante.category = SelectCategorie.value;

    
    


  idModification = null;

  inputImag.disabled = false;
  Selectexposition.disabled = false;
  InputNeme.disabled = false;

  btn.textContent = "Ajouter";
  modfier.textContent = "Ajouter une plante";

  formulaireAjouter.reset();

  closeDialog();

  AfficherLESCarts(palnats);
};

btn.addEventListener("click", (e) => {
  e.preventDefault();
  
  if (idModification !== null) {
    enregistrerModification();
    statistique();
  } else {
    ajouterPlantes();
    statistique();
  }
});



const filtrerPlantes = () => {
  const nom = recherche.value.trim().toLowerCase();


  let resultat = palnats.filter((plante) =>
    plante.name.toLowerCase().includes(nom),
  );

  

 if(resultat.length === 0){
  acunProduit.textContent = "Aucune plante trouvée";
 } else {
   acunProduit.textContent = ""
 }
 
  
  

  const filterCategorie = categorie.value;

  if (filterCategorie !== "Toutes les catégories") {
    resultat = resultat.filter((plante) => plante.category === filterCategorie);
  }

  const filterParTri = tri.value;

  if (filterParTri === "Nom (A → Z)") {
    resultat.sort((a, b) => a.name.localeCompare(b.name));
  } else if (filterParTri === "Nom (Z → A)") {
    resultat.sort((a, b) => b.name.localeCompare(a.name));
  } else if (filterParTri === "Prix croissant") {
    resultat.sort((a, b) => a.price - b.price);
  } else if (filterParTri === "Prix décroissant") {
    resultat.sort((a, b) => b.price - a.price);
  } else if (filterParTri === "Quantité croissante") {
    resultat.sort((a, b) => a.quantity - b.quantity);
  } else if (filterParTri === "Quantité décroissante") {
    resultat.sort((a, b) => b.quantity - a.quantity);
  }

  AfficherLESCarts(resultat);
};


recherche.addEventListener("input", filtrerPlantes);
categorie.addEventListener("change", filtrerPlantes);
tri.addEventListener("change", filtrerPlantes);
   




async function getData(city){
     
  if (!city.trim()) {
      inputrechrech.textContent = "Veuillez saisir une ville";
      return;
    }

    loader.hidden = false;
    try { 

   const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`)
   const data =  await response.json();

   if(!response.ok){
    throw new Error(`Response status: ${response.status}`);
   }

   const resulta = data.results

 
      if (!resulta || resulta.length === 0) {
      inputrechrech.textContent = "Ville introuvable";
      inputrechrech.style.color = "red";
      return;
    }
    
    const { latitude, longitude, name, country } = resulta[0];
    inputrechrech.style.color = "white";
     inputrechrech.style.fontSize = "20px";
    inputrechrech.textContent = `${name}, ${country}`;

  const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m&timezone=auto`);
  if(!weatherRes.ok){
      throw new Error(`Response status: ${weatherRes.status}`);
  }
 const weatherData = await weatherRes.json()

  const current = await weatherData.current
  const {precipitation, temperature_2m, wind_speed_10m } = current
  Vent.textContent = wind_speed_10m 
  temperature.textContent = temperature_2m
  humidity.textContent = precipitation

  if(temperature_2m <= 2){
     conseille.textContent = "En cas de température inférieure ou égale à 2 °C, il faut protéger les plantes fragiles contre le gel"
  }
else if(temperature >= 35){
    conseille.textContent = "Lorsque la température dépasse 35 °C, il faut surveiller l'hydratation des plantes et vérifier régulièrement l'humidité du so"
    
}else if(wind_speed_10m >= 40){
  conseille.textContent = "Lorsque la vitesse du vent atteint 40 km/h, il faut tuteurer les jeunes plantes pour éviter qu'elles soient endommagées."
}
else{
   conseille.textContent =  conseille.textContent = "Conditions normales : arrosage habituel.";
}

 } catch(erreur){
       console.error(erreur.message)
       inputrechrech.textContent = "Erreur réseau. Vérifiez votre connexion.";
 }  finally {

    loader.hidden = true;

  }

    
}


inputRecherche.addEventListener("keydown", (e) => {
     inputrechrech.textContent = "Veuillez saisir une ville"
     inputrechrech.style.color = "#F6F6FD"
  if(e.key === "Enter"){
  if (inputRecherche.value.length > 2)
    getData(inputRecherche.value)
    if(inputRecherche.value.length == 0){
    

 
  Vent.textContent = "vente" 
  temperature.textContent = "temperature"
  humidity.textContent = "humidity"
   conseille.textContent =  "aucun conseil en ce moment" 
    }
  }
})


