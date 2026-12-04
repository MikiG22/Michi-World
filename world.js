export const G=350,W=960,H=440;
export const skins=Object.fromEntries([
["normal","Michi original","normal","#fff3e1","#aaa4bc","#b69bcf",0,"Patitas veloces","Velocidad +12%",3],
["mage","Mago de lavanda","mage","#fff2df","#b1a6c5","#9566c7",0,"Varita estelar","Disparos +1 daño",4],
["tiger","Tigre solar","tiger","#f1bd7d","#a56a40","#dc964b",0,"Garras de oro","Zarpazo +2 daño",5],
["wing","Ángel de algodón","wing","#fff9ee","#c7bcda","#8dbde0",0,"Alas de seda","Vuelo +1 segundo",5],
["guard","Guardián del bosque","guard","#e7e7e0","#9ba5af","#66a89b",0,"Coraza de hojas","Barrera +2 segundos",5],
["night","Mago de medianoche","mage","#484252","#71677f","#b58ce6",5,"Hechizo nocturno","Onda +3 daño",6],
["rose","Mago de frutilla","mage","#ffe2e7","#d599af","#d66b9f",6,"Estrella de frutilla","Alcance +180",5],
["tabby","Tigre atigrado","tiger","#b7ada4","#655a51","#9b795f",5,"Zarpas de plata","Pisotón +1 daño",5],
["snow","Ángel de nieve","wing","#fffdf7","#dce4ef","#8badd9",8,"Plumas de nieve","Vuelo +1,5 segundos",6],
["moon","Ángel lunar","wing","#9187b0","#63587f","#c9aeed",9,"Impulso lunar","Velocidad de vuelo +30%",6],
["ocean","Guardián del océano","guard","#d7edf0","#6b9eb3","#548cac",7,"Coraza marina","2 escudos iniciales",6],
["gold","Guardián real","guard","#f5da9e","#bc9254","#d5ad53",9,"Escudo de la corona","Contraataque +2 daño",6]
].map(([id,name,family,fur,mark,color,cost,perk,desc,price])=>[id,{id,name,family,fur,mark,color,cost,perk,desc,price}]));
for(const s of Object.values(skins)){if(s.cost)s.cost+=2;s.price+=1}
for(const [id,name,family,second,fur,mark,color,cost,starCost,perk,desc,price] of [
["celestial","Hechicero celestial","mage","wing","#e9ddfa","#a89ccc","#967bcf",15,12,"Aurora doble","Más magia y vuelo",9],
["seraph","Ángel protector","wing","guard","#fff4d8","#d8b68a","#d8b45b",17,15,"Alas de oro","Vuelo y barrera extendidos",10],
["arcane","Tigre arcano","tiger","mage","#f3c28f","#ad754f","#b77dcc",16,13,"Garra astral","Ataque y onda reforzados",9],
["eclipse","Guardián del eclipse","guard","mage","#75658e","#514564","#bea0e6",20,20,"Corona lunar","Barrera y magia reforzadas",11]
])skins[id]={id,name,family,second,fur,mark,color,cost,starCost,perk,desc,price};
for(let [id,n,cost,starCost] of [["mage",1,7,4],["tiger",4,10,7],["wing",6,13,9],["guard",9,16,12]])Object.assign(skins[id],{rewardLevel:n,cost,starCost});
export const levels=[
["Jardín de los recuerdos","#f3c8df","#fff0d7","#b5d0a7","🌷","Recuperá cuatro estrellas. Todas las estrellas y enemigos liberados: premio especial.","star",4],
["Colinas campanilleras","#e5c5ed","#fff1e7","#cdb3d2","🌸","Encontrá las tres campanas sagradas.","chime",3],
["Bosque de los guardianes","#b8d8c3","#edf2db","#87ae97","🍄","Liberá tres guardianes hechizados.","guard",3],
["Montaña mecánica","#c2bce7","#f7e0ee","#a6a1ce","💜","Activá tres palancas con E.","lever",3],
["Laguna de la corona","#a4d0e5","#e6f5f2","#91becb","🪷","Vencé al Guardián de la Laguna y desbloqueá el salto doble.","boss",1],
["Bosque de los gatitos","#b4cfae","#f5ecd1","#80a98e","🌿","Rescatá tres gatitos escondidos.","kitten",3],
["Archipiélago celestial","#afc6ed","#fff1f9","#b4b8df","☁️","Recuperá tres fragmentos lunares.","fragment",3],
["Minas de cristal","#9392c1","#dfc9ed","#9c92c1","💎","Derrotá a los tres centinelas.","crystal",3],
["Santuario de los eclipses","#7d85b6","#dbc4e8","#9293c2","🌙","Encendé los altares en orden con E.","altar",3],
["Castillo del Rey Sombra","#a88bc3","#efd0e6","#a58bb6","🌸","Derrotá al Rey Sombra y devolvé la luz al reino.","boss",1]];
export function build(n){
let o={surfaces:[],walls:[],ladders:[],pads:[],saws:[],items:[],enemies:[],flags:[],signs:[],houses:[],npcs:[],trees:[],hazards:[],routes:[],decorations:[],oneWays:[],ropes:[],builds:[],springPads:[],mechanisms:[],secrets:[],pipes:[],doors:[],mazes:[],length:0},x=0,order=0,oldId=0,newId=0,ixId=0,xId=0,xiId=0,xiiiId=0,xivId=0;
const ground=(w,y=G,y2=y)=>{let a=x;o.surfaces.push({x:a,w,y,y2,ground:true});x+=w;return a};
const pf=(x,y,w,dx=0,dy=0,form)=>o.surfaces.push({x,y,w,dx,dy,form});
const wall=(x,y,w,h)=>{let b={x,y,w,h,solid:true};o.walls.push(b);o.surfaces.push(b)};
const item=(x,y,type)=>{if(type)o.items.push({x,y,type,id:oldId++,order:type==="altar"?order++:0,got:false})};
const sign=(x,text)=>{if(n<=2)o.signs.push({x,text})};
const foe=(type,x,required=false,y=G-36)=>{let boss=type==="boss",h=boss?88:type==="crystal"?54:type==="bat"?32:36,hp=boss?(n===5?28:56):Math.ceil((type==="crystal"?3:1)+n*.66)+(required?1:0);o.enemies.push({type,x,y:boss||type==="crystal"||type==="snail"||type==="frog"?G-h:y,w:boss?94:40,h,hp,max:hp,min:x-(boss?105:65+n*7),maxX:x+(boss?180:65+n*7),dir:1,required,hit:0,fire:2,drop:5,baseY:y,attack:0})};
function leverWorks(a,b,y){
 let index=o.mechanisms.length,platform={disabled:true};
 let gate={x:b+152,y:-160,w:32,h:G+160,solid:true,disabled:false,mechanical:true};o.walls.push(gate);
 a.mechanism=index;o.mechanisms.push({lever:a,platform,gate,active:false});
}
function hill(obj){let a=ground(150,G,G-100),b=ground(175,G-100);ground(150,G-100,G);ground(75);pf(b+20,G-170,120);item(b+65,G-198,"star");item(b+110,G-198,obj||"moon");item(b+140,G-128,"coin")}
function tunnel(extra=false){
 let length=extra?900:780,a=ground(length),left=a+70,right=a+length-70,m={x:left,w:right-left,y:85,blocks:[]};
 function rock(x,y,w,h){let b={x,y,w,h,solid:true,mazeRock:true};o.walls.push(b);o.surfaces.push(b);m.blocks.push(b)}
 rock(left,-160,right-left,270);
 let style=n===1?0:(n+(extra?3:0))%5;let layout=[[[100,110,70,135],[230,268,62,82],[355,110,72,128],[490,257,64,93]],[[85,110,85,110],[205,290,95,60],[330,110,70,155],[490,240,95,110]],[[95,240,70,110],[220,110,100,120],[365,275,85,75],[505,110,65,135]],[[110,110,50,155],[240,255,100,95],[385,110,60,100],[505,285,80,65]],[[90,285,100,65],[230,110,90,140],[370,245,70,105],[510,110,85,120]]][style];for(let [xx,yy,ww,hh] of layout){if(yy===110)hh=Math.min(hh,100);else if(yy>220){yy=Math.max(yy,270);hh=G-yy;}rock(left+xx,yy,ww,hh);}o.hazards.push({type:"thorns",x:left+176,y:G-15,w:18,h:15});pf(left+310,250,75,0,0,"branch");
 if(extra){rock(left+610,110,65,130);o.hazards.push({type:"thorns",x:left+575,y:G-18,w:25,h:18});}o.mazes.push(m);if(extra){o.items.push({x:left+195,y:G-48,type:"coin",id:"v18-tunnel-coin",got:false},{x:left+565,y:G-28,type:"moon",id:"v18-tunnel-moon",got:false});}else{item(left+195,G-48,"star");item(left+315,G-28,"coin");item(left+565,G-28,"moon");}sign(a+35,"Pasadizo de raíces|Buscá la salida entre los obstáculos")
}
function tower(obj,h=235,lift=false){if(n>=6)h=Math.max(h,340);let a=ground(390),b=a+145,y=G-h;wall(b,y,105,h);pf(b-32,y,170);if(lift)pf(b-125,G-15,110,0,y-G+15);else o.ladders.push({x:b-18,top:y});o.oneWays.push({x:b+137,y,wallX:b,kind:"tower",requires:obj||null});item(b+25,y-28,"star");item(b+76,y-28,obj||"moon");if(obj==="lever")leverWorks(o.items.at(-1),b,y);item(a+42,G-28,"coin");sign(a+60,"Mantené ↑ para trepar")}
function spring(obj,h=230){let a=ground(430),b=a+165;wall(b,G-h,105,h);o.pads.push(a+65);o.oneWays.push({x:b+105,y:G-h,wallX:b,kind:"spring",requires:obj||null});item(b+25,G-h-28,"star");item(b+77,G-h-28,obj||"moon");if(obj==="lever")leverWorks(o.items.at(-1),b,G-h);item(a+30,G-28,"coin");sign(a+60,"Trampolín: pisalo y avanzá")}
function saws(c=2){let a=ground(c*155+145);for(let i=0;i<c;i++)o.hazards.push({type:"airSaw",x:a+92+i*155,y:G-105,r:23+n*.5,dx:8,dy:82,rate:1.8+n*.08,phase:i*Math.PI/(1.8+n*.08),rail:true});item(a+165,G-28,"coin");item(x-40,G-28,"star");sign(a+60,"¡Serruchos! Saltá a tiempo")}
function pit(g=140){let a=ground(120),b=x;x+=g+35+n*3;let end=ground(145);item(end+70,G-28,"star");o.hazards.push({type:"airSaw",x:b+(end-b)/2,y:G-48,r:14+n*.6,dx:22,dy:20,rate:1.1+n*.12,phase:n});}
function bridge(obj){ground(150);let b=x;x+=550+n*9;let c=ground(175);pf(b-35,G-23,115,c-b-45);item(c+45,G-28,"star");item(c+118,G-28,obj||"moon");sign(b-75,"Esperá el puente móvil")}
function branches(obj){let a=ground(590);[76,147,217,282].forEach((h,i)=>pf(a+25+i*140,G-h,112,0,0,"branch"));o.hazards.push({type:"thorns",x:a+110,y:G-27,w:49,h:27});o.hazards.push({type:"crusher",x:a+398,y:35,w:57,h:91,phase:n*.43});item(a+215,G-175,"star");item(a+500,G-310,obj||"moon");foe("spider",a+320,false,G-150);item(a+510,G-28,"coin")}
function islands(obj){ground(120);let a=x;pf(a+35,G-77,115);pf(a+183,G-155,115);pf(a+344,G-84,117);x+=570;let b=ground(180);item(a+240,G-183,"star");item(a+400,G-112,obj||"moon");foe("bat",a+245,false,G-230);item(b+75,G-28,"coin")}
function arena(types,required=false){let a=ground(260+types.length*235);o.hazards.push({type:"airSaw",x:a+105,y:G-105,r:22+n*.6,dx:12,dy:80,phase:n*.6,rate:1.55+n*.07,rail:true});item(a+30,G-28,"gem");types.forEach((type,i)=>{let b=a+165+i*235;foe(type,b,required,type==="bat"?G-150:G-36);pf(b+65,G-90,95)});item(x-55,G-28,"star");item(x-110,G-28,"coin");if(n>=3)item(a+75,G-28,"heart")}
function boss(){let a=ground(860);o.flags.push({x:a+25,active:false});item(a+68,G-28,"gem");item(a+120,G-28,"gem");item(a+180,G-28,"heart");item(a+245,G-28,"shield");pf(a+320,G-95,105);pf(a+650,G-125,115);pf(a+465,G-192,95);foe("boss",a+510,true);o.enemies.at(-1).arena=a;item(a+808,G-28,"star")}
function mark(){o.flags.push({x:x-35,active:false})}
const bonus=(x,y,type)=>o.items.push({x,y,type,id:"v8-"+newId++,got:false});
const village=[
["Casita de las flores","Lola","¡Bienvenido! Hay un premio sobre mi techo."],
["Panadería de las nubes","Nina","Las plataformas de madera se rompen. ¡No te quedes quieto!"],
["Refugio de los hongos","Tito","Los árboles grandes tienen ramas para trepar."],
["Taller de engranajes","Bruno","Esperá a que la prensa suba antes de avanzar."],
["Casa de los nenúfares","Luna","Las piedras avisan antes de caer. Mirá el suelo."],
["Casa del árbol","Milo","Los gatitos se esconden en las alturas. Usá el salto doble."],
["Observatorio celeste","Cleo","El viento cambia de fuerza. Saltá cuando se calme."],
["Tienda de cristales","Ámbar","Los rayos se encienden después de un destello."],
["Templo de la luna","Nox","Las trampas tienen un ritmo. Observá antes de saltar."],
["Posada del castillo","Drako","¡Ya casi llegaste! Guardá munición para el Rey Sombra."]
][n-1];
const extra=(x,y,type)=>o.items.push({x,y,type,id:"v9-"+ixId++,got:false});
function crossing(variant=0){
 const layout=[
 [[108,278,90],[137,202,82],[127,265,91],[120,185,85]],
 [[75,283,91],[76,205,86],[75,125,88],[158,196,91],[130,276,94]],
 [[118,258,92],[129,145,75],[135,200,82],[130,112,82],[115,258,90]],
 [[134,265,86],[123,165,75],[135,72,75],[145,190,80],[128,282,78]],
 [[135,260,76],[142,150,68],[134,65,76],[153,205,75],[142,282,79]],
 [[135,245,84],[144,120,68],[150,205,68],[150,65,76],[160,245,68],[125,285,76]],
 [[145,265,73],[155,98,67],[170,185,64],[162,65,65],[156,238,72],[155,285,70]],
 [[157,266,70],[155,68,62],[175,185,60],[170,58,62],[175,220,64],[156,282,70]],
 [[160,260,66],[165,65,59],[181,195,59],[175,50,62],[180,210,58],[172,288,65]],
 [[165,265,65],[172,60,56],[188,192,55],[186,46,58],[192,222,55],[175,285,60],[165,162,64]]
 ][n-1];
 let a=ground(130),route={name:["Sendero de pétalos","Escalones del cielo","Barranco del bosque","Engranajes suspendidos","Risco de la laguna","Copa de los árboles","Islas del viento","Abismo de cristales","Escalera del eclipse","El vacío del castillo"][n-1],start:o.surfaces.at(-1),steps:[]};
 o.flags.push({x:a+40,active:false});
 o.signs.push({x:a+62,text:n>=8?"Salto doble · calculá el momento":n>=4?"¡Sin suelo! Saltá entre las islas":"Saltá de isla en isla"});
 let k=0;
 for(let [gap,y,width] of layout){
  gap+=8+Math.floor(n/3);width=Math.max(48,width-6-Math.floor(n/3));
  if(variant===1){y=Math.min(305,Math.max(55,y+(k%2?15:-12)));gap=Math.max(70,gap-8);}
  x+=gap;let left=x,form=["petal","cloud","branch","gear","lily","branch","cloud","crystal","moon","castle"][n-1];
  let moving=n===2?(k===2||k===3):(k===1&&n<7)||(n>=7&&(k===2||k===5));
  let brittle=n===2&&k===3||n>=4&&k===3||n>=8&&k===4;
  let surface={x:left,y,w:width,form,route:true,dx:moving?(n===1?42:n>=6?42:26):0,dy:moving?(n===1?-28:n>=6?39:27):0};
  if(brittle)Object.assign(surface,{crumble:true,delay:n>=8?.70:1.05,fallAt:null});
  o.surfaces.push(surface);route.steps.push(surface);x+=width;
  // Stable rewards only, never on the moving or falling platform.
  if(k===0)extra(left+width/2,y-28,"moon");
  if(k===layout.length-1)extra(left+width/2,y-28,"star");
  if(n===1&&k===2){o.hazards.push({type:"pendulum",x:left+width+55,y:55,r:20,len:132,phase:1.2,rate:1.8});}if(n>=3&&k===2){let hx=left+width+48;o.hazards.push({type:"pendulum",x:hx,y:Math.max(-35,y-185),r:n>=8?23:17,len:165,phase:n*.7+variant,rate:1.35+n*.08});}
  if(k===0){o.hazards.push({type:"airSaw",x:left+width+Math.max(30,Math.round(layout[1][0]*.5)),y:y-20,r:n===1?23:12+n*.7,dx:n===1?47:12+n*2,dy:n===1?64:18+n,phase:k+n*.7,rate:n===1?1.8:1.0+n*.10});}
  if(n>=6&&k===3){let altY=Math.min(310,y+135);let alt={x:left-30,y:altY,w:width+38,form,routeAlternate:true,dx:n>=8?24:0,dy:0};o.surfaces.push(alt);route.alternates??=[];route.alternates.push(alt);o.hazards.push({type:"pendulum",x:left+width/2,y:y-10,r:18+n*.3,len:94,phase:n*.8+variant,rate:1.25+n*.1});}
  if(n>=8&&k===4){o.hazards.push({type:"laser",x:left+width+10,y:Math.max(140,y-52),w:Math.max(60,layout[k+1][0]-25),h:10,phase:n*.42+variant});}
  k++;
 }
 x+=n>=8?150:115;let b=ground(145);route.end=o.surfaces.at(-1);o.routes.push(route);
 extra(b+47,G-28,"gem");if(n>=5)extra(b+100,G-28,"heart");
}
const villageThemes=[
 ["Aldea de los pétalos","Floristería","Panadería","Casa de té","Conejo","Pipa","Semillas","¡El aroma de las flores llega hasta el final del jardín!"],
 ["Villa Campanita","Pastelería","Tienda de cintas","Posada","Pájaro","Pío","Miel","Las campanas sagradas resuenan en las alturas."],
 ["Aldea de los hongos","Herbolario","Casa de setas","Refugio","Ardilla","Avellana","Bellotas","Mis ramas favoritas tienen pequeños tesoros."],
 ["Villa Engranaje","Taller","Relojería","Almacén","Búho","Oliva","Herramientas","La paciencia vale más que la velocidad en una prensa."],
 ["Puerto Nenúfar","Puesto de pesca","Casa flotante","Cafetería","Rana","Lili","Nenúfares","El guardián de la laguna está bajo un hechizo."],
 ["Aldea de las copas","Casa de aves","Carpintería","Guardería","Zorro","Canela","Frutas","¡Los gatitos necesitan tu ayuda!"],
 ["Villa de las nubes","Observatorio","Tienda de cometas","Posada celeste","Pájaro","Nube","Cometas","El cielo no tiene suelo: confiá en tus patitas."],
 ["Pueblo Amatista","Joyería","Taller de gemas","Botica","Conejo","Ópalo","Cristales","Las gemas brillan incluso cuando todo parece oscuro."],
 ["Aldea del eclipse","Biblioteca","Casa lunar","Tienda de velas","Búho","Selene","Velas","Los tres altares esperan su turno."],
 ["Villa de la corona","Posada real","Forja","Refugio de luz","Mapache","Mora","Provisiones","El Rey Sombra no siempre fue un monstruo. Liberalo."]
 ][n-1];
const species={Conejo:"rabbit",Pájaro:"bird",Ardilla:"squirrel",Búho:"owl",Rana:"frog",Zorro:"fox",Mapache:"raccoon"};
const xBonus=(x,y,type)=>o.items.push({x,y,type,id:"v10-"+xId++,got:false});
function animal(x,y,name,text,kind,color){o.npcs.push({x,y,name,text,kind,color})}
function tree(x,y,h,w,style,climb=false){
 const tr={x,y,h,w,style,decor:!climb,branches:[]};o.trees.push(tr);
 if(climb){
 const b1={x:x-w*.49,y:y-h*.36,w:w*.46},b2={x:x+3,y:y-h*.65,w:w*.45},b3={x:x-w*.29,y:y-h*.83,w:w*.42};
 tr.branches=[b1,b2,b3];for(let b of tr.branches)o.surfaces.push({...b,treeBranch:true});
 xBonus(b3.x+b3.w/2,b3.y-26,"moon");xBonus(b2.x+b2.w/2,b2.y-26,"coin");
 }
 return tr
}
function villageZone(second=false){
 const theme=villageThemes,base=ground(second?620:840),count=second?2:3;
 o.decorations.push({type:"welcome",x:base+48,y:G,name:second?"Descanso de viajeros":theme[0]});
 const kinds=second?["stall","inn"]:["shop","cottage","stall"];
 for(let i=0;i<count;i++){
 let hx=base+103+i*224,hy=G-[99,130,88][i],ww=[138,140,126][i];
 o.houses.push({x:hx,y:hy,w:ww,name:theme[second?2+i:1+i],kind:n,variant:kinds[i]});
 o.surfaces.push({x:hx-9,y:hy,w:ww+18,houseRoof:true});
 if(i===1){pf(hx+22,hy-75,92,0,0,["petal","cloud","branch","gear","lily","branch","cloud","crystal","moon","castle"][n-1]);xBonus(hx+68,hy-103,"coin")}
 let colors=["#f0cfb5","#c5b7dc","#c9d7b2"];
 animal(hx+ww+31,G-37,i===0?(second?"Viajero":theme[5]):i===1?(second?"Tilo":"Miel"):"Pompón",
 i===0?(second?"Descansá un poquito. ¡Te queda aventura por delante!":theme[7]):i===1?(second?"¡Qué lindo verte, Michi!":"Subí al techo: guardamos un regalito allí."):"Hoy tenemos "+theme[6].toLowerCase()+" para todos los vecinos.",
 i===0?species[theme[4]]:i===1?"cat":["bird","rabbit","squirrel","fox"][n%4],colors[i]);
 o.decorations.push({type:"lamp",x:hx-21,y:G},{type:"pot",x:hx+ww-8,y:G});
 if(i<count-1)o.decorations.push({type:"bunting",x:hx+ww-4,x2:hx+224+2,y:G-151});
 }
 tree(base+(second?568:791),G,second?146:175,second?114:140,["sakura","pine","oak","willow","fruit","oak","pine","crystal","willow","twisted"][n-1],true);
 animal(base+(second?548:767),G-37,second?"Bimba":"Chispa",second?"Las ramas de este árbol son plataformas.":"¡Hay un tesoro en la copa del árbol!",second?"squirrel":"bird","#d7b88f");
 o.flags.push({x:base+19,active:false});
}
const lore=[
 ["La Gran Estrella protegía las diez tierras. Una noche se apagó y cayó en pedacitos sobre el jardín.","Soy Pipa. Vi al rey partir hacia la torre aquella noche. No parecía un villano: parecía asustado.","Los recuerdos del reino viven en esas estrellas. Si las reunís, nadie olvidará quiénes éramos.","Antes, el jardín florecía hasta de noche. Ahora las sombras esconden sus raíces.","Los guardianes juraron custodiar la Estrella, pero el hechizo llegó también a ellos.","Los caracoles no eran enemigos. La oscuridad los volvió desconfiados y agresivos.","Las campanas de la próxima aldea pueden despertar a quienes olvidaron la luz.","Llevá nuestros recuerdos contigo, Michi. No estás solo en este viaje."],
 ["Las tres campanas llamaban a los viajeros cuando caía la noche. Desde el eclipse, no suenan.","Mi abuela decía que la luz tenía tres voces: memoria, esperanza y valor.","El rey buscó una forma de detener el tiempo. Temía perder lo que amaba.","Cuando la corona tocó la Estrella, su luz se partió. Las sombras nacieron de ese miedo.","Una campana sola no basta; las tres juntas pueden abrir el camino del bosque.","Las tablas viejas ya no soportan el peso. El reino se está deshaciendo poco a poco.","Los guardianes del bosque todavía recuerdan la canción de las campanas.","Que vuelvan a sonar, Michi. Que todos sepan que todavía hay esperanza."],
 ["Los guardianes del bosque eran nuestros amigos. Desde la caída de la Estrella, no nos reconocen.","Las raíces conservan voces antiguas. Dicen que el rey hizo un pacto con su propia sombra.","Liberar a un guardián no es destruirlo. Es romper la magia que lo aprisiona.","La oscuridad crece cuando alguien intenta guardar toda la luz para sí.","Los guardianes protegían una ruta hacia la montaña mecánica.","Las máquinas de la montaña distribuían la luz por todo el reino.","Si los tres guardianes despiertan, el bosque recordará el camino.","No olvides que incluso un monstruo puede tener un corazón asustado."],
 ["Esta montaña albergaba el reloj que regulaba los amaneceres del reino.","Las máquinas dejaron de obedecer cuando la corona absorbió la Gran Estrella.","Tres palancas aún funcionan. Cada una puede devolver un latido al reloj.","El rey creyó que, si detenía el tiempo, jamás perdería a quienes quería.","Las prensas son parte del reloj roto. Se mueven sin escuchar a nadie.","La laguna guardaba la primera corona, antes de que la sombra la corrompiera.","Al otro lado de la torre no habrá retorno. Reuní lo que necesites antes de cruzar.","Poné el reloj en marcha, Michi. El reino merece un nuevo amanecer."],
 ["El guardián de la laguna custodiaba una promesa: ninguna luz pertenece a un solo corazón.","Cuando el rey arrebató la Estrella, la laguna reflejó por primera vez una sombra sin dueño.","El guardián intentó detenerlo, pero la corona lo encerró en su propio reflejo.","Dicen que, al liberarlo, recuperarás una parte de la antigua magia del cielo.","La laguna no quiere venganza. Solo que su protector vuelva a ser libre.","Los pequeños gatitos huyeron al bosque cuando las aguas se oscurecieron.","Enfrentá al guardián con valentía. Bajo su hechizo sigue estando nuestro amigo.","Si el guardián despierta, sus patitas te enseñarán a alcanzar alturas imposibles."],
 ["Los gatitos se escondieron entre las ramas cuando la sombra atravesó el bosque.","Escuchamos tres voces pequeñas. No pudieron encontrar el camino de regreso.","La luz que recuperaste en la laguna te permite saltar incluso en pleno aire.","El miedo del rey se extendió al reino entero. Muchos olvidaron que podían pedir ayuda.","Los fragmentos lunares viajaron hacia las islas suspendidas en el cielo.","Rescatar a los pequeños es recordar por qué vale la pena devolver la luz.","Las ramas guardan refugios. Mirá arriba y escuchá con atención.","Una vez a salvo los gatitos, seguí hacia el archipiélago. La luna te espera."],
 ["Las islas celestes flotaban gracias a la luz lunar. Tres fragmentos siguen suspendidos allí.","El viento trae ecos de la noche en que la Estrella se quebró.","La luna no desapareció: dividió su luz para que la sombra no pudiera tomarla toda.","El rey busca esos fragmentos. Con ellos podría cerrar el reino para siempre.","Al recuperar los tres fragmentos, la luz volverá a señalar el camino de las minas.","Los cristales de las minas guardan la verdad de aquella noche.","No hay suelo bajo las nubes. La confianza también se aprende saltando.","Cuando vuelvas a ver la luna completa, recordarás el valor de este viaje."],
 ["Estas minas eran el corazón luminoso del reino. Ahora los cristales obedecen a la corona.","Los centinelas fueron creados para proteger la luz, no para atacar a sus vecinos.","La Gran Estrella se alimentaba de los recuerdos compartidos, nunca del poder de un rey.","Los cristales registraron el pacto. La sombra le prometió al rey que nada cambiaría jamás.","Pero todo cambió: la corona lo convirtió en su prisionero.","Los tres centinelas sostienen el hechizo de las minas. Hay que liberarlos.","En el santuario existen tres altares que pueden deshacer el pacto.","Llevá esta verdad contigo: no se puede proteger la vida impidiendo que avance."],
 ["Los altares representan memoria, esperanza y valor. Deben despertar en ese orden.","La corona no se romperá solo con fuerza. Hace falta recordar quién era el rey.","Antes de las sombras, él cuidaba a cada habitante del reino.","El primer altar conserva los recuerdos; el segundo, el futuro que aún es posible.","El tercero enciende la valentía necesaria para dejar ir el miedo.","El castillo está más allá del eclipse. Allí la sombra es más fuerte.","Los altares restaurarán la luz que la corona intentó encerrar.","Cuando enfrentes al rey, recordá: queremos liberarlo, no borrar su historia."],
 ["Villa de la Corona fue la última aldea que el rey visitó antes del eclipse.","Lo vi llorar frente a la Gran Estrella. Tenía miedo de perder su hogar y a su familia.","La sombra le prometió un reino eterno y terminó encerrándolo dentro de su corona.","Todos los recuerdos que recuperaste son la luz que faltaba en este castillo.","El Rey Sombra es poderoso, pero su hechizo se sostiene en el miedo.","Las aldeas están esperando que el amanecer vuelva a cruzar sus ventanas.","No estás peleando solo. Cada vecino que conociste está contigo.","Rompé el hechizo de la corona, Michi. Que el rey vuelva a ver el cielo."]
 ][n-1];
function xiBonus(x,y,type){o.items.push({x,y,type,id:"v11-"+xiId++,got:false})}
function xivReward(x,y,type){let a={x,y,type,id:"v14-"+xivId++,got:false};o.items.push(a);return a}
function secretDoor(){
 // Offscreen hatch on a climbable tree, or a concealed entrance at the bottom of a pit.
 let a=ground(540),kind=n%3===0?"pit":n%3===1?"hatch":"pipe",entrance;
 let tx=a+172;
 let tr={x:tx,y:G,h:330,w:164,style:n%2?"oak":"crystal",decor:false,branches:[]};
 for(let i=0;i<5;i++){let br={x:tx+(i%2?4:-94),y:G-66*(i+1),w:91};tr.branches.push(br);o.surfaces.push({...br,treeBranch:true})}o.trees.push(tr);
 // Hatch is above the top edge of the canvas, reachable from the last limb.
 if(kind==="hatch"){entrance={x:tx-48,y:-32,kind};}
 if(kind==="pipe"){entrance={x:a+320,y:G-28,kind};o.pipes.push({x:a+320,y:G,secret:true});o.pipes.push({x:a+82,y:G,secret:false});}
 if(kind==="pit"){let start=x;x+=170;entrance={x:start+85,y:G+53,kind};ground(150);}
 let gateX=x+170;
 let bank=ground(390);
 // Full-height door cannot be bypassed by flight. Key can only be acquired inside the concealed chamber.
 let door={x:gateX,y:-160,w:56,h:G+160,solid:true,door:true,disabled:false,key:"key-"+n};o.doors.push(door);o.walls.push(door);o.surfaces.push(door);
 let secret={...entrance,id:"secret-"+n,key:door.key,door,found:false,returnX:kind==="pit"?a+500:entrance.x,returnY:G-38};
 o.secrets.push(secret);
 // A second ordinary tube is a decoy; it gives no reward or passage.
 if(kind!=="pipe")o.pipes.push({x:bank+65,y:G,secret:false,bonus:n===4});
 // Keep a clue in an ordinary conversation rather than mark the opening.
 o.secretHint=kind==="hatch"?"La copa más alta guarda algo. Mirá donde las ramas rozan el cielo.":kind==="pit"?"En un barranco, tres destellos dibujan un camino hacia abajo. No todo vacío es una caída.":"Hay tubos viejos que no llevan a ninguna parte. Uno tiene una pequeña marca de luna.";
}
function denseMine(){
 let a=ground(620);
 for(let i=0;i<3;i++){let px=a+115+i*165,y=G-[85,150,210][i];pf(px,y,94,i===1?35:0,0,"crystal");o.hazards.push({type:i===1?"pendulum":"airSaw",x:px+62,y:i===1?y-30:y-35,r:19,len:78,dx:24,dy:22,phase:i*1.4,rate:1.9,full:i===1});}
 foe("bat",a+220,false,G-170);foe("crystal",a+460);xivReward(a+55,G-28,"gem");xivReward(a+520,G-238,"moon");
}
function challenge(kind){
 const a=ground(130),b=x,form=["petal","cloud","branch","gear","lily","branch","cloud","crystal","moon","castle"][n-1];
 const reward=(x,y,type)=>o.items.push({x,y,type,id:"v13-"+({2:0,0:1,1:2}[kind]),got:false});
 if(kind===0&&n===1){let z=ground(700);let s=[{x:z+105,y:278,w:95,form:"mushroom"},{x:z+245,y:200,w:100,form:"mushroom"},{x:z+410,y:130,w:120,form:"gardenIsland"}];o.surfaces.push(...s);o.springPads.push({x:z+120,y:278,w:65,power:650});foe("snail",z+580);reward(z+465,102,"star");o.hazards.push({type:"thorns",x:z+345,y:G-25,w:60,h:25});}else if(kind===0&&n===2){let z=x; x+=625;for(let i=0;i<5;i++){let xx=z+35+i*116,yy=G-65-(i%2)*65;o.surfaces.push({x:xx,y:yy,w:100,form:"gardenIsland"});if(i%2===1)o.hazards.push({type:"laser",x:xx-6,y:yy-25,w:112,h:12,phase:i*.65});}let end=ground(180);reward(end+60,G-28,"star");o.signs.push({x:z-60,text:"Rayos intermitentes|Esperá que se apaguen"});}else if(kind===0&&n===5){let z=ground(650);for(let i=0;i<3;i++){let xx=z+80+i*170,yy=G-90-i*28;o.surfaces.push({x:xx,y:yy,w:125,form:"mushroom",dx:i===1?30:0});o.springPads.push({x:xx+25,y:yy,w:75,power:630});}o.hazards.push({type:"thorns",x:z+235,y:G-22,w:85,h:22});o.mushroomZone={x:z,w:650};reward(z+485,G-174,"star");}else if(kind===0&&n===7){let z=ground(720);for(let i=0;i<5;i++){let xx=z+100+i*125;pf(xx-35,G-85-(i%2)*65,85,0,0,"cloud");o.hazards.push({type:"rocks",x:xx,y:20,r:23,phase:i*.72});}reward(z+665,G-28,"star");o.signs.push({x:z+20,text:"Lluvia de meteoros|Observá las sombras"});}else if(kind===0&&n===10){let z=x;x+=780;let end=ground(180);let d={x:z,w:780};o.dungeons??=[];o.dungeons.push(d);let roof={x:z,y:-160,w:780,h:245,solid:true,dungeonRoof:true};o.walls.push(roof);o.surfaces.push(roof);for(let [xx,y,w] of [[0,310,110],[175,245,120],[350,285,115],[525,220,120],[700,310,80]])o.surfaces.push({x:z+xx,y,w,form:"castle",dungeon:true});o.hazards.push({type:"thorns",x:z,y:G-22,w:780,h:22,active:true});for(let [xx,phase] of [[235,0],[585,1.8]])o.hazards.push({type:"airSaw",x:z+xx,y:175,r:29,dx:0,dy:72,rate:1.55,phase,dungeonSaw:true});reward(z+400,257,"star");o.items.push({x:z+225,y:217,type:"coin",id:"v23-castle-coin",got:false});o.signs.push({x:z-65,text:"Cripta de la corona|Calculá el paso de las cuchillas"});}else if(kind===0&&n===4){let z=ground(200,G,G-100),top=x;ground(160,G-100);let slope=ground(550,G-100,G);let end=ground(180);o.hazards.push({type:"hairball",x:top+100,y:G-100,r:39,startX:top+100,slopeX:slope,slopeW:550,endX:end+140,phase:0});reward(end+95,G-28,"star");o.signs.push({x:z+30,text:"El gato de las madejas|Saltá sobre las bolas de pelo"});} else if(kind===0&&[3,6,8,9].includes(n)){const layouts={3:[[95,270,100],[255,170,95],[415,245,100]],6:[[90,275,110],[245,185,94],[410,105,96],[565,235,100]],8:[[115,235,85],[280,110,85],[440,225,85],[600,135,85]],9:[[100,245,90],[275,95,88],[445,195,92],[610,110,90]]};let steps=layouts[n];for(let [i,[xx,y,ww]] of steps.entries()){let s={x:b+xx,y,w:ww,form,dx:i%2?28:0,dy:i%2?18:0};if(n===6&&i===2||n===8&&i===1)Object.assign(s,{crumble:true,delay:1.1,fallAt:null});o.surfaces.push(s);if(i===1)o.hazards.push({type:n===6?"thornPod":"airSaw",x:s.x+ww*.75,y:y-25,r:20,dx:34,dy:35,rate:1.5,phase:n});if(i===2){foe("crystal",s.x+22,false,s.y-54);let e=o.enemies.at(-1);e.platform=s;e.y=s.y-e.h;}}x=b+steps.at(-1)[0]+steps.at(-1)[2]+115;let end=ground(180);reward(end+70,G-28,"star");o.signs.push({x:a+30,text:"Elegí el momento del salto"});
 }else if(kind===0){
  // Mandatory linked bounce islands across a real gap.
  o.springPads.push({x:a+58,y:G,w:56,power:740});
  const springLayouts=[[137,235,365,135],[115,205,345,95],[150,260,380,145],[120,210,365,105],[145,255,355,170],[125,195,370,110],[155,255,390,155],[145,205,375,100],[130,245,385,115],[150,220,390,95]][n-1];const s1={x:b+springLayouts[0],y:springLayouts[1],w:100,form},s2={x:b+springLayouts[2],y:springLayouts[3],w:100,form};
  o.surfaces.push(s1,s2);o.springPads.push({x:s1.x+18,y:s1.y,w:62,power:715});
  o.springPads.push({x:s2.x+18,y:s2.y,w:62,power:650});
  o.hazards.push({type:"pendulum",x:s2.x-38,y:35,len:Math.max(95,s2.y+20),r:24+n*.5,rate:1.65+n*.08,phase:n,full:n>=4});
  if(n>=3){foe("crystal",s2.x+25,false,s2.y-54);let e=o.enemies.at(-1);e.platform=s2;e.x=s2.x+25;e.y=s2.y-e.h;}
  x=b+610;let end=ground(180);reward(end+70,G-28,"star");
  o.signs.push({x:a+30,text:n%2?"Encadená los trampolines":"Rebotá y buscá la siguiente isla"});
 }else if(kind===1&&n!==1){
  const layouts={4:[[75,280,94],[230,185,90],[380,100,90],[535,230,100]],7:[[95,265,100],[250,170,100],[410,250,100],[565,135,95]],2:[[90,285,110],[230,210,100],[380,155,95],[530,250,110]],3:[[85,250,100],[240,150,95],[395,245,105]],5:[[100,280,105],[270,210,100],[440,260,105]],6:[[85,285,105],[235,205,95],[390,120,90],[550,245,105]],8:[[100,265,85],[260,155,90],[425,235,90],[590,110,85]],9:[[95,250,95],[265,105,90],[430,220,95],[600,150,95]],10:[[100,255,90],[265,120,85],[430,230,85],[595,100,90]]};let steps=layouts[n];for(let [i,[xx,y,ww]] of steps.entries()){let s={x:b+xx,y,w:ww,form,dx:n===2||n===7||i%2===1?30:0,dy:n===4?65*(i%2?1:-1):n===5?38:0};if([3,6,10].includes(n)&&i===1)Object.assign(s,{crumble:true,delay:1.15,fallAt:null});o.surfaces.push(s);if(i===1&&n>=5&&n!==7)o.hazards.push({type:n===6?"rocks":"pendulum",x:s.x+ww+35,y:n===6?35:60,r:20,len:145,phase:n*.5,rate:1.45,spiked:n>=8});}x=b+steps.at(-1)[0]+steps.at(-1)[2]+105;let end=ground(175);reward(end+65,G-28,"moon");if(n===7)o.hazards.push({type:"wind",x:b+80,y:30,w:steps.at(-1)[0]-40,h:300,phase:1.2,dir:-1});o.signs.push({x:a+25,text:n===6?"Ramas frágiles · salto doble":n===4?"Ascensores · calculá las alturas":n===7?"Esperá que cese el viento":"Cruzá las plataformas"});
 }else if(kind===1){
  // Suspended trolley: E grabs/releases, arrow keys guide the pulley.
  const span=460+n*10,rope={x:b-45,y:75,len:155,travel:span+90,phase:n*.2};
  o.ropes.push(rope);x=b+span;let end=ground(175);
  o.hazards.push({type:"pendulum",x:b+span*.54,y:30,len:225,r:15+n*.45,rate:1.25+n*.06,phase:n*.4});
  pf(b+span*.45,310,78,0,0,form);reward(end+65,G-28,"moon");
  o.signs.push({x:a+25,text:"Saltá al agarre · E para colgarte"});
 }else{
  // Collect blocks at the bank; use E on each glowing socket to build the bridge.
  let word=["LUZ","LUNA","BOSQUE","VALOR","CORONA","BRILLANTE","ESTRELLA","CRISTAL","ESPERANZA","RECUERDO"][n-1],count=word.length,span=count*64;
  // Small collection yard before the gap; each letter is a physical object.
  let yard=ground(120+count*43),gap=x;
  let letters=[...word].map((letter,i)=>({letter,i}));for(let i=letters.length-1;i>0;i--){let j=(n*13+i*17+i*i)% (i+1);[letters[i],letters[j]]=[letters[j],letters[i]]}
  if(letters.map(z=>z.letter).join("")===word)letters.reverse();
  let site={x:yard+35,y:G-28,count,word,placed:0,slots:[],gap,letters:letters.map((z,i)=>({letter:z.letter,x:yard+38+i*43,y:G-22,held:false,used:false})),stock:0};
  for(let i=0;i<count;i++){let s={x:gap+i*64,y:G,w:64,form:"gear",disabled:true,built:true,letter:word[i],socketIndex:i};site.slots.push(s);o.surfaces.push(s)}
  o.builds.push(site);x=gap+span;let end=ground(170);reward(end+62,G-28,"star");
  site.gate={x:gap+span,y:-160,w:20,h:G+160,wordGate:true,solid:true,disabled:false};o.walls.push(site.gate);o.signs.push({x:yard+35,text:"Descubrí la palabra de "+count+" letras|E: agarrar / colocar / soltar"});
 }
 if(kind!==2){let z=x;ground(210+n*8);o.hazards.push({type:"crusher",x:z+90,y:35,w:58,h:100,phase:n*.53});}
}
function expedition(){
 // New terrain rather than merely stretching old sections. No extra mandatory mission targets.
 let count=n-1;
 for(let k=0;k<count;k++){
  let a=ground(128);o.flags.push({x:a+38,active:false});
  if((k+n)%3===0){
   let b=ground(390+n*28);let types=["snail","frog","bat","spider","ghost","crystal"].slice(0,Math.min(6,2+Math.floor(n/2)));
   foe(types[(k+n)%types.length],b+130,false,G-100);
   if(n>=5)foe(types[(k+n+2)%types.length],b+315,false,G-115);
   pf(b+55,G-83,96,0,0,"branch");pf(b+236,G-133,90,0,0,"crystal");xiBonus(b+280,G-161,"star");xiBonus(b+44,G-28,"gem");
  }else if((k+n)%3===1){
   let b=x,form=["petal","cloud","branch","gear","lily","branch","cloud","crystal","moon","castle"][n-1],steps=3+Math.floor(n/3),yy=G-65;
   const route={name:"Paso de las sombras",start:o.surfaces.at(-1),steps:[]};
   for(let j=0;j<steps;j++){
    x+=Math.min(175,80+n*8+j*4);let y=G-[65,135,84,176,108,196][j%6],ww=Math.max(64,108-n*4);
    let s={x,y,w:ww,form,route:true,dx:j===1?28+n*2:0,dy:j===1?28:0};
    if(j===2&&n>=5)Object.assign(s,{crumble:true,delay:1.36-n*.06,fallAt:null});
    o.surfaces.push(s);route.steps.push(s);x+=ww;
    if(j===1&&n>=4)o.hazards.push({type:"airSaw",x:x+45,y:y-40,r:17+n*.6,dx:30,dy:26,rate:1+n*.12,phase:k});
    if(j===3&&n>=6){o.surfaces.push({x:s.x-12,y:Math.min(306,y+105),w:ww+25,form,routeAlternate:true});o.hazards.push({type:"pendulum",x:s.x+ww/2,y:y-5,r:18,len:82,phase:k+n,rate:1.7})}
    if(j===steps-1)xiBonus(s.x+ww/2,y-28,"star");
   }
   x+=115;let end=ground(155);route.end=o.surfaces.at(-1);o.routes.push(route);xiBonus(end+45,G-28,"gem");
  }else{
   let w=440+n*36;let b=ground(w);
   let h1=G-85,h2=G-152;pf(b+62,h1,90,0,0,"branch");pf(b+210,h2,85,26,20,"crystal");
   o.hazards.push({type:n<4?"rocks":"crusher",x:b+Math.round(w*.55),y:35,w:62,h:100,r:n<4?20:undefined,phase:k*.8+n*.3});
   if(n>=7)o.hazards.push({type:"laser",x:b+75,y:G-56,w:w-150,h:10,phase:n*.4+k});
   xiBonus(b+100,h1-28,"moon");xiBonus(b+w-50,G-28,"gem");
  }
 }
}
function house(){
 let a=ground(400),hx=a+105,hy=G-106;
 o.houses.push({x:hx,y:hy,w:150,name:village[0],kind:n});
 o.surfaces.push({x:hx-12,y:hy,w:174,houseRoof:true});
 pf(hx+67,hy-79,105);
 bonus(hx+119,hy-107,"star");bonus(hx+32,hy-28,"moon");
 o.npcs.push({x:a+305,y:G-37,name:village[1],text:village[2],color:["#e1ac83","#c0b6d6","#b5c9a2","#b1c5db"][n%4]});
 o.trees.push({x:a+37,y:G,h:118,w:68,decor:true});
 bonus(a+359,G-28,"coin");
}
function crumble(x,y,w){
 o.surfaces.push({x,y,w,crumble:true,delay:Math.max(.50,1.53-n*.11),fallAt:null});
}
function grove(w){
 let a=ground(w),b=a+w*.40;
 o.trees.push({x:a+43,y:G,h:126,w:90,decor:true});
 let trunk={x:b-19,y:G-91,w:38,h:91,solid:true,tree:true};o.walls.push(trunk);o.surfaces.push(trunk);
 o.trees.push({x:b,y:G,h:175,w:126,decor:false});
 let tr=o.trees.at(-1);tr.style="oak";tr.branches=[{x:b-92,y:G-67,w:76},{x:b+13,y:G-144,w:104}];for(let br of tr.branches)o.surfaces.push({...br,treeBranch:true});
 bonus(b+65,G-172,"star");bonus(a+w-48,G-28,"coin");
}
function ridge(w){
 let a=ground(Math.round(w*.25),G,G-100),b=ground(Math.round(w*.38),G-100);ground(w-Math.round(w*.25)-Math.round(w*.38),G-100,G);
 pf(b+20,G-169,Math.max(75,Math.min(115,w*.23)));bonus(b+55,G-197,"moon");bonus(b+Math.min(120,w*.28),G-128,"star");
}
function brokenBridge(w,wind=false){
 ground(92);let a=x,gap=w-200; x+=gap;let b=ground(108);
 let count=Math.max(2,Math.ceil(gap/125));for(let i=0;i<count;i++){
 let width=Math.max(65,96-n*3-(i%3)*3),xx=a+(i+.5)*gap/count-width/2,y=G-(n>=7?[50,110,70,126][i%4]:[50,96,65][i%3]);
 crumble(xx,y,width);if(i===Math.floor(count/2))bonus(xx+width/2,y-28,"star");
 }
 if(wind)o.hazards.push({type:"wind",x:a-12,y:G-225,w:gap+24,h:280,phase:0,dir:n%2?1:-1});
 bonus(b+56,G-28,"coin");
 sign(a-47,"¡Tablas frágiles! Saltá rápido");
}
function hazard(w,type){
 let a;if(type==="wind"&&n===6){a=ground(Math.round(w*.30));let gap=x; x+=Math.round(w*.29);let land=ground(w-Math.round(w*.30)-Math.round(w*.29));pf(gap+18,G-64,72,0,0,"branch");pf(land-90,G-128,70,16,0,"branch");}else a=ground(w);let middle=a+w*.50;
 if(type==="crusher"){o.hazards.push({type,x:middle-37,y:35,w:74,h:112,phase:n*.41});if(w>520)o.hazards.push({type,x:a+w*.78-30,y:35,w:60,h:100,phase:1.9+n*.2});}
 if(type==="pendulum"){o.hazards.push({type,x:middle,y:48,r:23,len:252,phase:n*.53});}
 if(type==="rocks"){for(let i=0;i<3;i++)o.hazards.push({type,x:a+w*(.28+i*.23),y:35,r:23,phase:i*1.33+n*.4});}
 if(type==="laser"){o.hazards.push({type,x:a+w*.27,y:G-58,w:w*.50,h:12,phase:n*.61});}
 if(type==="wind"){o.hazards.push({type,x:a+w*.20,y:G-215,w:w*.60,h:240,phase:n*.33,dir:n%2?1:-1});}
 // Raised alternate route: enough height to evade a beam, but not every trap.
 pf(a+w*.12,G-85,80);if(type!=="crusher")pf(a+w*.67,G-125,86);
 bonus(a+w*.16+17,G-113,"star");bonus(a+w*.83,G-28,"gem");
 o.trees.push({x:a+35,y:G,h:100+n*5,w:70,decor:true});
}
const oldLengths=[3450,2760,3030,3686,4005,3535,5226,4387,3765,5905];
const targets=[3850,4300,4900,5500,6200,6900,7600,8300,9000,9900];
const paths=[[],["crumble","grove","ridge"],["grove","crumble","rocks"],["crusher","crumble","pendulum"],["rocks","crumble","pendulum","ridge"],["grove","crumble","rocks","ridge","wind"],["wind","crumble","pendulum","crumble"],["crusher","rocks","crumble","laser","pendulum","crusher"],["grove","laser","crumble","pendulum","wind","crusher","crumble","rocks"],["crusher","laser","pendulum","crumble","rocks","laser"]][n-1];
let cursor=0,remaining=targets[n-1]-oldLengths[n-1]-400;
function trail(count){
 while(count--&&cursor<paths.length){
  let type=paths[cursor],w=Math.round(remaining/(paths.length-cursor));remaining-=w;cursor++;
  if(cursor>1&&cursor%3===0){o.flags.push({x:x+22,active:false})}
  if(type==="grove")grove(w);else if(type==="ridge")ridge(w);else if(type==="crumble")brokenBridge(w);else if(type==="wind"&&n>=7)brokenBridge(w,true);else hazard(w,type);
 }
}

ground(270);item(52,G-28,"gem");item(115,G-28,"star");item(194,G-28,"coin");sign(140,"↑ Saltar / trepar · X disparar");const opening=[
 ["house","village","cross","secret","word","spring","rope"],
 ["house","rope","village","word","cross","secret","spring"],
 ["village","house","secret","cross","rope","word","spring"],
 ["house","word","spring","village","secret","rope","cross"],
 ["village","cross","rope","house","spring","secret","word"],
 ["house","secret","village","spring","cross","word","rope"],
 ["rope","house","village","cross","word","spring","secret"],
 ["cross","village","word","house","secret","spring","rope"],
 ["house","spring","secret","village","rope","cross","word"],
 ["village","word","rope","cross","house","secret","spring"]
 ][n-1];
 for(let part of opening){if(part==="house")house();else if(part==="village")villageZone();else if(part==="cross")crossing();else if(part==="secret")secretDoor();else challenge({word:2,spring:0,rope:1}[part]);}
switch(n){
case 1:hill();saws();mark();tunnel();arena(["snail"]);pit();branches();break;
case 2:tower("chime",225);trail(1);hill("chime");arena(["frog"]);mark();trail(2);spring("chime");pit();break;
case 3:arena(["snail"],true);trail(1);tunnel();arena(["frog"],true);mark();trail(2);branches();arena(["ghost"],true);break;
case 4:tower("lever",245,true);trail(1);saws(3);tunnel();mark();trail(1);tower("lever",255);bridge();trail(1);spring("lever",245);break;
case 5:hill();trail(1);arena(["frog","bat"]);trail(1);bridge();saws();trail(2);tunnel(true);expedition();villageZone(true);boss();break;
case 6:branches("kitten");trail(2);tunnel();arena(["spider","frog"]);mark();trail(2);tower("kitten",260);islands("kitten");trail(1);break;
case 7:islands("fragment");trail(1);bridge();arena(["bat","crystal"]);trail(1);mark();islands("fragment");trail(1);tower(null,240,true);bridge("fragment");trail(1);break;
case 8:arena(["crystal"],true);trail(2);tunnel();tower(null,245,true);trail(1);arena(["crystal"],true);mark();trail(2);saws(3);bridge();trail(1);arena(["crystal"],true);break;
case 9:tower("altar",250);trail(2);arena(["ghost","spider"]);tunnel();trail(2);mark();tower("altar",250,true);trail(2);islands();spring("altar",260);trail(2);break;
case 10:arena(["snail","ghost"]);trail(2);tunnel();saws(3);trail(1);bridge();mark();arena(["frog","crystal","bat"]);trail(2);tower(null,270);spring(null,265);trail(1);crossing(1);expedition();villageZone(true);boss();break}
if([2,4,7,8,9].includes(n))tunnel(true);if(n===8){denseMine();denseMine()}if(n>=7&&n<10)crossing(1);if(n!==5&&n!==10){expedition();villageZone(true)}let a=ground(220);item(a+58,G-28,"star");o.length=x;if(n===5&&o.mushroomZone){let m=o.mushroomZone,removed=o.hazards.filter(h=>h.type==="airSaw"&&h.x>=m.x-45&&h.x<=m.x+m.w+45);o.hazards=o.hazards.filter(h=>!removed.includes(h));let s=o.routes[0]?.steps[1];if(s){let h=removed[0]||{type:"airSaw"};Object.assign(h,{x:s.x+s.w/2,y:s.y-40,r:24,dx:0,dy:62,rate:1.7,phase:0,relocated:true});o.hazards.push(h)}}for(let h of o.hazards){if(h.type==="airSaw"&&h.rail){h.dy=Math.max(100,h.dy||0);h.y=G-115;}}for(let a of o.items.filter(a=>a.type==="moon")){if(n!==1&&n!==3)continue;let press=o.hazards.find(h=>h.type==="crusher"&&Math.abs(h.x-a.x)<160);if(!press||a.y>G-140)continue;let xx=a.x<press.x?press.x-115:press.x+press.w+35;a.x=xx+35;a.y=G-143;let platform={x:xx,y:G-115,w:70,form:"gear",disabled:true};o.surfaces.push(platform);let lever={x:xx+35,y:G-28,type:"lever",id:"v22-moon-"+a.id,got:false,mechanism:o.mechanisms.length};o.items.push(lever);o.mechanisms.push({lever,platform,gate:{x:xx+80,w:0,disabled:true},active:false,liftOnly:true});}for(let pipe of o.pipes){let b={x:pipe.x-25,y:G-52,w:50,h:52,solid:true,pipe:true};o.walls.push(b);o.surfaces.push(b);pipe.surface=b;if(!pipe.secret)o.secrets.push({kind:"pipe",x:pipe.x,y:G-52,id:"bonus-"+n+"-"+pipe.x,key:"bonus-"+n+"-"+pipe.x,bonus:true,returnX:pipe.x,returnY:G-90});}for(let s of o.secrets)if(s.kind==="pipe")s.returnY=G-52-38;
 // Increase foreground vegetation on genuinely flat safe ground, with climbable branches.
 let flat=o.surfaces.filter(s=>s.ground&&s.y===G&&s.y2===G&&s.w>=380);
 for(let i=0;i<flat.length;i++){let s=flat[i];if(i% (n===8?1:2)!==0)continue;let tx=s.x+s.w*.32;if(o.walls.some(w=>Math.abs(w.x+w.w/2-tx)<150+w.w/2)||o.surfaces.some(p=>!p.ground&&!p.treeBranch&&Math.abs(p.x+p.w/2-tx)<90+p.w/2&&p.y>G-260)||o.pads.some(p=>Math.abs(p+34-tx)<150)||o.mechanisms.some(m=>Math.abs(m.lever.x-tx)<180)||o.mazes.some(m=>tx>m.x-100&&tx<m.x+m.w+100)||o.houses.some(h=>Math.abs(h.x+h.w/2-tx)<125)||o.trees.some(t=>Math.abs(t.x-tx)<125)||o.doors.some(d=>Math.abs(d.x-tx)<100))continue;let h=180+(i%3)*35,w=142;let tr={x:tx,y:G,h,w,style:["oak","sakura","willow","fruit","crystal"][i%5],decor:false,foreground:true,branches:[]};for(let k=0;k<3;k++){let br={x:tx+(k%2?6:-70),y:G-h*(.28+k*.27),w:67};tr.branches.push(br);o.surfaces.push({...br,treeBranch:true})}o.trees.push(tr)}
 // Signs are decorative only. Prevent nearby tree branches from visually impersonating sign tops.
 for(let s of o.signs)s.decorative=true;
 for(let [i,h] of o.hazards.entries()){
 if(n===4&&h.type==="airSaw"&&!h.rail){h.r=27;h.dy=Math.max(95,h.dy||0);h.dx=Math.max(40,h.dx||0);h.rate=1.8;}if(h.type==="airSaw"&&!h.dungeonSaw&&!h.relocated&&!h.rail&&o.surfaces.some(s=>s.ground&&s.y===G&&s.y2===G&&h.x>s.x+35&&h.x<s.x+s.w-35)&&h.y<G-75){h.y=G-100;h.dy=82;h.r=Math.max(h.r,21);h.rail=true;}if(h.type==="crusher"){h.y=-160;h.h=390;h.overhead=true;h.w=Math.max(68,h.w);}
 if(h.type==="airSaw"&&!h.dungeonSaw&&!h.relocated&&!h.rail){let tr=o.trees.find(tr=>Math.abs(tr.x-h.x)<tr.w*.55&&h.y>G-tr.h-20);if(tr){h.type="thornPod";h.r=Math.max(15,h.r||16);h.dx=0;h.dy=27;h.rate=1.6;}}
if(h.type==="pendulum"&&n===7){h.type="airSaw";h.y=Math.max(120,Math.min(250,h.y+h.len*.65));h.dx=65;h.dy=60;h.r=23;h.rate=1.5;}if(h.type==="pendulum"&&n>=5)h.spiked=true;if(h.type==="pendulum"&&n>=3&&(i%3===0||n===4&&i%2===0))h.full=true;if(h.type==="wind"){h.dir=-1;h.force=n===6?145:n===7?160:170;h.strong=true}}
 let winds=o.hazards.filter(h=>h.type==="wind");for(let w of winds)o.signs.push({x:w.x-45,text:"Alas · C para equipar|Esperá que afloje el viento",wings:true});o.hazards=o.hazards.filter(h=>h.type==="wind"||!winds.some(w=>h.x+(h.w||h.r||0)>w.x-80&&h.x-(h.r||0)<w.x+w.w+80));for(let h of o.hazards)if(h.type==="thorns")h.active=true;
 const limit=n<=3?1:n<=6?2:3;let candidates=o.flags.filter(f=>o.surfaces.some(s=>s.ground&&s.y===G&&s.y2===G&&f.x>=s.x+15&&f.x<=s.x+s.w-15));let chosen=[];for(let i=1;i<=limit;i++){let target=o.length*i/(limit+1),options=candidates.filter(f=>!chosen.includes(f));if(options.length)chosen.push(options.sort((a,b)=>Math.abs(a.x-target)-Math.abs(b.x-target))[0]);}o.flags=chosen.sort((a,b)=>a.x-b.x);for(let i=0;i<o.npcs.length;i++){let a=o.npcs[i];a.text=lore[i%lore.length];let firstSecret=o.secrets[0],clueNPC=o.npcs.filter(a=>a.x<firstSecret.x).sort((a,b)=>b.x-a.x)[0];if(a===clueNPC)a.text=n===6?"Cuando el bosque se oscureció, vi tres destellos perderse bajo nuestros pies. No todas las profundidades guardan el mismo destino.":o.secretHint;a.homeX=a.x;a.activity=["garden","sweep","read","carry","water","wander","repair","rest"][i%8];a.phase=i*.91+n*.6;a.range=a.activity==="wander"?25:a.activity==="carry"?14:0}for(let i=0;i<o.trees.length;i++){let tr=o.trees[i];if(!tr.style)tr.style=["oak","sakura","pine","willow","fruit","twisted","crystal"][(i+n)%7]}return o}
