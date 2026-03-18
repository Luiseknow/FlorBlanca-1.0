var PHOTO_MAP = {
  "box-negra-redonda-50-rosa-blanca":            "img/box-negra-redonda-50-rosa-blanca.jpg",
  "box-negra-redonda-100-rosa":                  "img/box-negra-redonda-100-rosa-roja.jpg",
  "box-negra-redonda-100-rosa-roja":             "img/box-negra-redonda-100-rosa-roja.jpg",
  "box-blanca-redonda-50-rosa-blanca":           "img/box-blanca-redonda-50-rosa-blanca.jpg",
  "box-blanca-redonda-60-orquidea-rosa":         "img/box-blanca-redonda-60-rosa-orquidea.jpg",
  "box-blanca-redonda-60-rosa-orquidea":         "img/box-blanca-redonda-60-rosa-orquidea.jpg",
  "box-blanca-redonda-350-rosa":                 "img/box-blanca-redonda-350-rosa-mix.jpg",
  "box-blanca-redonda-350-mini-rosa-rosa":       "img/box-blanca-redonda-350-rosa-mix.jpg",
  "box-blanca-redonda-350-rosa-rosa-ingles":     "img/box-blanca-redonda-350-rosa-mix.jpg",
  "box-blanca-cuadrada-24-clavel-orquidea-rosa": "img/box-blanca-cuadrada-24-rosa-clavel-orquidea.jpg",
  "box-blanca-cuadrada-24-clavel-rosa":          "img/box-blanca-cuadrada-24-rosa-clavel-orquidea.jpg",
  "box-blanca-cuadrada-24-orquidea-rosa":        "img/box-blanca-cuadrada-24-rosa-clavel-orquidea.jpg",
  "box-blanca-corazon-60-rosa":                  "img/box-blanca-corazon-60-rosa-mix.jpg",
  "box-blanca-corazon-60-mini-rosa-rosa":        "img/box-blanca-corazon-60-rosa-mix.jpg",
  "box-blanca-corazon-60-rosa-rosa-ingles":      "img/box-blanca-corazon-60-rosa-mix.jpg",
  "ramo-crema-24-clavel-rosa":                   "img/ramo-crema-24-rosa-clavel.jpg",
  "ramo-crema-24-rosa-clavel":                   "img/ramo-crema-24-rosa-clavel.jpg",
  "ramo-crema-50-rosa-ohara":                    "img/ramo-crema-50-rosa-ohara.jpg",
  "ramo-crema-50-rosa-blanca":                   "img/ramo-crema-50-rosa-ohara.jpg"
};

var QTYS_BOX  = [12, 24, 50, 60, 100, 150, 200, 350];
var QTYS_RAMO = [12, 24, 50, 100, 150, 200, 300, 400, 500];

var GAMAS = {
  "blanco":   { label:"Blanco Puro",  c1:"#f5f2ee", c2:"#dedad4", c3:"#ffffff" },
  "romantico":{ label:"Romántico",    c1:"#a02030", c2:"#e03040", c3:"#f8b8b8" },
  "blush":    { label:"Blush Pastel", c1:"#f8e1e7", c2:"#f3d1d9", c3:"#ffffff" },
  "sunset":   { label:"Sunset Oro",   c1:"#ff8c42", c2:"#ffbc42", c3:"#fff2d1" },
  "tiffany":  { label:"Tiffany",      c1:"#81d8d0", c2:"#ffffff", c3:"#f0f8f7" },
  "vibrante": { label:"Vibrante",     c1:"#9060c0", c2:"#ff4d6d", c3:"#ffbc42" }
};

var PRECIO_BOX  = { 12:"$1,690", 24:"$2,890", 50:"$4,990", 60:"$5,590", 100:"$9,990", 150:"$12,990", 200:"$15,990", 350:"desde $19,590" };
var PRECIO_RAMO = { 12:"$990", 24:"$1,490", 50:"$2,990", 100:"$3,990", 150:"$5,590", 200:"$7,990", 300:"$11,990", 400:"$15,990", 500:"$18,990" };

var S = {
  tipo:"box", forma:"redonda", colorCaja:"negra",
  envoltura:"crema", cantidad:50,
  flores:{"blanco":1}, extras:{}
};

var envelopeOpen = false;

