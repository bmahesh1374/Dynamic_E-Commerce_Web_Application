function createCard(products) {
  let productSection = document.querySelector(".products");

  products.forEach(function (product) {
    let div = document.createElement("div");
    div.classList.add("card");
    div.style.boxShadow = "0 0 10px green";

    let img = document.createElement("img");
    img.src = product.image;
    img.width = "300";
    img.height = "200";

    let h2 = document.createElement("h2");
    h2.innerText = product.name.slice(0, 21);

    let p1 = document.createElement("p");
    let p2 = document.createElement("p");
    p1.innerText = `$ ${product.price}`;
    p2.innerText = product.description.slice(0, 101);

    let button = document.createElement("button");
    let cartsData = JSON.parse(localStorage.getItem("carts"));
    let cartProduct = cartsData.find(function(productcart){
      return productcart.name === product.name;
    });
    if(cartProduct){
      button.innerText = "Remove From Cart";
      button.classList.add("redButton");
    } else {
      button.innerText = "Add To Cart";
      button.classList.add("greenButton");
    }

    button.onclick = function () {
      if (button.innerText === "Add To Cart") {
        button.innerText = "Remove From Cart";
        button.classList.remove("greenButton");
        button.classList.add("redButton");
        h2.style.color = "red";
        div.style.boxShadow = "0 0 10px red";
        addToCart(product);
      } else {
        button.innerText = "Add To Cart";
        button.classList.remove("redButton");
        button.classList.add("greenButton");
        h2.style.color = "green";
        div.style.boxShadow = "0 0 10px green";
        removeFromCart(product.name);
      }
    };

    //add img,h2,p1,p2,button inside the div
    div.appendChild(img);
    div.appendChild(h2);
    div.appendChild(p1);
    div.appendChild(p2);
    div.appendChild(button);

    productSection.appendChild(div);
  });
}

function filterProducts(categoryName) {
  var productsSection = document.querySelector(".products");
  productsSection.innerText = "";
  var productsData = localStorage.getItem("products");
  productsData = JSON.parse(productsData);
  if (categoryName === "all") {
    createCard(productsData);
  } else {
    var filterData = productsData.filter(function (product) {
      return product.category === categoryName;
    });
    createCard(filterData);
  }
}

function addToCart(product){
  var cartData = localStorage.getItem("carts");
  cartData = JSON.parse(cartData);
  cartData.push(product);
  cartData = JSON.stringify(cartData);
  localStorage.setItem("carts", cartData);
}

function removeFromCart(productName) {
  var cartData = localStorage.getItem("carts");
  cartData = JSON.parse(cartData);
  var filteredData = cartData.filter(function (cartProduct){
    return cartProduct.name !== productName;
  });
  filteredData = JSON.stringify(filteredData);
  localStorage.setItem("carts", filteredData)
}  