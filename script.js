let accounts = [
{
id:1,
title:"Mythic Glory 1200 Skin",
game:"Mobile Legends",
price:1500000,
image:"https://picsum.photos/500/300?1"
},
{
id:2,
title:"Heroic Bundle Langka",
game:"Free Fire",
price:900000,
image:"https://picsum.photos/500/300?2"
},
{
id:3,
title:"Immortal Bundle",
game:"Valorant",
price:2500000,
image:"https://picsum.photos/500/300?3"
}
];

let cartCount = 0;
let totalHarga = 0;

function renderAccounts(){

const search =
document.getElementById("searchInput").value.toLowerCase();

const grid =
document.getElementById("accountGrid");

grid.innerHTML = "";

accounts
.filter(a => a.title.toLowerCase().includes(search))
.forEach(acc => {

grid.innerHTML += `

<div class="card"><img src="${acc.image}"><div class="card-body"><h3>${acc.title}</h3><p>${acc.game}</p><div class="price">
Rp ${acc.price.toLocaleString('id-ID')}
</div><div class="card-buttons"><button class="btn-cart"
onclick="addToCart('${acc.title}', ${acc.price}, '${acc.image}', this)">
<i class="fa-solid fa-cart-plus"></i>
Keranjang
</button>

<button class="btn-buy"
onclick="showDetail(${acc.id})">
Beli
</button>

</div></div></div>
`;
});}

function addToCart(name, price, image, btn){

animateToCart(btn);

cartCount++;
totalHarga += price;

document.getElementById("cartCount").innerText = cartCount;

document.getElementById("cartTotal").innerText =
"Rp " + totalHarga.toLocaleString("id-ID");

document.getElementById("cartItems").innerHTML += `

<div class="cart-item"><img src="${image}" class="cart-img"><div class="cart-info">
<h4>${name}</h4>
<span>Rp ${price.toLocaleString("id-ID")}</span>
</div></div>
`;}

function toggleCart(){

document
.getElementById("cartDrawer")
.classList.toggle("active");

}

function showDetail(id){

const item = accounts.find(x => x.id === id);

document.getElementById("detailImage").src = item.image;
document.getElementById("detailTitle").innerText = item.title;
document.getElementById("detailGame").innerText = item.game;
document.getElementById("detailPrice").innerText =
"Rp " + item.price.toLocaleString("id-ID");

document.getElementById("detailModal")
.classList.add("active");

}

function closeDetail(){

document.getElementById("detailModal")
.classList.remove("active");

}

function buyNow(name){

window.open(
"https://wa.me/6285383826046?text=Halo NOVAL STORE, saya ingin membeli akun " + encodeURIComponent(name),
"_blank"
);

}

function checkoutCart(){

window.open(
"https://wa.me/6285383826046?text=Halo NOVAL STORE, saya ingin checkout keranjang saya",
"_blank"
);

}

function openSellModal(){

document
.getElementById("sellModal")
.classList.add("active");

}

function closeSellModal(){

document
.getElementById("sellModal")
.classList.remove("active");

}

function goToMarketplace(){

document.querySelector(".hero").style.display = "none";

document.getElementById("marketplace")
.scrollIntoView({
behavior:"smooth"
});

}

function goHome(){

document.querySelector(".hero").style.display = "block";

window.scrollTo({
top:0,
behavior:"smooth"
});

}

function animateToCart(btn){

    const card = btn.closest(".card");
    const img = card.querySelector("img");

    const clone = img.cloneNode(true);

    const imgRect = img.getBoundingClientRect();
    const cartRect = document
    .querySelector(".cart-icon")
    .getBoundingClientRect();

    clone.classList.add("fly-cart");

    clone.style.position = "fixed";
    clone.style.zIndex = "99999";

    // Mulai dari tengah gambar
    clone.style.left =
    (imgRect.left + imgRect.width / 4) + "px";

    clone.style.top =
    (imgRect.top + imgRect.height / 4) + "px";

    clone.style.width =
    (imgRect.width / 2) + "px";

    clone.style.height =
    (imgRect.height / 2) + "px";

    clone.style.borderRadius = "10px";
    clone.style.objectFit = "cover";

    document.body.appendChild(clone);

    setTimeout(() => {

        clone.style.transition =
        "all .8s cubic-bezier(.22,.61,.36,1)";

        clone.style.left =
        (cartRect.left + 10) + "px";

        clone.style.top =
        (cartRect.top + 10) + "px";

        clone.style.width = "25px";
        clone.style.height = "25px";

        clone.style.opacity = "0";

    }, 10);

    setTimeout(() => {
        clone.remove();
    }, 850);
}

const imageInput =
document.getElementById("imageInput");

const previewImage =
document.getElementById("previewImage");

if(imageInput){

imageInput.addEventListener("change", function(){

const file = this.files[0];

if(file){

const reader = new FileReader();

reader.onload = function(e){

previewImage.src = e.target.result;
previewImage.style.display = "block";

};

reader.readAsDataURL(file);

}

});

}

window.onload = function(){

    renderAccounts();

    const waBtn = document.getElementById("waButton");

    if(waBtn){

        let isDragging = false;

        waBtn.addEventListener("touchstart", () => {
            isDragging = true;
        });

        waBtn.addEventListener("touchmove", (e) => {

            if(!isDragging) return;

            e.preventDefault();

            const touch = e.touches[0];

            waBtn.style.left =
            (touch.clientX - waBtn.offsetWidth/2) + "px";

            waBtn.style.top =
            (touch.clientY - waBtn.offsetHeight/2) + "px";

            waBtn.style.right = "auto";
            waBtn.style.bottom = "auto";

        });

        waBtn.addEventListener("touchend", () => {
            isDragging = false;
        });

    }

};
function kirimIklan(){

    const game =
    document.querySelector("#sellModal select").value;

    const rank =
    document.querySelector('input[placeholder="Rank / Level"]').value;

    const harga =
    document.querySelector('input[placeholder="Harga (Rp)"]').value;

    const deskripsi =
    document.querySelector("textarea").value;

    const pesan = `🎮 JUAL AKUN GAME

🎯 Game : ${game}
🏆 Rank/Level : ${rank}
💰 Harga : Rp ${harga}

📝 Deskripsi :
${deskripsi}

Halo NOVAL STORE, saya ingin menjual akun ini.`;

    window.open(
    "https://wa.me/6285383826046?text=" +
    encodeURIComponent(pesan),
    "_blank"
    );
}