function fnOpenEnvelope() {
  if (envelopeOpen) return;
  envelopeOpen = true;
  var flap   = document.getElementById("env-flap");
  var letter = document.getElementById("env-letter");
  var seal   = document.getElementById("env-seal");
  if (flap)   flap.classList.add("open");
  if (seal)   seal.classList.add("hidden");
  setTimeout(function() {
    if (letter) letter.classList.add("open");
  }, 300);
}

function fnCheckClose() {
  var ta = document.getElementById("carta-text");
  if (ta && ta.value.trim() !== "") return;
  fnCloseEnvelope();
}

function fnCloseEnvelope() {
  envelopeOpen = false;
  var flap   = document.getElementById("env-flap");
  var letter = document.getElementById("env-letter");
  var seal   = document.getElementById("env-seal");
  if (letter) letter.classList.remove("open");
  setTimeout(function() {
    if (flap) flap.classList.remove("open");
    if (seal) seal.classList.remove("hidden");
  }, 280);
}

function fnUpdateCarta(ta) {
  var text     = ta.value;
  var counter  = document.getElementById("carta-count");
  var preview  = document.getElementById("carta-preview");
  var previewT = document.getElementById("carta-preview-text");
  if (counter) counter.textContent = text.length;
  if (preview && previewT) {
    if (text.trim() !== "") {
      preview.style.display = "block";
      previewT.textContent = text;
    } else {
      preview.style.display = "none";
    }
  }
}

function fnIsBoxBlancaRedonda() {
  return S.tipo === "box" && S.forma === "redonda" && S.colorCaja === "blanca";
}

function fnSetS1(btn, t) {
  var btns = document.querySelectorAll("#s1 .obtn");
  for (var i = 0; i < btns.length; i++) btns[i].classList.remove("sel");
  btn.classList.add("sel");
  S.tipo = t;
  if (t === "box") {
    document.getElementById("paso2-box").classList.remove("hidden");
    document.getElementById("paso2b-box").classList.remove("hidden");
    document.getElementById("paso2-ramo").classList.add("hidden");
  } else {
    document.getElementById("paso2-box").classList.add("hidden");
    document.getElementById("paso2b-box").classList.add("hidden");
    document.getElementById("paso2-ramo").classList.remove("hidden");
  }
  fnBuildQty(); fnBuildFlores(); fnRender();
}

function fnSetForma(btn, f) {
  var btns = document.querySelectorAll("#s2box .obtn");
  for (var i = 0; i < btns.length; i++) btns[i].classList.remove("sel");
  btn.classList.add("sel");
  S.forma = f;
  fnBuildQty(); fnBuildFlores(); fnRender();
}

function fnSetColorCaja(btn, c) {
  var btns = document.querySelectorAll("#s2color .obtn");
  for (var i = 0; i < btns.length; i++) btns[i].classList.remove("sel");
  btn.classList.add("sel");
  S.colorCaja = c;
  fnBuildQty(); fnBuildFlores(); fnRender();
}

function fnSetEnvoltura(btn, e) {
  var btns = document.querySelectorAll("#s2ramo .obtn");
  for (var i = 0; i < btns.length; i++) btns[i].classList.remove("sel");
  btn.classList.add("sel");
  S.envoltura = e;
  fnRender();
}

function fnBuildQty() {
  var cont = document.getElementById("s3qty");
  var qtys = fnIsBoxBlancaRedonda() ? [60, 350] : (S.tipo === "box" ? QTYS_BOX : QTYS_RAMO);
  cont.innerHTML = "";
  var found = false;
  for (var i = 0; i < qtys.length; i++) { if (qtys[i] === S.cantidad) { found = true; break; } }
  if (!found) S.cantidad = qtys[0];
  for (var j = 0; j < qtys.length; j++) {
    (function(q) {
      var b = document.createElement("button");
      b.className = "qbtn" + (q === S.cantidad ? " sel" : "");
      b.textContent = q + " flores";
      b.onclick = function() {
        var all = document.querySelectorAll(".qbtn");
        for (var k = 0; k < all.length; k++) all[k].classList.remove("sel");
        b.classList.add("sel"); S.cantidad = q; fnRender();
      };
      cont.appendChild(b);
    })(qtys[j]);
  }
}

