const productName = document.getElementById("product-name")
const productPrice = document.getElementById("product-price")
const productImg = document.getElementById("product-img")
const addBtn = document.getElementById("add-product")
const productContainer = document.getElementById("product-container")

let products = [{name : "wireless headphones" 
    , price : "1500" , image : "wireless.jpg"} 
    , {name : "Hp laptop new gen" , price : "250.000" , image : "product1.png"} 
    ,{name : "Canon x23 pro camera" , price : "320.000" , image : "product2.png"} ]

     
displayProducts();

addBtn.addEventListener("click" , function(){

    products.push( { name : productName.value , price : productPrice.value , image : productImg.value } )

    displayProducts()

})

    function displayProducts(){
        let output = "";

        for(let i = 0 ; i < products.length ; i++) {

            output +=`
                <div class="product-box">
                    <img src ="${products[i].image}" >
                    <h3 class = "product-Title" >${products[i].name}</h3>
                    <h4 class = "product-price" >${products[i].price} da</h4>
                </div>
            `
            
        }

        productContainer.innerHTML = output

        

    }
