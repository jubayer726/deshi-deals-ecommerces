// console.log(object);
function getElement(id){
    const elements = document.getElementById(id)
    return elements;
}

document.getElementById('card-btn1').addEventListener('click', function(){
    
    const title = getElement('card-title1').innerText;
    const price = getElement('card-price1').innerText;
    console.log(title, price);

    const totalPrice =getElement('total-price').innerText;
    let currenTotal = Number(price) + Number(totalPrice);

    getElement('total-price').innerText = currenTotal.toFixed(2);

    //cought the "cart-contrainer"
    const cardContainer = getElement('cart-contrainer');
    
    //cteate a div
    const newCart = document.createElement("div");
    newCart.innerHTML = `
                    <div class="flex justify-between bg-gray-100 rounded-xl p-4 ">
                            <div><img class="w-10" src="./photos/kitchen-1.png" alt="">
                            </div>
                            <div>
                                <h1 class="font-semibold">K. Accessories</h1>
                                <p class="text-gray-500">29.00 TK</p>
                            </div>
                        </div>
    `;
// add to the "cart-contrainer"
cardContainer.append(newCart);
})