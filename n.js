/* Envíos: si aparece el envío GRATIS a CABA, ocultar el envío a CABA de $5.000 */ (function(){ function txt(i){var e=i;for(var k=0;k<7&&e&&!(e.innerText&&e.innerText.length>15);k++)e=e.parentElement;return e?e.innerText:''} function row(i){return i.closest('li')||i.closest('.uk-grid')} function fix(){ var ins=[].slice.call(document.querySelectorAll('input[name=shipment_option_radio]')); if(!ins.length) return; var free=ins.filter(function(i){return /GRATIS a CABA/i.test(txt(i))})[0]; ins.forEach(function(i){ var t=txt(i), r=row(i); if(/Env[ií]o a CABA \$\s?5\.000/i.test(t) && !/GRATIS/i.test(t) && r){ r.style.display = free ? 'none' : ''; if(free && i.checked) free.click(); } }); } new MutationObserver(fix).observe(document.documentElement,{childList:true,subtree:true}); fix(); })(); 
/* Barra de regalo sorpresa en el carrito (desde $80.000) */
(function(){
  var META=80000;
  var st=document.createElement('style');st.textContent='.acho-regalo{list-style:none;padding:4px 0 4px;display:block!important}.acho-regalo--ok .acho-envio__fill{background:#2e9e5b}';document.head.appendChild(st);
  function fmt(n){return '$'+Math.round(n).toLocaleString('es-AR')}
  function subtotal(){
    var d=[].slice.call(document.querySelectorAll('.cart-sidenav__item--detail')).filter(function(e){return /^\s*Subtotal/i.test(e.innerText)})[0];
    if(!d) return null;
    var m=d.innerText.replace(/Subtotal/i,'').match(/\$\s?([\d.]+)(,\d+)?/);
    return m?parseFloat(m[1].replace(/\./g,'')):null;
  }
  function render(){
    var env=document.querySelector('.cart-sidenav__item.acho-envio:not(.acho-regalo)');
    var li=document.querySelector('.cart-sidenav__item.acho-regalo');
    var s=subtotal();
    if(!env||s===null){ if(li) li.remove(); return; }
    var ok=s>=META, pct=Math.min(100,s/META*100).toFixed(2)+'%';
    var html=ok
      ? '<p class="acho-envio__txt">🎉 ¡Te llevás un <span class="acho-envio__n">snack de regalo sorpresa</span>!</p>'
      : '<p class="acho-envio__txt">🎀 Te faltan <span class="acho-envio__n">'+fmt(META-s)+'</span> para llevarte un <span class="acho-envio__n">snack de regalo sorpresa</span></p>';
    html+='<div class="acho-envio__bar"><div class="acho-envio__fill" style="width:'+pct+'"></div></div>';
    if(!li){ li=document.createElement('li'); }
    li.className='cart-sidenav__item acho-regalo'+(ok?' acho-regalo--ok':'');
    if(li.getAttribute('data-k')!==html){ li.innerHTML=html; li.setAttribute('data-k',html); }
    if(env.nextElementSibling!==li) env.insertAdjacentElement('afterend',li);
  }
  var t; new MutationObserver(function(){clearTimeout(t);t=setTimeout(render,60)}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
  render();
})();
