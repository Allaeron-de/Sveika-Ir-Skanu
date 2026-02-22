'use strict';

const menuCards = [];

emailjs.init("GLq0KLDfNnOrOta9N");

function hover(element, enter, leave){
  element.addEventListener('mouseenter', enter)
  element.addEventListener('mouseleave', leave)
}

function openBuy(){
    const buy = document.querySelector(".buy");
    const order = buy.querySelector(".order");
    order.style.display = "grid";
    const form3 = buy.querySelectorAll("form")[1];
    console.log(form3);
    
    form3.style.display = "none";
    buy.style.display = "flex";
}
function closeBuy(){
    const buy = document.querySelector(".buy");
    buy.style.display = "none";
}

function createMenuCard(name, imgSrc, description, price){

    let newDiv = document.createElement("div");
    newDiv.classList.add("menuCard");

    let newImg = document.createElement("img");
    newImg.setAttribute("src", "../img/" + imgSrc);

    newDiv.appendChild(newImg);

    let newDiv2 = document.createElement("div");
    newDiv.appendChild(newDiv2);

    let newNameHeader = document.createElement("h3");
    newNameHeader.textContent = name;

    newDiv2.appendChild(newNameHeader);

    let newParagraphDescription = document.createElement("p");
    newParagraphDescription.textContent = description;

    newDiv2.appendChild(newParagraphDescription);

    let newParagraphPrice = document.createElement("p");
    newParagraphPrice.textContent = price + "€";

    newDiv2.appendChild(newParagraphPrice);

    let newButton = document.createElement("button");
    newButton.setAttribute("type", "button");
    newButton.textContent = "Padaryti užsakymą";

    function onMouseEnter(){
        newButton.textContent = "Užsakyk dabar!";
    }

    function onMouseLeave(){
        newButton.textContent = "Padaryti užsakymą";
    }
    hover(newButton, onMouseEnter, onMouseLeave);

    newButton.addEventListener("click", openBuy);

    newDiv2.appendChild(newButton);

    document.querySelector(".cardBox").appendChild(newDiv);
}

class Card{
    constructor(name, imgSrc, description, price){
        this.name = name;
        this.imgSrc = imgSrc;
        this.description = description;
        this.price = price;
    }
}

function newCardInArray(card){
    if(menuCards.length==0){
        menuCards[0] = card;
    }
    else{
        menuCards[menuCards.length] = card;
    }
}

const supportForm = document.querySelector(".support").querySelector("form");

supportForm.addEventListener("submit", event => {
    event.preventDefault();

    console.log("Test");
    

    emailjs.sendForm("service_igho3ud", "template_bo18haq", supportForm).then(function(response){
        console.log("email sent", response.status, response.text);
    }, function(error){
        console.error("Failed to sent email:", error);
    });
})


newCardInArray(new Card("Fusilli makaronai su vištiena ir daržovių salotomis",
                        "menu_img4.jpg", 
                        "Vištienos ir makaronų spiralės su žaliuoju pesto padažu. Patiekiama su šviežių daržovių salotomis iš pomidorų, agurkų ir ridikėlių.",
                        "10.49"));
newCardInArray(new Card("Avižiniai dribsniai su uogomis ir žemės riešutų sviestu",
                        "menu_img1.jpg", 
                        "Avižiniai dribsniai su mėlynėmis, avietėmis, gervuogėmis ir bananu. Aplieti žemės riešutų sviestu. Sveiki ir sotūs pusryčiai.",
                        "4.99"));
newCardInArray(new Card("Grikių dubenėlis su avokadu, kiaušiniu ir sūriu",
                        "menu_img5.jpg", 
                        "Sveiki ir sotūs pusryčiai: purūs grikiai, šviežias agurkas, prinokęs avokadas, virtas kiaušinis ir pjaustytas sūris.",
                        "7.99"));

newCardInArray(new Card("Vištienos vinegretas su rugine duona",
                        "menu_img6.jpg", 
                        "Klasikinis burokėlių, bulvių, morkų ir žirnelių vinegretas. Patiekiamas su virta vištiena ir ruginės duonos riekelėmis.",
                        "8.99"));
newCardInArray(new Card("Baltyminės košės salotos su vištiena ir bolivine balanda",
                        "menu_img3.jpg", 
                        "Virta košė, kepta vištienos krūtinėlė, du kietai virti kiaušiniai, mišrios salotos, vyšniniai pomidorai ir pjaustyta paprika.",
                        "11.49"));