function fnBuildFlores() {
  var cont = document.getElementById("s4flores");
  cont.innerHTML = "";
  var keys = Object.keys(GAMAS);
  for (var i = 0; i < keys.length; i++) {
    (function(key) {
      var g = GAMAS[key];
      var btn = document.createElement("button");
      btn.className = "fbtn" + (S.flores[key] ? " sel" : "");
      btn.innerHTML = "<div style=\"width:16px;height:16px;border-radius:50%;background:"+g.c1+";border:0.5px solid #d8cdbf;margin-bottom:4px;\"></div><span>" + g.label + "</span>";
      btn.onclick = function() {
        S.flores = {}; 
        S.flores[key] = 1; 
        
        var all = cont.querySelectorAll(".fbtn");
        for (var k = 0; k < all.length; k++) all[k].classList.remove("sel");
        btn.classList.add("sel");
        
        fnRender();
      };
      cont.appendChild(btn);
    })(keys[i]);
  }
}

function fnGetPhotoKey() {
  var florKeys = Object.keys(S.flores).sort().join("-");
  if (S.tipo === "box") return "box-" + S.colorCaja + "-" + S.forma + "-" + S.cantidad + "-" + florKeys;
  return "ramo-" + S.envoltura + "-" + S.cantidad + "-" + florKeys;
}

function fnFindPhoto(key) {
  if (PHOTO_MAP[key]) return PHOTO_MAP[key];
  var parts = key.split("-");
  for (var len = parts.length - 1; len >= 3; len--) {
    var prefix = parts.slice(0, len).join("-");
    var mapKeys = Object.keys(PHOTO_MAP);
    for (var i = 0; i < mapKeys.length; i++) {
      if (mapKeys[i].indexOf(prefix) === 0) return PHOTO_MAP[mapKeys[i]];
    }
  }
  return null;
}

function fnRender() {
  var key = fnGetPhotoKey();
  var photoSrc = fnFindPhoto(key);
  var realImg    = document.getElementById("real-photo");
  var svgEl      = document.getElementById("psvg");
  var matchBadge = document.getElementById("match-badge");
  var liveBadge  = document.getElementById("live-badge");
  if (!realImg || !svgEl || !matchBadge || !liveBadge) { fnUpdateInfo(); return; }
  if (photoSrc) {
    realImg.src = photoSrc;
    realImg.classList.add("visible");
    svgEl.classList.add("hidden");
    matchBadge.classList.add("visible");
    liveBadge.style.display = "none";
  } else {
    realImg.classList.remove("visible");
    realImg.src = "";
    svgEl.classList.remove("hidden");
    matchBadge.classList.remove("visible");
    liveBadge.style.display = "block";
    fnRenderSVG();
  }
  fnUpdateInfo();
}

