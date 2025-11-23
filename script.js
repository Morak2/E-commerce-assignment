document.addEventListener('DOMContentLoaded', ()=>{
 const display = document.querySelector('.display');
    const errorMessage = document.getElementById('error');
 const spinner = document.getElementById('spinner');
 const displayCard = document.getElementById('displayCard');

async function getAllProducts(){
   try {
 const response = await fetch('https://fakestoreapi.com/products');
 console.log(response);

 const productData = await response.json();
            console.log(productData);

                      spinner.style.display = 'none';
                       
 productData.forEach((product)=>{
                const {image, description, category, price, title} = product;
                
 displayCard.innerHTML +=
 `
  <div class="product-card">
    <img src="${image}" class="product-img" alt="${title}">
    <h5 class="product-title">${title}</h5>
    <p class="product-desc">${description.slice(0, 100)}...</p>
    <p class="product-price">$${price}</p>
   <button class="btn btn-outline-primary w-100 mt-2 read-more-btn">Read More</button>
  </div>
`
  })

   } catch (error) {
console.log(error);
            spinner.style.display = 'block'
            errorMessage.textContent = `Error Fecthing Products...`
   }


}

    getAllProducts();

})































