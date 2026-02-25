let shopSection = document.querySelector('#Shop');

fetch('https://fakestoreapi.com/products')
.then((response) => {
    return response.json();
})
.then((data) => {

    let productsContainer = document.createElement('div');
    productsContainer.classList.add('productsContainer');

    data.forEach((itms) => {

        let ItemsDiv = document.createElement('div');
        ItemsDiv.classList.add('productCard');

        ItemsDiv.setAttribute('data-category',itms.category)

        let Name = document.createElement('h3');
        Name.innerHTML = itms.title;

        let Img = document.createElement('img');
        Img.src = itms.image;

        let descriptionItm = document.createElement('p');
        descriptionItm.innerHTML = itms.description.substring(0, 80) + "...";

        let priceItm = document.createElement('p');
        priceItm.innerHTML = "$" + itms.price;

        let button = document.createElement('button');
        button.innerText = 'Add to Cart';
        button.classList.add('additms');

        button.addEventListener('click', function() {
        CartItems(itms);
});
        

        ItemsDiv.append(Name, Img, descriptionItm, priceItm, button);

        productsContainer.appendChild(ItemsDiv);
    });

    shopSection.appendChild(productsContainer);

})
.catch((error) => {
    console.log('Error fetching', error);
});


let categoryBtn = document.querySelectorAll('.catigories p');

categoryBtn.forEach((btn)=>{

    btn.addEventListener('click',()=>{

        let selectedCategory = btn.innerText.toLowerCase();
        let allCards = document.querySelectorAll('.productCard');

        allCards.forEach((card)=>{

            if (card.getAttribute('data-category') === selectedCategory) {
                card.style.display = 'block'
            } else {
                card.style.display = 'none'
            }
        })
    })
})


// addtocart working 

let button = document.createElement('button')
button.innerHTML = 'Add to Cart'
button.classList.add('additems')

button.addEventListener('click',()=>{
    CartItems(itms)
})

let total = 0
let price = 0

function CartItems(items) {
    
    total++ 
    price += items.price

   let selectedItems = document.querySelector('.selectedItems')
   selectedItems.style.display = 'block'

   let totalItem = document.querySelector('.total')
   totalItem.innerHTML = total

   let TotalPrice = document.querySelector('.totalPrice')
   TotalPrice.innerHTML = price.toFixed(2)


   let ul = document.querySelector('.ul')
   let li = document.createElement('li')
   li.innerHTML = `
   ${items.title} <br>
   <img src="${items.image}" width="50"> <br>
   ${items.description.substring(0,50)} <br>
   $${items.price}
   `
   ul.append(li)

   
    
}