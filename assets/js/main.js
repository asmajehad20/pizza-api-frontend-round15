const xhr = new XMLHttpRequest();
// console.log(xhr);
// readystate 
// 0, 1(asked/requested), 2(ready), 3(loading), 4(done/sent)
xhr.open("GET", "https://forkify-api.herokuapp.com/api/search?q=pizza");
xhr.send();
xhr.onreadystatechange = function(){
    if(xhr.readyState == 4){
        const response = JSON.parse(xhr.responseText);
        const count = response.count;
        const data = response.recipes;
        
        const result = data.map((recipe)=>{
            return `
                <div class="col-md-4">
                   <div class="recipe card">
                      <img src="${recipe.image_url}" />
                      <div class=card-text>
                        <h2>${recipe.title}</h2>
                        <p>publisher : ${recipe.publisher}</p>
                      </div>
                   </div>
                </div>
            `
        }).join(" ");
        document.querySelector(".posts .row").innerHTML = result;
    }
}

