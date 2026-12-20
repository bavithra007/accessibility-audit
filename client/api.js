// api.js - REST API Client
const API_BASE = "https://fakestoreapi.com";

export async function fetchProducts(){
  try{
    const res = await fetch(`${API_BASE}/products`);
    if(!res.ok) throw new Error("API failed: "+res.status);
    const data = await res.json();
    localStorage.setItem("products_cache", JSON.stringify(data));
    localStorage.setItem("products_cache_time", Date.now());
    return data;
  }catch(err){
    const cached = localStorage.getItem("products_cache");
    if(cached) return JSON.parse(cached);
    throw err;
  }
}

export async function fetchCategories(){
  const res = await fetch(`${API_BASE}/products/categories`);
  if(!res.ok) throw new Error("Categories failed");
  return await res.json();
}
