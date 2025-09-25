const navIcon = document.getElementById('nav-menu-icon');
const menuContainer = document.getElementById('responsive-menu-container');
const menuCloseIcon = document.getElementById('menu-close-icon');


navIcon.addEventListener('click',()=>menuContainer.classList.add('menu-active'));

menuCloseIcon.addEventListener('click',()=>menuContainer.classList.remove('menu-active'));


let currentImg = document.getElementById("current-img");
let thumbImg = document.querySelectorAll(".thumb-images img");

thumbImg.forEach(img => {
    img.addEventListener('click', () => {
        let largeImgUrl = img.dataset.large;
        currentImg.src = largeImgUrl;


        thumbImg.forEach(i => {
            i.classList.remove('active');
            img.classList.add('active');
        })
    })
});

const plus = document.querySelector('.plus-btn');
const minus = document.querySelector('.minus-btn');
const quantity = document.querySelector('.quantity');

let qty = 0;

plus.addEventListener('click', () => {
    qty++;

    quantity.textContent = qty;

});
minus.addEventListener('click', () => {
    if (qty != 0) {
        qty--;

        quantity.textContent = qty;
    }
});

const cartBox = document.querySelector('.cart-item-container');
const avatarBox = document.querySelector('.nav-avatar');

avatarBox.addEventListener('click', (e) => {
    e.stopPropagation();
    cartBox.classList.toggle('open');
})

document.addEventListener('click', (e) => {
    if (!cartBox.contains(e.target) && !avatarBox.contains(e.target) && !checkoutBtn.contains(e.target)) {
        cartBox.classList.remove('open');
    }
})

const emptyCart = document.getElementById('empty-cart');
const filledCart = document.getElementById('filled-cart');
const cartProducts = document.getElementById('cart-products');
const checkoutBtn = document.getElementById('add-product-btn');

const cartItems = [];

checkoutBtn.addEventListener('click', () => {
    cartBox.classList.add('open');

    const title = document.getElementById('product-title').textContent;
    const currentPrice = document.getElementById('price').textContent;
    const qty = document.getElementById('product-quantity').textContent;
    document.getElementById('product-quantity').textContent;
    const productImg = document.getElementById('current-img').src;


    const existing = cartItems.find(item => item.title === title);
    if (!existing) {
        cartItems.push({ title, currentPrice, qty, productImg })
    } else {
        existing.qty = qty
    }
    // const qtyupdater = cartItems.find(item => item.qty === qty);
    // if (!qtyupdater) {
    //     cartItems.qty = qty;
    // }

    redenItems();

})
// const qtyupdater = cartItems.find(item => item.qty === qty);
// if (!qtyupdater) {
//     cartItems.qty = qty;
// }

const redenItems = () => {
    if (cartItems.length == 0) {
        emptyCart.style.display = "flex";
        filledCart.style.display = 'none';
        return;
    }
    emptyCart.style.display = "none";
    filledCart.style.display = 'block';

    cartProducts.innerHTML = "";
    cartItems.forEach((item, idx) => {
        let totalAmmount = parseFloat(item.qty) * parseFloat(item.currentPrice.replace('$', ''));
        const div = document.createElement("div");
        div.classList = "cart-item-product";
        div.innerHTML = `
        <div class="cart-item-img"><img src="${item.productImg}" alt="" srcset="">
                        </div>
                        <div class="Cart-item-title">
                            <h4>${item.title}<br>
                                ${item.currentPrice} X ${item.qty} <span style="color: var(--black-lightbox);">$${totalAmmount}.00</span></h4>
                        </div>
                        <div class="delete-container" data-index = "${idx}">
                            <img src="./image/icon-delete.svg" alt="" srcset="">
                        </div>
        `
        cartProducts.appendChild(div);
    })

}
cartProducts.addEventListener('click', (e) => {
    const index = e.target.closest('.delete-container');
    cartItems.splice(index, 1);
    redenItems();
})

const closeBtn = document.getElementById('close-icon');
const lightBox = document.getElementById('lightbox');
const lightBoxCurrentImg = document.getElementById('light-box-current-img');
const previousBtn = document.getElementById('previous-icon');
const nextBtn = document.getElementById('next-icon');
const lightBoxthumbImg = document.querySelectorAll('.lightbox-thumb-images img')

let currentIndex = 0

previousBtn.addEventListener('click', () => {

})

currentImg.addEventListener('click', () => {
    lightBox.style.display = "flex"
    lightBoxCurrentImg.src = currentImg.src;

    lightBoxthumbImg.forEach((e) => e.classList.remove('active'));
    currentIndex = [...lightBoxthumbImg].findIndex(
        (t) => t.dataset.large === lightBoxCurrentImg.src
    );

    lightBoxthumbImg[currentIndex].classList.add('active');


});

closeBtn.addEventListener('click', () => lightBox.style.display = "none");


function showImage(idx) {
    currentIndex = (idx + lightBoxthumbImg.length) % lightBoxthumbImg.length;
    lightBoxCurrentImg.src = lightBoxthumbImg[currentIndex].dataset.large;
    lightBoxthumbImg.forEach((e) => e.classList.remove('active'));
    lightBoxthumbImg[currentIndex].classList.add('active');

}

previousBtn.addEventListener('click', () => { showImage(currentIndex - 1) });
nextBtn.addEventListener('click', () => { showImage(currentIndex + 1) });

lightBoxthumbImg.forEach((img) => {
    
    img.addEventListener('click', () => {
        lightBoxthumbImg.forEach((e) => e.classList.remove('active'));
        lightBoxCurrentImg.src = img.dataset.large;
        
        img.classList.add('active');
    })
})

const responsivePreviourBtn = document.getElementById('responsive-previous-icon');


const responsiveNextBtn = document.getElementById('responsive-next-icon');

const imageArray = ["./image/image-product-1.jpg","./image/image-product-2.jpg","./image/image-product-3.jpg","./image/image-product-4.jpg"]

let rescurrentIndex = 0;

function ResShowImage(resIdx) {
    rescurrentIndex = (resIdx + imageArray.length) % imageArray.length;
      currentImg.src = imageArray[rescurrentIndex];
}

responsivePreviourBtn.addEventListener('click', () => { ResShowImage(rescurrentIndex - 1) });
responsiveNextBtn.addEventListener('click', () => { ResShowImage(rescurrentIndex     + 1) });

document.addEventListener('click', (e) => {
    const isThumbClicked = [...lightBoxthumbImg].some(img => img === e.target || img.contains(e.target));
    if (
        !currentImg.contains(e.target) &&
        !responsiveNextBtn.contains(e.target) &&
        !responsivePreviourBtn.contains(e.target) &&
        !previousBtn.contains(e.target) &&
        !nextBtn.contains(e.target) &&
        !isThumbClicked
    ) {
        lightBox.style.display = "none";
    }
});





