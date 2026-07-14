let catagory_nav_list = document.querySelector(".catagory_nav_list");
function Open_catag_list(){
    catagory_nav_list.classList.toggle("active")
}

var cart = document.querySelector(".cart");

function Open_close_cart(){
    cart.classList.toggle("active")
}
var nav_links =document.querySelector(".nav_links")

function open_menu(){
    nav_links.classList.toggle("active")

}

fetch ('products.json')
.then(response => response.json())
.then(data =>{
    const addToCartButtons = document.querySelectorAll(".btn_card")
    addToCartButtons.forEach(button =>{
        button.addEventListener("click" , (event)=>{
            const ProductId = event.target.getAttribute("data-id")
            const selectedProduct = data.find(product => product.id == ProductId)

            addToCart(selectedProduct)
            const AllMatchingButton = document.querySelectorAll(`.btn_card[data-id ="${ProductId}"]`);
            AllMatchingButton.forEach(btn =>{
                btn.classList.add("active")
                btn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Item in cart`
            })
        })
    })

})

    function addToCart(product){
        let cart = JSON.parse(localStorage.getItem('cart')) || []
        cart.push({...product , quantity:1})
        localStorage.setItem('cart' , JSON.stringify(cart))
        updateCart()
    }

function updateCart(){
    const checkoutItems = document.getElementById("checkoutItems")
    const cartItemsContainer = document.getElementById('cart_items')
    const cart  = JSON.parse(localStorage.getItem('cart')) || []

    if(checkoutItems){
        checkoutItems.innerHTML=""
    }

    var total_Price = 0;
    var total_count = 0
    cartItemsContainer.innerHTML="";
    cart.forEach((item , index) =>{

        let total_price_item = item.price * item.quantity
        total_Price+=total_price_item
        total_count+= item.quantity
        cartItemsContainer.innerHTML+=
        `
        <div class="items_cart">
                <img src="${item.img}" alt="">
                <div class="content">
                    <h4>${item.name}</h4>
                    <p class="price_cart">$${total_price_item}</p>
                    <div class="Quantity_control">
                        <button class="decrease_Quantity" data-index=${index}>-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="increase_Quantity" data-index=${index}>+</button>
                    </div>
                </div>
                <button class="delete_item" data-index=${index}><i class="fa-solid fa-trash-can"></i></button>
            </div>
        `
        if(checkoutItems){
            checkoutItems.innerHTML +=`
            <div class="item_card">
                            <div class="image_name">
                                <img src="${item.img}" alt="">

                                <div class="content">
                                    <h4>${item.name}</h4>
                                    <p class="price_card">$${total_price_item}</p>
                                    <div class="quantity_control">
                                        <button class="decrease_Quantity" data-index=${index}>-</button>
                                        <span class="quantity">${item.quantity}</span>
                                        <button class="increase_Quantity" data-index=${index}>+</button>
                                    </div>
                                </div>
                            </div>

                            <button class="delete_item" data-index=${index}><i class="fa-solid fa-trash-can"></i></button>

                        </div>
            `
        }
    })

    const price_cart_total =document.querySelector(".price_cart_total")
    const count_item_cart =document.querySelector(".Count_item_cart")
    const count_item_header =document.querySelector(".count_item_header")

    price_cart_total.innerHTML =`$${total_Price}`
    count_item_cart.innerHTML = total_count
    count_item_header.innerHTML = total_count

    const increaceButtons = document.querySelectorAll(".increase_Quantity")
    const decreaceButtons = document.querySelectorAll(".decrease_Quantity")

    if(checkoutItems){
        const subtotal_checkout = document.querySelector(".subtotal_checkout");
        const total_checkout = document.querySelector(".total_checkout")

        subtotal_checkout.innerHTML =`$${total_Price}`;
        total_checkout.innerHTML= `$${total_Price + 20}`;
    }

    increaceButtons.forEach(button =>{
        button.addEventListener('click', (event)=>{
            const itemIndex = event.target.getAttribute("data-index")
            increaseQuantity(itemIndex);
        })
    })

    decreaceButtons.forEach(button =>{
        button.addEventListener('click', (event)=>{
            const itemIndex = event.target.getAttribute("data-index")
            decreaseQuantity(itemIndex);
        })
    })

    const deleteButton = document.querySelectorAll(".delete_item");
    deleteButton.forEach(button =>{
        button.addEventListener('click',(event)=>{
            const itemIndex =event.target.closest('button').getAttribute('data-index')
            removeFromCart(itemIndex)

        })
    })

}

function increaseQuantity(index){
    let cart = JSON.parse(localStorage.getItem("cart")) || []
    cart[index].quantity +=1
    localStorage.setItem("cart" , JSON.stringify(cart))
    updateCart()
}

function decreaseQuantity(index){
    let cart = JSON.parse(localStorage.getItem("cart")) || []

    if(cart[index].quantity >1){
        cart[index].quantity -=1
    }
    
    localStorage.setItem("cart" , JSON.stringify(cart))
    updateCart()
}

function removeFromCart(index){
    const cart  = JSON.parse(localStorage.getItem('cart')) || []
    const removeProduct = cart.splice(index, 1)[0]
    localStorage.setItem('cart',JSON.stringify(cart))
    updateCart()
    updateButtonState(removeProduct.id)

}
function updateButtonState(productId){
    const AllMatchingButtons = document.querySelectorAll(`.btn_card[data-id ="${productId}"]`);
    AllMatchingButtons.forEach(button =>{
        button.classList.remove("active");
        button.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> add to cart`
    })

}
updateCart()