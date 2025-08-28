console.log(document)

function getElement(id){
    const element = document.getElementById(id)
    return element;
}

//delegation technique

getElement("product-box").addEventListener("click",function(e){
    e.target.className.includes("cart-btn")
    alert("cart clicked")
    const cartbtn = e.target
    const productImage = cartbtn.parentNode.parentNode.children[0].children[0].src
       const productTitle = cartbtn.parentNode.parentNode.children[1].children[1].innerText
       
       const productPrice = cartbtn.parentNode.parentNode.children[1].children[2].children[0].innerText
       
        const totalPrice = getElement("total-price").innerText

         const currentPrice = Number(productPrice) + Number(totalPrice)

        getElement("total-price").innerText = currentPrice
        
        const cartContainer = getElement("cart-container")

     const newCart = document.createElement("div")

    newCart.innerHTML=`
     <div class=" bg-gray-200 rounded-xl flex justify-between p-4">
                  <img src="${productImage}" class="w-10" alt="">
                  <div class="">
                    <h2 class="font-bold">${productTitle}</h2>
                    <h2 class="font-bold">${productPrice}tk</h2>
                  </div>
                </div>
    `

    cartContainer.append(newCart)

    const quantity = getElement("total-quantity").innerText

    const currentQuantity = Number(quantity) + 1

    getElement("total-quantity").innerText=currentQuantity
})

// traverse technique

// const cartbtns= document.getElementsByClassName("cart-btn")
// console.log(cartbtns)

// for(let cartbtn of cartbtns){
//     cartbtn.addEventListener("click",function(){
//        const productImage = cartbtn.parentNode.parentNode.children[0].children[0].src
//        const productTitle = cartbtn.parentNode.parentNode.children[1].children[1].innerText
       
//        const productPrice = cartbtn.parentNode.parentNode.children[1].children[2].children[0].innerText
       
//         const totalPrice = getElement("total-price").innerText

//          const currentPrice = Number(productPrice) + Number(totalPrice)

//         getElement("total-price").innerText = currentPrice
        
//         const cartContainer = getElement("cart-container")

//      const newCart = document.createElement("div")

//     newCart.innerHTML=`
//      <div class=" bg-gray-200 rounded-xl flex justify-between p-4">
//                   <img src="${productImage}" class="w-10" alt="">
//                   <div class="">
//                     <h2 class="font-bold">${productTitle}</h2>
//                     <h2 class="font-bold">${productPrice}tk</h2>
//                   </div>
//                 </div>
//     `

//     cartContainer.append(newCart)

//     const quantity = getElement("total-quantity").innerText

//     const currentQuantity = Number(quantity) + 1

//     getElement("total-quantity").innerText=currentQuantity

//     })
// }

// document.getElementById("clear-btn").addEventListener("click",function(){
//     const cartContainer = getElement("cart-container")
//     cartContainer.innerHTML=""

//     getElement("total-price").innerText =0

//     getElement("total-quantity").innerText=0
// })

// traditional technique
// document.getElementById("cart-btn-1").addEventListener("click",function(){
//     const title = getElement("cart-title-1").innerText
//     const price = getElement("cart-price-1").innerText
    
//     const totalPrice = getElement("total-price").innerText

//     currentPrice = Number(price) + Number(totalPrice)

//     getElement("total-price").innerText = currentPrice.toFixed(2)

//     const cartContainer = getElement("cart-container")

//     const newCart = document.createElement("div")

//     newCart.innerHTML=`
//     <div class=" bg-gray-200 rounded-xl flex justify-between p-4">
//                   <img src="./assets/kitchen-1.png" class="w-10" alt="">
//                   <div class="">
//                     <h2 class="font-bold">${title}</h2>
//                     <h2 class="font-bold">${price}tk</h2>
//                   </div>
//                 </div>
//     `

//     cartContainer.append(newCart)
    

// })