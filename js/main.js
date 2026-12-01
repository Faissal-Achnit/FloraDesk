let palnats = [];
const conntainer = document.querySelector("#countainer-cart")

async function recupererDonnee(){

  const response = await fetch('./js/plants.json')
 
  const data = await response.json()

  console.log(data);
  
   palnats = [...data.plants]

   console.log(palnats);
   
  
}

recupererDonnee()
