/* A főlapra feltöltött GeoJSON nem választható automatikus alaprétegként. */
(()=>{
 function init(){
  const side=document.querySelector('.admin-layout .sidebar'),main=document.querySelector('.admin-main');
  if(!side||!main||document.getElementById('kaAdminGeoBtn'))return;
  const btn=document.createElement('button');btn.id='kaAdminGeoBtn';btn.textContent='🗺️ Kárpátalja főlap · GeoJSON tár';
  btn.onclick=()=>{if(typeof showSection==='function')showSection('ka-home-geo',btn);};side.appendChild(btn);
  const sec=document.createElement('section');sec.id='section-ka-home-geo';sec.className='section';
  sec.innerHTML=`<div class="page-header"><div><h2>Kárpátalja főlap – GeoJSON-tár</h2><p>A főlap külön GeoJSON-alaprétegének automatikus kiválasztása megszűnt. A felhasználói térképen csak a bal oldali földrajzi témakörökben engedélyezett és bekapcsolt rétegek jelennek meg.</p></div></div><div class="card"><h3>Rétegkezelés</h3><p>A GeoJSON-fájlokat a <strong>Földrajzi témakörök – GeoJSON-kezelés</strong> részen töltsd fel. Ott témakörönként engedélyezheted, letilthatod vagy törölheted őket. A rétegek sorrendjét a felhasználói térkép bal oldali témakörpaneljén lehet módosítani.</p><p style="color:#287044;font-weight:600">Nincs automatikusan kijelölt GeoJSON-alapréteg.</p></div>`;
  main.appendChild(sec);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
