const container = document.getElementById("products-container");

const request = new XMLHttpRequest();
request.open("GET", "data.json", true);

request.onload = function () {
  if (request.status === 200) {
    const data = JSON.parse(request.responseText);

    data.forEach(function (product) {
      container.innerHTML += `
        <div class="product-card">
          <img src="${product.image}" alt="${product.name}">
          <h3>${product.name}</h3>
          <p>${product.price}</p>
          <p>${product.description}</p>
          <button>Buy Now</button>
        </div>
      `;
    });
  } else {
    container.innerHTML = "<p>Could not load data.json</p>";
  }
};

request.onerror = function () {
  container.innerHTML = "<p>Error loading data.json</p>";
};

request.send();
document.addEventListener("click", function(e){
    if(e.target.tagName==="BUTTON"){
        alert("product added");
    }
    
});            
const datePlace = document.getElementById("current-date");

if (datePlace) {
  const date = new Date();
  datePlace.innerHTML = date;
}