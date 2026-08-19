
const cats = [
  {name:"Mochi",breed:"British Shorthair",age:"1 year",gender:"Female",location:"Delhi",img:"https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=900&q=85"},
  {name:"Leo",breed:"Orange Tabby",age:"2 years",gender:"Male",location:"Noida",img:"https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=900&q=85"},
  {name:"Miso",breed:"Persian",age:"8 months",gender:"Female",location:"Gurugram",img:"https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=900&q=85"},
  {name:"Simba",breed:"Maine Coon",age:"3 years",gender:"Male",location:"Delhi",img:"https://images.unsplash.com/photo-1548802673-3809cd6d2b1b?auto=format&fit=crop&w=900&q=85"},
  {name:"Nala",breed:"Siamese",age:"1 year",gender:"Female",location:"Ghaziabad",img:"https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=900&q=85"},
  {name:"Luna",breed:"Ragdoll",age:"2 years",gender:"Female",location:"Faridabad",img:"https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=900&q=85"},
  {name:"Oreo",breed:"Domestic Shorthair",age:"6 months",gender:"Male",location:"Delhi",img:"https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=900&q=85"},
  {name:"Cleo",breed:"Calico",age:"10 months",gender:"Female",location:"Noida",img:"https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=900&q=85"}
];

function card(cat){
  return `<article class="pet-card">
    <div class="pet-img">
      <img src="${cat.img}" alt="${cat.name}">
      <span class="badge">${cat.age}</span>
      <button class="heart" aria-label="favorite">♡</button>
    </div>
    <div class="pet-body">
      <div class="pet-title"><h3>${cat.name}</h3><span>${cat.gender}</span></div>
      <div class="pet-meta">${cat.breed} · ${cat.location}</div>
      <div class="chips"><span class="chip">Vaccinated</span><span class="chip">Friendly</span></div>
    </div>
  </article>`;
}

function renderCats(list=cats){
  const grid=document.querySelector("#catGrid");
  if(!grid)return;
  grid.innerHTML=list.map(card).join("");
  grid.querySelectorAll(".heart").forEach(btn=>{
    btn.addEventListener("click",e=>{
      e.preventDefault();btn.classList.toggle("active");btn.textContent=btn.classList.contains("active")?"♥":"♡";
    });
  });
}

function filterCats(){
  const q=(document.querySelector("#searchCat")?.value||"").toLowerCase();
  const breed=document.querySelector("#breedFilter")?.value||"";
  const gender=document.querySelector("#genderFilter")?.value||"";
  const location=document.querySelector("#locationFilter")?.value||"";
  const result=cats.filter(c=>
    (!q || `${c.name} ${c.breed} ${c.location}`.toLowerCase().includes(q)) &&
    (!breed || c.breed===breed) &&
    (!gender || c.gender===gender) &&
    (!location || c.location===location)
  );
  renderCats(result);
}

document.addEventListener("DOMContentLoaded",()=>{
  renderCats();
  document.querySelectorAll(".filter-control").forEach(x=>x.addEventListener("input",filterCats));
  document.querySelectorAll(".menu").forEach(btn=>{
    btn.addEventListener("click",()=>document.querySelector(".nav-links")?.classList.toggle("mobile-open"));
  });
  document.querySelectorAll("form").forEach(form=>{
    form.addEventListener("submit",e=>{
      e.preventDefault();
      const toast=document.querySelector(".toast");
      if(toast){toast.textContent="Thanks! Your form was submitted.";toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2600)}
    });
  });
});
