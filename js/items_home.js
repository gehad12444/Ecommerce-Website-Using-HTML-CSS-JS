fetch ('products.json')
.then(response => response.json())
.then(data =>{

    const cart = JSON.parse(localStorage.getItem('cart')) || []
    
    const swiper_items_sale =document.getElementById("swiper_items_sale")
    const swiper_elctronics =document.getElementById("swiper_elctronics")
    const swiper_appliances =document.getElementById("swiper_appliances")
    const swiper_mobiles =document.getElementById("swiper_mobiles")
    data.forEach(product => {

        if(product.old_price){

            const IsInCart = cart.some(cartItem =>cartItem.id === product.id)
            const persent_disc = Math.floor((product.old_price - product.price) / product.old_price *100)
            swiper_items_sale.innerHTML += `
            <div class="swiper-slide product">
                        <span class="sale_present">%${persent_disc}</span>
                        <div class="img_product">
                            <a href="#"><img src="${product.img}" alt=""></a>
                        </div>
                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>
                        <p class="name_product"><a href="#">${product.name}</a></p>
                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            <p class="old_price">$${product.old_price}</p>
                        </div>
                        <div class="icons">
                            <span class="btn_card ${IsInCart ? 'active' :''} " data-id=${product.id}>
                                <i class="fa-solid fa-cart-shopping"></i> ${IsInCart ? 'Item in cart' :'add to cart'}
                            </span>
                            <span class="icon_product"><i class="fa-regular fa-heart"></i></span>
                        </div>
                    </div>
            `
        }
    });
    data.forEach((product =>{
        if (product.catetory == "electronics"){
            const IsInCart = cart.some(cartItem =>cartItem.id === product.id)
            const old_price_paragraph = product.old_price ? `<p class="old_price">$${product.old_price}</p>`: ""
            const persent_disc = Math.floor((product.old_price - product.price) / product.old_price *100)
            const persent_disc_div = product.old_price ? `<span class="sale_present">%${persent_disc}</span>`: ""
            
            swiper_elctronics.innerHTML += `
            <div class="swiper-slide product">
                        ${persent_disc_div}
                        <div class="img_product">
                            <a href="#"><img src="${product.img}" alt=""></a>
                        </div>
                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>
                        <p class="name_product"><a href="#">${product.name}</a></p>
                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            ${old_price_paragraph}
                        </div>
                        <div class="icons">
                            <span class="btn_card ${IsInCart ? 'active' :''} " data-id=${product.id}>
                                <i class="fa-solid fa-cart-shopping"></i> ${IsInCart ? 'Item in cart' :'add to cart'}
                            </span>
                            <span class="icon_product"><i class="fa-regular fa-heart"></i></span>
                        </div>
                    </div>
            `
        }
    }))
    data.forEach((product =>{
        if (product.catetory == "appliances"){
            const IsInCart = cart.some(cartItem =>cartItem.id === product.id)
            const old_price_paragraph = product.old_price ? `<p class="old_price">$${product.old_price}</p>`: ""
            const persent_disc = Math.floor((product.old_price - product.price) / product.old_price *100)
            const persent_disc_div = product.old_price ? `<span class="sale_present">%${persent_disc}</span>`: ""
            
            swiper_appliances.innerHTML += `
            <div class="swiper-slide product">
                        ${persent_disc_div}
                        <div class="img_product">
                            <a href="#"><img src="${product.img}" alt=""></a>
                        </div>
                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>
                        <p class="name_product"><a href="#">${product.name}</a></p>
                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            ${old_price_paragraph}
                        </div>
                        <div class="icons">
                            <span class="btn_card ${IsInCart ? 'active' :''} " data-id=${product.id}>
                                <i class="fa-solid fa-cart-shopping"></i> ${IsInCart ? 'Item in cart' :'add to cart'}
                            </span>
                            <span class="icon_product"><i class="fa-regular fa-heart"></i></span>
                        </div>
                    </div>
            `
        }
    }))
    data.forEach((product =>{
        if (product.catetory == "mobiles"){
            const IsInCart = cart.some(cartItem =>cartItem.id === product.id)
            const old_price_paragraph = product.old_price ? `<p class="old_price">$${product.old_price}</p>`: ""
            const persent_disc = Math.floor((product.old_price - product.price) / product.old_price *100)
            const persent_disc_div = product.old_price ? `<span class="sale_present">%${persent_disc}</span>`: ""
            
            swiper_mobiles.innerHTML += `
            <div class="swiper-slide product">
                        ${persent_disc_div}
                        <div class="img_product">
                            <a href="#"><img src="${product.img}" alt=""></a>
                        </div>
                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>
                        <p class="name_product"><a href="#">${product.name}</a></p>
                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            ${old_price_paragraph}
                        </div>
                        <div class="icons">
                            <span class="btn_card ${IsInCart ? 'active' :''} " data-id=${product.id}>
                                <i class="fa-solid fa-cart-shopping"></i> ${IsInCart ? 'Item in cart' :'add to cart'}
                            </span>
                            <span class="icon_product"><i class="fa-regular fa-heart"></i></span>
                        </div>
                    </div>
            `
        }
    }))
    swiper.update();
})