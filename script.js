import data from "./demons.json" with { type: "json" };

for (let index = 0; index <= 150; index++) {
    
    let nouvelleCard = document.createElement("div")
    let imgCard = document.createElement("img")
    let boiteTexte = document.createElement("div")
    let titreCard = document.createElement("h2")
    let linkCard = document.createElement("a")
    let descriptionCard = document.createElement("p")
    let descriptionCard2 = document.createElement("div")
    let verifiedBy = document.createElement("p")
    let playerProfile = document.createElement("a")
    let drapeau = document.createElement("img")
    
    nouvelleCard.classList.add("card")
    descriptionCard.classList.add("descriptionCardText")
    descriptionCard2.classList.add("descriptionCardText2")
    imgCard.src = data[index].image
    imgCard.alt = data[index].name
    titreCard.classList.add("tsII")
    linkCard.textContent = "#"+ (index+1) + " - " + data[index].name 
    linkCard.href = "./pages/tsII.html"
    descriptionCard.textContent = "By"+" "+ data[index].author +" "+"and more"  
    verifiedBy.textContent = "Verified by" + ":"
    playerProfile.classList.add("player")
    playerProfile.textContent = data[index].verifier.name
    playerProfile.href = data[index].verifier.profile
    drapeau.src = data[index].verifier.flag
    drapeau.alt = data[index].verifier.country
    drapeau.classList.add("flag")
    descriptionCard2.classList.add("description")
    
    titreCard.appendChild(linkCard)
    
    descriptionCard2.appendChild(verifiedBy)
    descriptionCard2.appendChild(playerProfile)
    descriptionCard2.appendChild(drapeau)

    boiteTexte.appendChild(titreCard)
    boiteTexte.appendChild(descriptionCard)
    boiteTexte.appendChild(descriptionCard2)
    
    nouvelleCard.appendChild(imgCard)
    nouvelleCard.appendChild(boiteTexte)

    let body = document.querySelector(".parent1")
    body.appendChild(nouvelleCard)

}