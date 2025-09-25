
document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
  document.getElementById('mobileMenu')?.classList.toggle('hidden');
});
document.getElementById('year') && (document.getElementById('year').textContent = new Date().getFullYear());

// Sample product catalog
const PRODUCTS = [
  {id:1, name:"Strawberry Milk Bracelet", price:18, category:"bracelets", color:"pink", tags:["strawberry","milk","beads"]},
  {id:2, name:"Galaxy Star Keychain", price:12, category:"keychains", color:"purple", tags:["star","glitter"]},
  {id:3, name:"Bubblegum Heart Charm", price:8, category:"charms", color:"pink", tags:["heart","bubblegum"]},
  {id:4, name:"Cotton Candy Bracelet", price:18, category:"bracelets", color:"blue", tags:["cotton","candy"]},
  {id:5, name:"Rainbow Bear Keychain", price:14, category:"keychains", color:"rainbow", tags:["bear","rainbow"]},
  {id:6, name:"Sweet Bow Charm", price:7, category:"charms", color:"purple", tags:["bow"]},
];

function renderProducts(list){
  const grid=document.getElementById('productGrid');
  if(!grid) return;
  grid.innerHTML = list.map(p => `
    <div class="card p-3">
      <div class="rounded-xl h-40 bg-white border-2 border-dashed border-plum/20 flex items-center justify-center">
        <span class="text-plum/50 text-sm">Add photo for ${p.name}</span>
      </div>
      <div class="pt-3">
        <h3 class="card-title text-lg">${p.name}</h3>
        <p class="text-plum/80">$${p.price.toFixed(2)}</p>
        <div class="mt-2 flex gap-2 text-xs text-plum/60">
          <span class="px-2 py-1 rounded-full bg-white border">${p.category}</span>
          <span class="px-2 py-1 rounded-full bg-white border">${p.color}</span>
        </div>
        <div class="mt-3 flex gap-2">
          <a href="/contact.html?product=${encodeURIComponent(p.name)}" class="btn btn-pill">Order</a>
          <a href="/contact.html" class="btn btn-ghost">Custom?</a>
        </div>
      </div>
    </div>
  `).join('');
}

function applyFilters(){
  const cat=document.getElementById('filterCategory')?.value||"";
  const col=document.getElementById('filterColor')?.value||"";
  const q=(document.getElementById('searchInput')?.value||"").toLowerCase();
  const filtered = PRODUCTS.filter(p =>
    (!cat || p.category===cat) &&
    (!col || p.color===col) &&
    (p.name.toLowerCase().includes(q) || p.tags.some(t=>t.includes(q)))
  );
  renderProducts(filtered);
}

['filterCategory','filterColor','searchInput'].forEach(id => {
  document.getElementById(id)?.addEventListener('input', applyFilters);
});

document.addEventListener('DOMContentLoaded', () => {
  if(document.getElementById('productGrid')){
    renderProducts(PRODUCTS);
  }
  // Pre-fill contact textarea with product name from query
  const params=new URLSearchParams(location.search);
  const product=params.get('product');
  if(product){
    const textarea=document.querySelector('textarea[name="message"]');
    if(textarea) textarea.value = `Hi! I'd like to order: ${product}\nQuantity: \nColor: \nNotes: `;
  }
});
