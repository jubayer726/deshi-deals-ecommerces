// console.log(object);
function getElement(id){
    const elements = document.getElementById(id)
    return elements;
}

//Traverse technique

// const cardbtns = document.getElementsByClassName('card-btn')
//     for(let cardbutton of cardbtns){
//         cardbutton.addEventListener('click', function(){
//             const productsImg = cardbutton.parentNode.parentNode.parentNode.children[0].children[0].src;
//             const productsTitle = cardbutton.parentNode.parentNode.children[0].innerText;
//             const productsPirce = cardbutton.parentNode.parentNode.children[1].innerText;
            
            
//             const totalPrice = getElement("total-price").innerText;
//             const currenTotal = Number(totalPrice);
//             console.log(currenTotal);
//             getElement("total-price").innerText = currenTotal;
//         })
//     }


document.getElementById('card-btn1').addEventListener('click', function(){
    
    const title = getElement('card-title1').innerText;
    const price = getElement('card-price1').innerText;

    const totalPrice =getElement('total-price').innerText;
    let currenTotal = Number(price) + Number(totalPrice);

    getElement('total-price').innerText = currenTotal.toFixed(2);

    //cought the "cart-contrainer"
    const cardContainer = getElement('cart-contrainer');
    
    //cteate a div
    const newCart = document.createElement("div");
    newCart.innerHTML = `
                    <div class="flex justify-between bg-gray-100 rounded-xl m-4 p-4 ">
                            <div><img class="w-10" src="./photos/kitchen-1.png" alt="">
                            </div>
                            <div>
                                <h1 class="font-semibold">${title}</h1>
                                <p class="text-gray-500">${price} TK</p>
                            </div>
                        </div>
    `;
// add to the "cart-contrainer"
cardContainer.append(newCart);


 const discound = getElement('discount').innerText;
    
    if(discound > 200){
       offerPrice = discound - (discound * 100) / 100 ;
       console.log(offerPrice);
    }

 const grandTotal = getElement('grad-total-price').innerText;
 const total = Number(currenTotal) - Number(discound);
 getElement('grad-total-price').innerText = total;
})