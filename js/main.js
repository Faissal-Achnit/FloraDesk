let palnats = [];
let idModification = null

const myDialog = document.querySelector("#my-dialog");

const InputNeme = document.querySelector("#nom");
const SelectCategorie = document.querySelector("#Catégorie-ajouter");
const InputQuantite = document.querySelector("#quantite");
 
const btn = document.querySelector(".btn-engrgister") 
const modfier = document.querySelector("#modfier")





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


const conntainerParents = document.querySelector("#countainer-cart");

const btnAjouter = document.querySelector(".btn-ajouter");

const btnAnnuler = document.querySelector(".btn-annuler");

const wrapper = document.querySelector(".warrap");

const quantite = document.querySelector("#quantiteTotal")
const totale = document.querySelector("#totale")
const referonce = document.querySelector("#ref")

const inputRechercher = document.querySelector("#inputRecherche")

const recherche = document.querySelector("#recherche")
const categorie = document.querySelector("#categorie")
const tri = document.querySelector("#tri")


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

  closeDialog();
});

const  closeDialog = () => {
  myDialog.close();
  formulaireAjouter.reset();
}


const openDialog = () => {
  myDialog.showModal();
}

btnAjouter.addEventListener("click", () => {
  openDialog();
});

async function recupererDonnee() {
  const response = await fetch("./js/plants.json");

  let data = await response.json();
  

  palnats = data.plants;


  

    

  AfficherLESCarts(palnats);

  statistique();
}

recupererDonnee();


const AfficherLESCarts = (palnats) => {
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

    const conntainer = document.createElement("div");

    const div = document.createElement("div");
    div.classList.add("stock");

    const name = document.createElement("strong");
    name.textContent = `Nom : ${plante.name}`;

    const scientificName = document.createElement("small");
    scientificName.textContent = plante.scientificName ?? "Non disponible";
    scientificName.style.color = "color: #1f6b3d;"
    scientificName.style.backgroundColor = "#ffff"
    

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
  const img = inputImag.value;



  const NouvauPlantes = {
    id: new Date (),
    name: nom,
    category: categorire,
    quantity: Number(quantite),
    price: Number(prix),
    exposition: exposition,
    image: img || "imgerINtrovable.png",
  };

  palnats.unshift(NouvauPlantes);
  
 closeDialog()

  AfficherLESCarts(palnats);
  formulaireAjouter.reset();
  InputNeme.style.border = "";
  InputQuantite.style.border = "";
  inputPrix.style.border = "";
  inputImag.style.border = "";

};


function validerFormulaire(){
  const regexNom = /^[A-Za-zÀ-ÿ\s'-]{2,30}$/;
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


const regexquintite = /^[1-9]\d*$/;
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



const regexprix = /^\d+(\.\d+)?$/;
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

  const regexURl = /^https?:\/\/[\w.-]+\.[a-z]{2,}(\/\S*)?$/i;
    inputImag.addEventListener("input", () => {

    const url = inputImag.value;

    if (regexURl.test(url)) {
        erreurUrl.textContent = "";
        inputImag.style.border = "2px solid green";
    } else {
        erreurUrl.textContent = "Url invalide.";
        inputImag.style.border = "2px solid red ";
    }

});
}

validerFormulaire()

conntainerParents.addEventListener("click", (e) => {
  const btnSupprimer = e.target.closest(".btn-supprimer");

  if (btnSupprimer) {
    const cart = e.target.closest(".plant-card-item");
    const id = cart.dataset.id;
    supprimerPlantes(id);
   
  }

  const btnModification = e.target.closest(".btn-modfier");

  if (btnModification) {
    const cart = e.target.closest(".plant-card-item");
    const id = cart.dataset.id;
    remplirLeschampsModification(id)
    openDialog();
  }
});


const supprimerPlantes = (id) => {
  palnats = palnats.filter((palnat) => palnat.id != id);
  const confirmation = confirm("Voulez-vous vraiment supprimer cet élément ?")
  if(confirmation){
     AfficherLESCarts(palnats);
     statistique()
  }
   
};


const statistique = () => {
   const ref = palnats.filter(plnat => (plnat.quantity > 0))
   referonce.textContent = ref.length

  
const totalQuantite = palnats.reduce((quantite, plant) =>  (quantite + plant.quantity),0);
   quantite.textContent = totalQuantite
  

   const valeurTotal = palnats.reduce((acc, plant) => (acc + plant.price * plant.quantity), 0)
   totale.textContent = `${valeurTotal} HD`
}



const remplirLeschampsModification = (id) => {

  const moudifcation = palnats.find(plant => plant.id === id);

  if (!moudifcation) return;


  
  idModification = moudifcation.id;

  console.log(idModification);
  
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

  const plante = palnats.find(plant => plant.id === idModification);
  console.log(plante);
  

  

  if (!plante) return;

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
     statistique()
  } else {
    ajouterPlantes();
     statistique()
  }
});




recherche.addEventListener("input", () => {
 const nom = recherche.value.trim().toLowerCase();
 const rechercheParNom = palnats.filter(plnat => (plnat.name.toLowerCase().includes(nom)))
 console.log(rechercheParNom);
 AfficherLESCarts(rechercheParNom);
})


categorie.addEventListener("change", (e) => {
  const filterCategorie = categorie.value
  if(filterCategorie === "Toutes les catégories"){
    AfficherLESCarts(palnats);
    return
  }
  const rechercheParFilter = palnats.filter(plnat => (plnat.category.includes(filterCategorie)))
  AfficherLESCarts(rechercheParFilter) 
  console.log(filterCategorie);
})


tri.addEventListener("change", (e) => {

  const filterParTri = tri.value
  console.log(filterParTri);
  
   if (filterParTri === ""){
    AfficherLESCarts(palnats);
    return
  }

  else if(filterParTri === "Nom (A → Z)"){

  const TriParNomAZ = [...palnats].sort((a, b) =>
  a.name.localeCompare(b.name));
  
  AfficherLESCarts(TriParNomAZ)

 
  } else if (filterParTri === "Nom (Z → A)"){

    
  const TriParNomAZ = [...palnats].sort((a, b) => b.name.localeCompare(a.name));
  
  AfficherLESCarts(TriParNomAZ)

  } else if (filterParTri === "Prix croissant"){

    
  const PrixCroissant = [...palnats].sort((a, b) => a.price - b.price);
  
  AfficherLESCarts(PrixCroissant)
  } else if (filterParTri === "Prix décroissant"){

    
  const PrixdeCroissant = [...palnats].sort((a, b) => b.price - a.price);
  
  AfficherLESCarts(PrixdeCroissant)
       
  } else if (filterParTri === "Quantité croissante"){

    
  const QuantiteCroissante = [...palnats].sort((a, b) => a.price - b.price);
  
  AfficherLESCarts(QuantiteCroissante)
  }  else if (filterParTri === "Quantité décroissante"){

    
  const QuantiteDroissante = [...palnats].sort((a, b) => b.price - a.price);
  
  AfficherLESCarts(QuantiteDroissante)
  } 

 })
  
 





