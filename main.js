// Récupère les éléments du thème 
let textchange = document.querySelectorAll(".h1acc,.franchise,.gameplay,.milieu,.titre,.donjon,.liens,.prez")
let fondchange = document.getElementById("acc")
let fondp5 = document.querySelectorAll(".p5")
let fondp3 = document.querySelectorAll(".p3")
let bannierep5 = document.querySelector(".headerP5")
let bannierep3 = document.querySelector(".headerP3")
let p3 = document.querySelectorAll(".p3histoire,.p3h,.p3themes,.p3ambiance,.p3t,.p3a,.p3pe,.p3perso,.p3diff,.p3og,.p3fes,.p3p,.p3ogp,.p3fesp,.p3pp,.p3rp,.p3r")
let p4 = document.querySelectorAll(".p4histoire,.p4h,.p4themes,.p4ambiance,.p4t,.p4a,.p4pe,.p4perso,.p4diff,.p4og,.p4r,.p4ogp,.p4rp,.p4g,.p4gp")
let p5 = document.querySelectorAll(".p5histoire,.p5h,.p5themes,.p5ambiance,.p5t,.p5a,.p5pe,.p5perso,.p5diff,.p5og,.p5r,.p5ogp,.p5rp")
let fondCombat = document.getElementById("page-combat")
let menuBurger = document.getElementById("menuBurger")
let btnBurger = document.querySelector(".btn-burger")

// Met la page Persona 5 en Light mode car elle est en dark mode de base et son light mode est son mode dark
fondp5.forEach(function(fond){
        fond.classList.toggle("p52")
    })
p5.forEach(function(changement){
        changement.classList.toggle("toutp5")
    })
if (bannierep5) {
        bannierep5.classList.toggle("bannierep5")
    }

// Active ou désactive toutes les classes de thème sur la page
function appliquerClasses() {
    textchange.forEach(function(txt){
        txt.classList.toggle("black")
    })
    if (fondchange) {
        fondchange.classList.toggle("fondsombre")
    }
    fondp5.forEach(function(fond){
        fond.classList.toggle("p52")
    })
    fondp3.forEach(function(fond){
        fond.classList.toggle("darkhour")
    })
    p5.forEach(function(changement){
        changement.classList.toggle("toutp5")
    })
    p3.forEach(function(changement){
        changement.classList.toggle("toutp3")
    })
    p4.forEach(function(changement){
        changement.classList.toggle("toutp4inverti")
    })
    if (bannierep5)
        bannierep5.classList.toggle("bannierep5")
    if (bannierep3)
        bannierep3.classList.toggle("bannierep3")
    if (fondCombat) {
        fondCombat.classList.toggle("combat-sombre")
    }
    if (menuBurger) {
        menuBurger.classList.toggle("menu-sombre")
    }
    if (btnBurger) {
        btnBurger.classList.toggle("btn-sombre")
    }
}

// Change le mode et met à jour le localStorage
function sombre(){
    appliquerClasses()
    voirsisombre()
}

// Initialise et applique l'état sombre sauvegardé
if (localStorage.getItem("dark") == null){
    localStorage.setItem("dark","false")
}
if (localStorage.getItem("dark") == "true"){
    appliquerClasses()
}

// Inverse la valeur "true"/"false" dans localStorage
function voirsisombre(){
    if (localStorage.getItem("dark") == "true"){
        localStorage.setItem("dark","false")
    }
    else {
        localStorage.setItem("dark","true")
    }
}

// Ouvre ou ferme le menu burger
function ouvrirMenu() {
    let menu = document.getElementById("menuBurger")
    menu.classList.toggle("ouvert")
}

// Stats des deux combattants
personnage1 = {
    nom : "Teddie",
    pv : 30,
    attaque: [5,7,9],
    precision: 0.4
}
personnage2 = {
    nom : "Morgana",
    pv : 30,
    attaque: [3,5,7],
    precision: 0.6
}