function fnRenderSVG() {
  var svg = document.getElementById("psvg");
  var cx = 160, base = 308;
  var florKeys = Object.keys(S.flores);
  var gamaActual = GAMAS[florKeys[0]] || GAMAS["blanco"];
  var h = "";
  h += "<rect x=\"0\" y=\"0\" width=\"320\" height=\"340\" fill=\"#ede6db\"/>";
  h += "<ellipse cx=\"" + cx + "\" cy=\"" + (base+10) + "\" rx=\"95\" ry=\"14\" fill=\"#c4b090\" opacity=\".25\"/>";
  if (S.tipo === "box") {
    var bc = S.colorCaja==="negra"?"#1a1108":S.colorCaja==="rosa"?"#f4c8d4":"#f5f2ec";
    var bs = S.colorCaja==="negra"?"#3a2818":S.colorCaja==="rosa"?"#d4a0b0":"#d4c8b4";
    var tc = S.colorCaja==="negra"?"#c4a068":"#9a7a50";
    if (S.forma==="redonda") {
      h += "<ellipse cx=\""+cx+"\" cy=\""+(base-62)+"\" rx=\"88\" ry=\"13\" fill=\""+bc+"\" stroke=\""+bs+"\" stroke-width=\".8\"/>";
      h += "<rect x=\""+(cx-88)+"\" y=\""+(base-62)+"\" width=\"176\" height=\"62\" fill=\""+bc+"\" stroke=\""+bs+"\" stroke-width=\".8\"/>";
      h += "<ellipse cx=\""+cx+"\" cy=\""+base+"\" rx=\"88\" ry=\"13\" fill=\""+(S.colorCaja==="negra"?"#252010":"#f0ece2")+"\" stroke=\""+bs+"\" stroke-width=\".8\"/>";
    } else if (S.forma==="cuadrada") {
      h += "<rect x=\""+(cx-86)+"\" y=\""+(base-72)+"\" width=\"172\" height=\"72\" rx=\"4\" fill=\""+bc+"\" stroke=\""+bs+"\" stroke-width=\".8\"/>";
    } else {
      var by=base-42;
      h += "<path d=\"M"+cx+","+(by+22)+" C"+cx+","+(by+22)+" "+(cx-76)+","+(by-28)+" "+(cx-76)+","+(by-54)+" C"+(cx-76)+","+(by-80)+" "+(cx-50)+","+(by-90)+" "+cx+","+(by-66)+" C"+(cx+50)+","+(by-90)+" "+(cx+76)+","+(by-80)+" "+(cx+76)+","+(by-54)+" C"+(cx+76)+","+(by-28)+" "+cx+","+(by+22)+" "+cx+","+(by+22)+"\" fill=\""+bc+"\" stroke=\""+bs+"\" stroke-width=\".8\"/>";
    }
    if (S.forma!=="corazon") {
      h += "<text x=\""+cx+"\" y=\""+(base-35)+"\" text-anchor=\"middle\" font-family=\"Cormorant Garamond,serif\" font-size=\"10\" fill=\""+tc+"\" letter-spacing=\"2\" font-style=\"italic\">Blanca</text>";
      h += "<text x=\""+cx+"\" y=\""+(base-24)+"\" text-anchor=\"middle\" font-family=\"Jost,sans-serif\" font-size=\"5.5\" fill=\""+(S.colorCaja==="negra"?"#9a7040":"#c4a878")+"\" letter-spacing=\"2.5\">FLOR</text>";
    }
  }
  if (S.tipo==="ramo") {
    var wc=S.envoltura==="kraft"?"#c8a870":"#f0ece4";
    var ws=S.envoltura==="kraft"?"#a88050":"#d4c8a8";
    h += "<polygon points=\""+(cx-70)+","+base+" "+(cx+70)+","+base+" "+(cx+84)+","+(base-68)+" "+(cx-84)+","+(base-68)+"\" fill=\""+wc+"\" opacity=\".85\"/>";
    h += "<polygon points=\""+(cx-70)+","+base+" "+(cx+70)+","+base+" "+(cx+84)+","+(base-68)+" "+(cx-84)+","+(base-68)+"\" fill=\"none\" stroke=\""+ws+"\" stroke-width=\".5\"/>";
    h += "<text x=\""+cx+"\" y=\""+(base-30)+"\" text-anchor=\"middle\" font-family=\"Cormorant Garamond,serif\" font-size=\"8.5\" fill=\""+(S.envoltura==="kraft"?"#6a4020":"#9a7a50")+"\" letter-spacing=\"3\" opacity=\".72\" font-style=\"italic\">Blanca</text>";
  }
  var stemBase = S.tipo==="ramo"?base-68:(S.forma==="corazon"?base-100:base-72);
  for (var si=0;si<10;si++) {
    var sa=-50+si*11.2+(Math.random()*4-2);
    var srad=(sa*Math.PI)/180;
    var slen=82+Math.random()*16;
    h += "<line x1=\""+cx+"\" y1=\""+stemBase+"\" x2=\""+(cx+Math.sin(srad)*slen*.4+(Math.random()*6-3))+"\" y2=\""+(stemBase-Math.cos(srad)*slen*.2)+"\" stroke=\"#5a7840\" stroke-width=\"1.2\" opacity=\".4\"/>";
  }
  h += "<ellipse cx=\""+(cx-42)+"\" cy=\""+(stemBase-14)+"\" rx=\"13\" ry=\"5\" fill=\"#7aaa60\" opacity=\".5\" transform=\"rotate(-28,"+(cx-42)+","+(stemBase-14)+")\"/>";
  h += "<ellipse cx=\""+(cx+42)+"\" cy=\""+(stemBase-12)+"\" rx=\"13\" ry=\"5\" fill=\"#5a8a45\" opacity=\".48\" transform=\"rotate(28,"+(cx+42)+","+(stemBase-12)+")\"/>";
  var positions = fnGenPos(Math.min(S.cantidad,22),cx,stemBase-72);
  positions.sort(function(a,b){return a.y-b.y;});
  for (var pi=0;pi<positions.length;pi++) {
    h += fnDrawFlower(positions[pi].x,positions[pi].y,positions[pi].ring,gamaActual);
  }
  svg.innerHTML = h;
}

