const links = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll(".section");
const toggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

links.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();

    const target = link.dataset.target;

    links.forEach(l => l.classList.remove("active"));
    link.classList.add("active");

    sections.forEach(sec => sec.classList.remove("active"));

    document
      .querySelector(`.section[data-section="${target}"]`)
      .classList.add("active");

    navLinks.classList.remove("show");
  });
});

toggle.onclick = () => {
  navLinks.classList.toggle("show");
};


// offer from 
const cards = document.querySelectorAll(".offer-card");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add("show");
          observer.unobserve(entry.target); // ❌ dobara hide nahi hoga
        }
      });
    },
    {
      threshold: 0.3
    }
  );

  cards.forEach(card => observer.observe(card));
  
  // services section animation 
  
  
  (function () {
    const workCards = document.querySelectorAll(".work-card");

    if (!workCards.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !entry.target.classList.contains("show")) {
            entry.target.classList.add("show");
          }
        });
      },
      {
        threshold: 0.25
      }
    );

    workCards.forEach(card => observer.observe(card));
  })();

  

const galleryGrid = document.getElementById("galleryGrid");
const searchInput = document.getElementById("searchInput");
const tabs = document.querySelectorAll(".gallery-tabs button");

const galleryData = [
  {title:"id card", category:"Ecommerce", image:"https://i.pinimg.com/736x/8f/23/06/8f23062dff8021a7115b8a9bf780df49.jpg"},
  
  {title:"Sunset Walk", category:"Photography", image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"},
  {title:"Vintage Camera", category:"Photography", image:"https://i.pinimg.com/736x/fa/c2/cb/fac2cb808cf32a6000ec174535bb1f7c.jpg"},
  {title:"Telephone", category:"Project Management", image:"https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"},
  {title:"Mini Train", category:"Project Management", image:"https://images.unsplash.com/photo-1549880338-65ddcdfd017b"},
  {title:"Sea Bridge", category:"Photography", image:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e"},
  {title:"Sunset Walk", category:"Photography", image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"},
  {title:"Golden Sunset", category:"Photography", image:"https://images.unsplash.com/photo-1501785888041-af3ef285b470"},
  {title:"Beetle", category:"Project Management", image:"https://images.unsplash.com/photo-1500534314209-a25ddb2bd429"},
  {title:"Headphones", category:"Ecommerce", image:"https://i.pinimg.com/1200x/19/c8/12/19c812bea3f5a28b2cbc2ce7d0f9cb78.jpg"},
  {title:"Mockup Phone", category:"Ecommerce", image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"},
  {title:"Headphones", category:"Ecommerce", image:"https://i.pinimg.com/1200x/19/c8/12/19c812bea3f5a28b2cbc2ce7d0f9cb78.jpg"},
  {title:"Mockup Phone", category:"Ecommerce", image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"},
  {title:"Telephone", category:"Project Management", image:"https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"},


];

let currentCategory = "All";

/* RENDER */
function renderGallery(data){
  galleryGrid.innerHTML = "";
  data.forEach(item => {
    galleryGrid.innerHTML += `
      <div class="cards">
        <img src="${item.image}">
        <div class="cards-body">
          <h3>${item.title}</h3>
          <span>${item.category}</span>
        </div>
      </div>
    `;
  });
}

/* FILTER */
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    currentCategory = tab.dataset.category;
    filterData();
  });
});

/* SEARCH */
searchInput.addEventListener("input", filterData);

function filterData(){
  const value = searchInput.value.toLowerCase();
  let filtered = galleryData.filter(item =>
    item.title.toLowerCase().includes(value)
  );

  if(currentCategory !== "All"){
    filtered = filtered.filter(item => item.category === currentCategory);
  }

  renderGallery(filtered);
}

/* INIT */
renderGallery(galleryData);