// Retire des PV aléatoires à la victime
function attaque(attaquant,victime){
    choix = getRandomInt(3)
    victime.pv = victime.pv - attaquant.attaque[choix]
}
// Teste si l'attaque touche
function precision(personne){   
    return Math.random() < personne.precision
}
// Tire un entier entre 0 et max - 1
function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

// Met à jour les stats affichées dans le site
function majStats() {
    let nom1 = document.getElementById("nom1")
    let pv1 = document.getElementById("pv1")
    let atk1 = document.getElementById("atk1")
    let pre1 = document.getElementById("pre1")

    let nom2 = document.getElementById("nom2")
    let pv2 = document.getElementById("pv2")
    let atk2 = document.getElementById("atk2")
    let pre2 = document.getElementById("pre2")

    if (nom1) nom1.innerHTML = personnage1.nom
    if (pv1) pv1.innerHTML = personnage1.pv + " PV"
    if (atk1) atk1.innerHTML = "Attaque : " + personnage1.attaque.join(" / ")
    if (pre1) pre1.innerHTML = "Précision : " + Math.round(personnage1.precision * 100) + "%"

    if (nom2) nom2.innerHTML = personnage2.nom
    if (pv2) pv2.innerHTML = personnage2.pv + " PV"
    if (atk2) atk2.innerHTML = "Attaque : " + personnage2.attaque.join(" / ")
    if (pre2) pre2.innerHTML = "Précision : " + Math.round(personnage2.precision * 100) + "%"
}

// Joue l'animation d'un coup puis lance suite
function animerCoup(attaquant, victime, elAttaquant, elVictime, classeAvance, suite) {
    let log = document.getElementById("log-combat")

    if (elAttaquant) elAttaquant.classList.add(classeAvance)

    setTimeout(function() {
        if (!precision(attaquant)) {
            if (elAttaquant) elAttaquant.classList.add("rate")

            let msg = attaquant.nom + " rate son attaque !"
            console.log(msg)
            if (log) log.innerHTML = msg

            setTimeout(function() {
                if (elAttaquant) {
                    elAttaquant.classList.remove("rate")
                    elAttaquant.classList.remove(classeAvance)
                }
                setTimeout(suite, 550)
            }, 550)
            return
        }

        attaque(attaquant, victime)
        if (victime.pv < 0) victime.pv = 0
        majStats()
        if (elVictime) elVictime.classList.add("degats")

        let msg = attaquant.nom + " attaque, il reste " + victime.pv + "pv à " + victime.nom
        console.log(msg)
        if (log) log.innerHTML = msg

        setTimeout(function() {
            if (elVictime) elVictime.classList.remove("degats")
            if (elAttaquant) elAttaquant.classList.remove(classeAvance)

            setTimeout(suite, 550)
        }, 450)
    }, 500)
}

// Enchaîne les attaques ou affiche la fin du combat
function tourCombat() {
    let elPerso1 = document.getElementById("perso1")
    let elPerso2 = document.getElementById("perso2")
    let log = document.getElementById("log-combat")
    let btn = document.getElementById("btn-combat")

    if (personnage1.pv <= 0 || personnage2.pv <= 0) {
        let fin = ""
        if (personnage1.pv <= 0 && personnage2.pv <= 0)
            fin = "Les 2 combattants sont mort"
        else if (personnage1.pv <= 0)
            fin = "Morgana a gagné"
        else if (personnage2.pv <= 0)
            fin = "Teddie a gagné"

        console.log(fin)
        if (log) log.innerHTML = fin
        if (btn) btn.disabled = false
        return
    }

    animerCoup(personnage1, personnage2, elPerso1, elPerso2, "avance-droite", function() {
        if (personnage2.pv > 0) {
            animerCoup(personnage2, personnage1, elPerso2, elPerso1, "avance-gauche", tourCombat)
        } else {
            tourCombat()
        }
    })
}

// Réinitialise les PV, bloque le bouton et démarre le combat
function combat(){
    let btn = document.getElementById("btn-combat")
    personnage1.pv = 30
    personnage2.pv = 30
    majStats()
    if (btn) btn.disabled = true
    tourCombat()
}

// Affiche les stats au chargement
majStats()