function fnGenPos(n,cx,cy) {
  var pos=[]; pos.push({x:cx,y:cy,ring:0});
  var rings=[[42,5],[76,11],[106,15],[132,20]];
  for (var ri=0;ri<rings.length;ri++) {
    if (pos.length>=n) break;
    var r=rings[ri][0],cap=rings[ri][1];
    var rem=Math.min(cap,n-pos.length);
    var step=(2*Math.PI)/rem;
    for (var i=0;i<rem&&pos.length<n;i++) {
      var a=i*step+pos.length*0.3;
      pos.push({x:cx+Math.cos(a)*r+(Math.random()*8-4),y:cy+Math.sin(a)*r*.36+(Math.random()*6-3),ring:ri+1});
    }
  }
  return pos;
}

function fnDrawFlower(x,y,ring,fl) {
  var sc=1-ring*.09,op=1-ring*.1;
  var c1=fl.c1,c2=fl.c2,c3=fl.c3;
  var h="";
  h+="<circle cx=\""+x+"\" cy=\""+y+"\" r=\""+(15*sc)+"\" fill=\""+c3+"\" opacity=\""+(op*.38)+"\"/>";
  h+="<circle cx=\""+(x-2*sc)+"\" cy=\""+(y-2*sc)+"\" r=\""+(9*sc)+"\" fill=\""+c2+"\" opacity=\""+(op*.78)+"\"/>";
  h+="<circle cx=\""+(x+3*sc)+"\" cy=\""+(y-1*sc)+"\" r=\""+(8*sc)+"\" fill=\""+c1+"\" opacity=\""+(op*.72)+"\"/>";
  h+="<circle cx=\""+x+"\" cy=\""+(y+2*sc)+"\" r=\""+(7*sc)+"\" fill=\""+c2+"\" opacity=\""+(op*.68)+"\"/>";
  h+="<circle cx=\""+x+"\" cy=\""+y+"\" r=\""+(4*sc)+"\" fill=\""+c1+"\" opacity=\""+op+"\"/>";
  return h;
}

function fnUpdateInfo() {
  var florKeys=Object.keys(S.flores);
  var florLabel=florKeys.map(function(k){return GAMAS[k]?GAMAS[k].label:k;}).join(", ");
  var titulo="";
  if (S.tipo==="box") {
    var fmap={redonda:"cilindrica",cuadrada:"cuadrada",corazon:"corazon"};
    var cmap={negra:"negra",blanca:"blanca",rosa:"rosa"};
    titulo="Flower Box "+fmap[S.forma]+" "+cmap[S.colorCaja];
  } else {
    titulo="Ramo envoltura "+(S.envoltura==="kraft"?"kraft":"crema");
  }
  document.getElementById("pn").textContent=titulo;

  var carta=document.getElementById("carta-text");
  var cartaText=carta?carta.value.trim():"";

  document.getElementById("pd").textContent=S.cantidad+" flores (Gama: "+florLabel+")"+(cartaText?" + dedicatoria personalizada":"")+". Hecho a mano, entrega mismo dia en Cancun.";

  var chips=[S.tipo==="box"?"Box "+S.forma:"Ramo",S.cantidad+" flores"];
  for (var i=0;i<florKeys.length;i++){if(GAMAS[florKeys[i]])chips.push("Gama: " + GAMAS[florKeys[i]].label);}
  if (cartaText) chips.push("Carta personalizada");

  document.getElementById("pc").innerHTML=chips.map(function(c){return "<span class=\"pc\">"+c+"</span>";}).join("");
  var priceMap=S.tipo==="box"?PRECIO_BOX:PRECIO_RAMO;
  document.getElementById("pp").textContent=priceMap[S.cantidad]||"Consultar";
}

function fnSendWA() {
  var florLabel=Object.keys(S.flores).map(function(k){return GAMAS[k]?GAMAS[k].label:k;}).join(", ");
  var tipo=S.tipo==="box"?"Flower Box "+S.forma+" "+S.colorCaja:"Ramo "+S.envoltura;
  var carta=document.getElementById("carta-text");
  var cartaText=carta?carta.value.trim():"";
  var msg="Hola! Me interesa este arreglo de Flor Blanca:\n- Tipo: "+tipo+"\n- Flores: "+S.cantidad+" (Gama: "+florLabel+")"+(cartaText?"\n- Dedicatoria: "+cartaText:"")+"\nEsta disponible?";
  window.open("https://wa.me/529987666959?text="+encodeURIComponent(msg));
}