export function activeSurface(s,t){return !s.disabled&&(!s.crumble||s.fallAt===null||t<s.fallAt)}
export function pos(s,t){let q=(1-Math.cos(t*(s.rate||1.65)))/2;return {...s,x:s.x+(s.dx||0)*q,y:s.y+(s.dy||0)*q,source:s}}
export function hazardState(h,t){
 let phase=t+(h.phase||0);if(h.type==="hairball"){let q=phase%7.2,elapsed=Math.max(0,q-1.25),x=h.startX+elapsed*125+elapsed*elapsed*14,y=G-100+100*Math.max(0,Math.min(1,(x-h.slopeX)/h.slopeW))-h.r;return {...h,x,y,active:q>=1.25&&x<h.endX,warn:q<1.25,show:q>=1.25&&x<h.endX,spin:elapsed*4};}
 if(h.type==="crusher"){let q=(phase*1.5)%4.8,down=q<1.65?0:q<2.0?(q-1.65)/.35:q<2.65?1:q<3.45?1-(q-2.65)/.8:0;return {...h,y:h.overhead?-h.h+88+down*(G-88):h.y+down*(G-h.h-h.y),active:true,warn:q>=.85&&q<1.65,down}}
 if(h.type==="rocks"){let q=phase%4.4;return {...h,y:q<1.4?h.y:h.y+Math.min(G-h.r-h.y,(q-1.4)**2*680),active:q>=1.4&&q<2.35,warn:q>=.65&&q<1.4,show:q<2.55}}
 if(h.type==="airSaw"||h.type==="thornPod")return {...h,x:h.x+Math.sin(phase*(h.rate||1.8))*(h.dx||0),y:h.y+Math.cos(phase*(h.rate||1.8))*(h.dy||0),active:true};
 if(h.type==="pendulum"){let a=h.full?phase*(h.rate||1.65):Math.sin(phase*(h.rate||1.65))*.86;return {...h,anchorX:h.x,anchorY:h.y,x:h.x+Math.sin(a)*h.len,y:h.y+Math.cos(a)*h.len,active:true}}
 if(h.type==="laser"){let q=phase%4.3;return {...h,active:q>=1.15&&q<2.45,warn:q>=.55&&q<1.15}}
 if(h.type==="wind"){let q=phase%5;return {...h,active:q>=1.1&&q<3.9,warn:q>=.55&&q<1.1}}
 return h
}
export function height(s,x){return s.y2===undefined?s.y:s.y+(s.y2-s.y)*Math.max(0,Math.min(1,(x-s.x)/s.w))}
