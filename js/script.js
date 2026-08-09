//---------------- 1. SELECTION DES ELEMENTS -----------

const totalElement = document.querySelector(".total");
const cards = document.querySelectorAll(".list-products .card");

//---------------- 2. CALCUL DU PRIX TOTAL ---------------

function updateTotal(){
    let total = 0;
    const cardsRestantes = document.querySelectorAll(".list-products .card");

    for (let i = 0; i < cardsRestantes.length; i++){
        const price = parseInt(cardsRestantes[i].querySelector(".unit-price").textContent);
        const quantity = parseInt(cardsRestantes[i].querySelector(".quantity").textContent);
        total += price * quantity;
    }

    totalElement.textContent = total + "$";
}

//---------------- 3. GESTION DE CHAQUE PRODUIT -----------------

for(let i = 0; i < cards.length; i++){
    const card = cards[i];

    const plus = card.querySelector(".fa-plus-circle");
    const minus = card.querySelector(".fa-minus-circle");
    const trash = card.querySelector(".fa-trash-alt");
    const heart = card.querySelector(".fa-heart");
    const quantity = card.querySelector(".quantity");

 //--------------- 4. INCREMENTATION --------------------------------
    
    plus.addEventListener("click", 
        function(){
            quantity.textContent = parseInt(quantity.textContent) + 1;
            updateTotal();
        }
    );


 //--------------- 5. DECREMENTATION SANS DESCENDRE EN DESSOUS DE 0 -----
 
    minus.addEventListener("click",
        function(){
            const current = parseInt(quantity.textContent);
            if (current > 0){
                quantity.textContent = current - 1;
                updateTotal();
            }
        }
    );

 //-------------- 6. POUBELLE: SUPPRIMER LE PRODUIT ----------------------

    trash.addEventListener("click",
        function(){
            card.parentElement.remove();
            updateTotal();
        }
    );

 //-------------- 7. coeur : LIKER/UNLIKER ---------------------------------
 
    heart.addEventListener("click",
        function(){
            heart.classList.toggle("liked");
        }
    );
}

//--------------- 8. INITIALISATION ----------------------------------------

    updateTotal();