function fnShowCat(tab,id) {
  var tabs=document.querySelectorAll(".ctab");
  for (var i=0;i<tabs.length;i++) tabs[i].classList.remove("act");
  tab.classList.add("act");
  var cats=["boxes","ramos","corazones","petite"];
  for (var j=0;j<cats.length;j++) {
    var el=document.getElementById("cat-"+cats[j]);
    if (el) { if(cats[j]===id){el.classList.remove("hidden");}else{el.classList.add("hidden");} }
  }
}

var cartItems = [];
var cartOpen  = false;

function fnAddToCart() {
  var florKeys  = Object.keys(S.flores);
  var florLabel = florKeys.map(function(k){ return GAMAS[k] ? GAMAS[k].label : k; }).join(", ");
  var fmap = { redonda:"cilindrica", cuadrada:"cuadrada", corazon:"corazon" };
  var cmap = { negra:"negra", blanca:"blanca", rosa:"rosa" };
  var titulo = S.tipo === "box"
    ? "Flower Box " + fmap[S.forma] + " " + cmap[S.colorCaja]
    : "Ramo envoltura " + (S.envoltura === "kraft" ? "kraft" : "crema");

  var priceMap  = S.tipo === "box" ? PRECIO_BOX : PRECIO_RAMO;
  var priceText = priceMap[S.cantidad] || "Consultar";
  var priceNum  = parseInt((priceText.replace(/[^0-9]/g,""))) || 0;

  var carta = document.getElementById("carta-text");
  var cartaText = carta ? carta.value.trim() : "";

  var photoSrc = fnFindPhoto(fnGetPhotoKey());

  var item = {
    id:        Date.now(),
    titulo:    titulo,
    flores:    S.cantidad + " flores (Gama: " + florLabel + ")",
    precio:    priceText,
    precioNum: priceNum,
    carta:     cartaText,
    foto:      photoSrc || ""
  };

  cartItems.push(item);
  fnRenderCart();

  var fab = document.getElementById("cart-fab");
  if (fab) {
    fab.classList.remove("bounce");
    void fab.offsetWidth;
    fab.classList.add("bounce");
  }

  fnOpenCart();
}

function fnToggleCart() {
  if (cartOpen) { fnCloseCartPanel(); } else { fnOpenCart(); }
}

function fnOpenCart() {
  cartOpen = true;
  document.getElementById("cart-panel").classList.add("open");
}

function fnCloseCartPanel() {
  cartOpen = false;
  document.getElementById("cart-panel").classList.remove("open");
}

function fnRemoveItem(id) {
  cartItems = cartItems.filter(function(i){ return i.id !== id; });
  fnRenderCart();
  if (cartItems.length === 0) fnCloseCartPanel();
}

function fnClearCart() {
  cartItems = [];
  fnRenderCart();
  fnCloseCartPanel();
}

function fnRenderCart() {
  var badge    = document.getElementById("cart-badge");
  var itemsCont= document.getElementById("cart-items");
  var footer   = document.getElementById("cart-footer");
  var totalEl  = document.getElementById("cart-total");
  if (!badge || !itemsCont || !footer || !totalEl) return;

  if (cartItems.length > 0) {
    badge.textContent = cartItems.length;
    badge.classList.add("show");
  } else {
    badge.classList.remove("show");
  }

  itemsCont.innerHTML = "";
  if (cartItems.length === 0) {
    var emp = document.createElement("p");
    emp.className = "cart-empty";
    emp.textContent = "Tu carrito esta vacio";
    itemsCont.appendChild(emp);
    footer.style.display = "none";
    return;
  }

  footer.style.display = "block";
  var total = 0;

  cartItems.forEach(function(item) {
    total += item.precioNum;
    var div = document.createElement("div");
    div.className = "cart-item";
    var iconHtml = item.foto
      ? "<img src=\"" + item.foto + "\" alt=\"\"/>"
      : "&#127801;";
    div.innerHTML =
      "<div class=\"cart-item-icon\">" + iconHtml + "</div>" +
      "<div class=\"cart-item-info\">" +
        "<p class=\"cart-item-name\">" + item.titulo + "</p>" +
        "<p class=\"cart-item-detail\">" + item.flores + "</p>" +
        (item.carta ? "<p class=\"cart-item-carta\">&#9993; " + item.carta.substring(0,50) + (item.carta.length > 50 ? "..." : "") + "</p>" : "") +
        "<p class=\"cart-item-price\">" + item.precio + "</p>" +
      "</div>" +
      "<button class=\"cart-item-del\" onclick=\"fnRemoveItem(" + item.id + ")\">&#10005;</button>";
    itemsCont.appendChild(div);
  });

  totalEl.textContent = total > 0 ? "$" + total.toLocaleString() + " MXN" : "Consultar";
}

