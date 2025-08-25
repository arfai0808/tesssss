(function(){
  async function get(url){ try{ const r = await fetch(url,{cache:'no-cache'}); if(!r.ok) throw new Error(r.statusText); return await r.json(); }catch(e){ console.warn('content-loader fail', url, e); return null; } }
  function setBanner(b){ if(!b) return; const img=document.querySelector('[data-banner-img]'); if(img && b.image) img.src=b.image; const t=document.querySelector('#hero-title'); if(t && b.title) t.textContent=b.title; const s=document.querySelector('#hero-subtitle'); if(s && b.subtitle) s.textContent=b.subtitle; }
  function renderProducts(list){ const root=document.querySelector('#product-list'); if(!root||!Array.isArray(list)) return; root.innerHTML=''; for(const p of list.filter(x=>x.active!==false)){ const el=document.createElement('div'); el.innerHTML=`<div class="p-4 rounded-2xl border border-white/10 bg-neutral-900">
      ${p.image?`<img src="${p.image}" alt="${p.name}" style="height:48px;margin-bottom:8px">`:''}
      <div style="font-weight:600">${p.name}</div>
      <div class="muted">${p.variant||''}</div>
      <div style="margin:8px 0">Rp ${Number(p.price).toLocaleString('id-ID')}</div>
      <button class="buy-button" data-name="${p.name}" data-variant="${p.variant||''}" data-price="${p.price}">Pilih</button>
    </div>`; root.appendChild(el);} }
  async function init(){ const b=await get('/content/banner.json'); setBanner(b); const a=await get('/content/products/01-netflix.json'); const s=await get('/content/products/02-spotify.json'); const c=await get('/content/products/03-canva.json'); renderProducts([a,s,c].filter(Boolean)); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init();
})();