newCardInArray(new Card("Grilyje kepta vištiena, grikiai ir grybai",
                        "menu_img7.jpg", 
                        "Grilyje kepta vištienos filė, aromatingi purūs grikiai ir grybai subtiliame kreminiame padaže. Patiekalą papildo šviežios traškių agurkų, sultingų pomidorų ir žalumynų salotos.",
                        "10.99"));
newCardInArray(new Card("Fusilli makaronų salotos su vištiena ir feta",
                        "menu_img2.jpg", 
                        "Spiraliniai fusilli makaronai, kepta vištienos filė, raudonosios pupelės, šviežios rukolos, vyšniniai pomidorai ir agurkai. ",
                        "8.99"));
newCardInArray(new Card("Sveika vaisių pica su bananu ir obuoliu",
                        "menu_img8.jpg", 
                        "Šveicariška tešlos pica su augaliniu aliejumi (be sviesto), aplieta puriu minkštos varškės sluoksniu. Papuošta plonais banano ir obuolio griežinėliais, šviežiomis mėlynėmis ir kvapniais mėtų lapeliais.",
                        "6.99"));
newCardInArray(new Card("Graikiškos keptos vištienos salotos",
                        "menu_img9.jpg", 
                        "vištienos filė, šviežios rukolos ir agurkai, vyšniniai pomidorai, Kalamata alyvuogės ir trupintas fetos sūris. Pagardintos lengvu alyvuogių aliejaus padažu, pagardintu džiovintu raudonėliu.",
                        "11.99"));

try{
    const rez = document.querySelector(".rez").querySelector("form");
rez.addEventListener('submit', e => {
    
    e.preventDefault();

   emailjs.sendForm("service_igho3ud", "template_lf9khgp", rez).then(function(response){
        console.log("email sent", response.status, response.text);
    }, function(error){
        console.error("Failed to sent email:", error);
    });
});  
}
catch{
    console.log("OK");
}
                       
const form = document.querySelector(".buy").querySelectorAll("form")[1];
const form2 = document.querySelector(".order");

const order = {
    
}

menuCards.forEach((element, i) => {
    createMenuCard(element.name, element.imgSrc, element.description, element.price);

    const newText = document.createElement("label");
    newText.setAttribute("for", "input")
    newText.textContent = element.name;

    const newInput = document.createElement("input");
    newInput.setAttribute("type", "number");
    newInput.setAttribute("min", "0");
    newInput.setAttribute("value", "0");
    newText.style.alignSelf = "center";
    newInput.style.alignSelf = "center";
    newInput.style.width = "10vh";
    if(i==menuCards.length-1 && (i+1)%2!=0){
        newInput.style.gridColumn = "span 3";
        newText.style.justifySelf = "start";
    }
    
    form2.appendChild(newText);
    form2.appendChild(newInput);   
});



const price = document.createElement("p");
price.setAttribute("name", "price");
price.textContent = "Kaina: 0.00" + "€";



const submitButton = document.createElement("button");
submitButton.addEventListener('click', ()=>{
    form2.style.display = "none";
    form.style.display = "flex";
})
submitButton.textContent = "Išsaugoti";
submitButton.setAttribute("type", "button");
form2.appendChild(submitButton);

form2.appendChild(price);

function updatePrice(newPrice){
    price.textContent = "Kaina: " + newPrice + "€";
}

form2.addEventListener("change", (e)=>{
    const inputs = form2.querySelectorAll("input");
    let newPrice = 0;

    inputs.forEach(el => {
        const label = el.previousElementSibling;
        menuCards.forEach((item, index) => {
            if(item.name == label.textContent){
                newPrice += item.price * el.value;
                if(el.value > 0){
                    order[index] = item.name;
                    order[index + " count"] = el.value;
                }
                if(el.value == 0){
                    
                    for(let i in order){
                        if(order[i] == label.textContent){
                            
                            delete order[i];
                            delete order[i + " count"];
                        }
                    }
                }
                }
            }
        )
    })
    order["price"] = newPrice.toFixed(2);
    updatePrice(newPrice.toFixed(2));
})


form.addEventListener("change", (e)=>{
    e.preventDefault();
    let value = document.querySelector('input[name="pay"]:checked').value;
    
    if(value == "Kortele"){
        document.querySelector(".cardInfo").style.display = "block";
    }
    else{
        document.querySelector(".cardInfo").style.display = "none";
    }
});

function openHelp(){
    const box = document.querySelector(".support");

    box.style.display = "block";
}
function closeHelp(){
   const box = document.querySelector(".support");

    box.style.display = "none";
}