function fnCartSendWA() {
  if (cartItems.length === 0) return;
  
  var msg = "Hola! Quiero realizar el siguiente pedido en Flor Blanca:\n\n";
  var total = 0;

  cartItems.forEach(function(item, idx) {
    total += item.precioNum;
    msg += "ARREGLO " + (idx + 1) + "\n";
    msg += "Tipo:   " + item.titulo + "\n";
    msg += "Flores: " + item.flores + "\n";
    
    // Aquí verificamos si hay carta escrita y la agregamos
    if (item.carta && item.carta.trim() !== "") {
      msg += "Carta:  " + item.carta.trim() + "\n";
    }
    
    msg += "Precio: " + item.precio + "\n\n";
  });

  msg += "TOTAL ESTIMADO: $" + total.toLocaleString() + " MXN\n\n";
  msg += "Por favor confirmar disponibilidad, costo de envio y forma de pago. Gracias!";

  window.open("https://wa.me/529987666959?text=" + encodeURIComponent(msg));
}

var FOTOS = [
  "img/box-blanca-corazon-60-rosa-mix.jpg",
  "img/box-blanca-cuadrada-24-rosa-clavel-orquidea.jpg",
  "img/box-blanca-redonda-50-rosa-blanca.jpg",
  "img/box-blanca-redonda-60-rosa-orquidea.jpg",
  "img/box-blanca-redonda-350-rosa-mix.jpg",
  "img/box-negra-redonda-50-rosa-blanca.jpg",
  "img/box-negra-redonda-100-rosa-roja.jpg",
  "img/ramo-crema-24-rosa-clavel.jpg",
  "img/ramo-crema-50-rosa-ohara.jpg"
];

var slideActual = 0;

function fnInitSlideshow() {
  var container = document.getElementById("heroSlideshow");
  if (!container) return;

  for (var s = FOTOS.length - 1; s > 0; s--) {
    var r = Math.floor(Math.random() * (s + 1));
    var t = FOTOS[s]; FOTOS[s] = FOTOS[r]; FOTOS[r] = t;
  }

  container.innerHTML = "";
  for (var i = 0; i < FOTOS.length; i++) {
    var div = document.createElement("div");
    div.className = "slide" + (i === 0 ? " active" : "");
    var img = document.createElement("img");
    img.src = FOTOS[i];
    img.alt = "Flor Blanca";
    div.appendChild(img);
    container.appendChild(div);
  }

  setInterval(function() {
    var slides = document.querySelectorAll("#heroSlideshow .slide");
    if (!slides || slides.length === 0) return;
    if (slideActual >= slides.length) slideActual = 0;
    slides[slideActual].classList.remove("active");
    slideActual = (slideActual + 1) % slides.length;
    slides[slideActual].classList.add("active");
  }, 3500);
}

fnBuildQty();
fnBuildFlores();
fnRender();
fnRenderCart();

window.addEventListener("load", function() {
  var container = document.getElementById("heroSlideshow");
  if (!container) return;
  container.innerHTML = "";

  for (var i = 0; i < FOTOS.length; i++) {
    var div = document.createElement("div");
    div.className = "slide" + (i === 0 ? " active" : "");
    var img = document.createElement("img");
    img.src = FOTOS[i];
    img.alt = "Flor Blanca";
    div.appendChild(img);
    container.appendChild(div);
  }

  var current = 0;
  setInterval(function() {
    var all = container.querySelectorAll(".slide");
    if (!all || all.length < 2) return;
    all[current].classList.remove("active");
    current = current + 1 >= all.length ? 0 : current + 1;
    all[current].classList.add("active");
  }, 3500);
});