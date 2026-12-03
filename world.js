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
export const levels=[
["Jardín de los recuerdos","#f3c8df","#fff0d7","#b5d0a7","🌷","Recuperá al menos cuatro estrellas. Todas desbloquean al mago.","star",4],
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
let o={surfaces:[],walls:[],ladders:[],pads:[],saws:[],items:[],enemies:[],flags:[],signs:[],houses:[],npcs:[],trees:[],hazards:[],routes:[],decorations:[],length:0},x=0,order=0,oldId=0,newId=0,ixId=0,xId=0;
const ground=(w,y=G,y2=y)=>{let a=x;o.surfaces.push({x:a,w,y,y2,ground:true});x+=w;return a};
const pf=(x,y,w,dx=0,dy=0,form)=>o.surfaces.push({x,y,w,dx,dy,form});
const wall=(x,y,w,h)=>{let b={x,y,w,h,solid:true};o.walls.push(b);o.surfaces.push(b)};
const item=(x,y,type)=>{if(type)o.items.push({x,y,type,id:oldId++,order:type==="altar"?order++:0,got:false})};
const sign=(x,text)=>{if(n<=2)o.signs.push({x,text})};
const foe=(type,x,required=false,y=G-36)=>{let boss=type==="boss",h=boss?88:type==="crystal"?54:type==="bat"?32:36,hp=boss?(n===5?18:34):type==="crystal"?5:2+Math.floor(n/3)+(required?1:0);o.enemies.push({type,x,y:boss||type==="crystal"?G-h:y,w:boss?94:40,h,hp,max:hp,min:x-(boss?105:80),maxX:x+(boss?180:80),dir:1,required,hit:0,fire:2,drop:5,baseY:y})};
function hill(obj){let a=ground(150,G,G-100),b=ground(175,G-100);ground(150,G-100,G);ground(75);pf(b+20,G-170,120);item(b+65,G-198,"star");item(b+110,G-198,obj||"moon");item(b+140,G-128,"coin")}
function tunnel(){let a=ground(465);wall(a+115,G-215,220,150);pf(a+22,G-75,85);pf(a+22,G-150,85);pf(a+24,G-215,90);item(a+195,G-28,"star");item(a+270,G-28,"coin");item(a+215,G-243,"moon");sign(a+70,"Pasadizo: explorá arriba y abajo")}
function tower(obj,h=235,lift=false){let a=ground(390),b=a+145,y=G-h;wall(b,y,105,h);pf(b-32,y,170);if(lift)pf(b-125,G-15,110,0,y-G+15);else o.ladders.push({x:b-18,top:y});o.ladders.push({x:b+123,top:y});item(b+25,y-28,"star");item(b+76,y-28,obj||"moon");item(a+42,G-28,"coin");sign(a+60,"Mantené ↑ para trepar")}
function spring(obj,h=230){let a=ground(430),b=a+165;wall(b,G-h,105,h);o.pads.push(a+65,a+300);item(b+25,G-h-28,"star");item(b+77,G-h-28,obj||"moon");item(a+30,G-28,"coin");sign(a+60,"Trampolín: pisalo y avanzá")}
function saws(c=2){let a=ground(c*155+145);for(let i=0;i<c;i++)o.saws.push({x:a+92+i*155,y:G-20,amp:n>2?20+n*2:0});item(a+165,G-28,"coin");item(x-40,G-28,"star");sign(a+60,"¡Serruchos! Saltá a tiempo")}
function pit(g=140){ground(120);x+=g;let a=ground(145);item(a+70,G-28,"star")}
function bridge(obj){ground(150);let b=x;x+=550+n*9;let c=ground(175);pf(b-35,G-23,115,c-b-45);item(c+45,G-28,"star");item(c+118,G-28,obj||"moon");sign(b-75,"Esperá el puente móvil")}
function branches(obj){let a=ground(590);[76,147,217,282].forEach((h,i)=>pf(a+25+i*140,G-h,112));item(a+215,G-175,"star");item(a+500,G-310,obj||"moon");foe("spider",a+320,false,G-150);item(a+510,G-28,"coin")}
function islands(obj){ground(120);let a=x;pf(a+35,G-77,115);pf(a+183,G-155,115);pf(a+344,G-84,117);x+=570;let b=ground(180);item(a+240,G-183,"star");item(a+400,G-112,obj||"moon");foe("bat",a+245,false,G-230);item(b+75,G-28,"coin")}
function arena(types,required=false){let a=ground(260+types.length*235);item(a+30,G-28,"gem");types.forEach((type,i)=>{let b=a+165+i*235;foe(type,b,required,type==="bat"?G-150:G-36);pf(b+65,G-90,95)});item(x-55,G-28,"star");item(x-110,G-28,"coin");if(n>=3)item(a+75,G-28,"heart")}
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
 [[82,280,125],[84,210,118],[100,268,132]],
 [[105,265,103],[116,174,86],[115,232,93],[104,295,100]],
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
  if(variant===1){y=Math.min(305,Math.max(55,y+(k%2?15:-12)));gap=Math.max(70,gap-8);}
  x+=gap;let left=x,form=["petal","cloud","branch","gear","lily","branch","cloud","crystal","moon","castle"][n-1];
  let moving=n>=3&&k===1&&n<7||n>=7&&k===2;
  let brittle=n>=4&&k===3||n>=8&&k===4;
  let surface={x:left,y,w:width,form,route:true,dx:moving?(n>=6?36:22):0,dy:moving?(n>=6?35:24):0};
  if(brittle)Object.assign(surface,{crumble:true,delay:n>=8?.78:1.15,fallAt:null});
  o.surfaces.push(surface);route.steps.push(surface);x+=width;
  // Stable rewards only, never on the moving or falling platform.
  if(k===0)extra(left+width/2,y-28,"moon");
  if(k===layout.length-1)extra(left+width/2,y-28,"star");
  if(n>=5&&k===2){let hx=left+width+48;o.hazards.push({type:"pendulum",x:hx,y:20,r:n>=8?19:17,len:Math.min(245,y+25),phase:n*.7+variant});}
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
 o.surfaces.push({x,y,w,crumble:true,delay:Math.max(.55,1.65-n*.11),fallAt:null});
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
 let a=ground(w),middle=a+w*.50;
 if(type==="crusher"){o.hazards.push({type,x:middle-37,y:35,w:74,h:112,phase:n*.41});if(w>520)o.hazards.push({type,x:a+w*.78-30,y:35,w:60,h:100,phase:1.9+n*.2});}
 if(type==="pendulum"){o.hazards.push({type,x:middle,y:48,r:23,len:252,phase:n*.53});}
 if(type==="rocks"){for(let i=0;i<(n>=8?3:2);i++)o.hazards.push({type,x:a+w*(.28+i*.23),y:35,r:23,phase:i*1.33+n*.4});}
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

ground(270);item(52,G-28,"gem");item(115,G-28,"star");item(194,G-28,"coin");sign(140,"↑ Saltar / trepar · X disparar");house();villageZone();crossing();
switch(n){
case 1:hill();saws();mark();tunnel();arena(["snail"]);pit();branches();break;
case 2:tower("chime",225);trail(1);hill("chime");arena(["frog"]);mark();trail(2);spring("chime");pit();break;
case 3:arena(["snail"],true);trail(1);tunnel();arena(["frog"],true);mark();trail(2);branches();arena(["ghost"],true);break;
case 4:tower("lever",245,true);trail(1);saws(3);tunnel();mark();trail(1);tower("lever",255);bridge();trail(1);spring("lever",245);break;
case 5:hill();trail(1);arena(["frog","bat"]);trail(1);bridge();saws();trail(2);villageZone(true);boss();break;
case 6:branches("kitten");trail(2);tunnel();arena(["spider","frog"]);mark();trail(2);tower("kitten",260);islands("kitten");trail(1);break;
case 7:islands("fragment");trail(1);bridge();arena(["bat","crystal"]);trail(1);mark();islands("fragment");trail(1);tower(null,240,true);bridge("fragment");trail(1);break;
case 8:arena(["crystal"],true);trail(2);tunnel();tower(null,245,true);trail(1);arena(["crystal"],true);mark();trail(2);saws(3);bridge();trail(1);arena(["crystal"],true);break;
case 9:tower("altar",250);trail(2);arena(["ghost","spider"]);tunnel();trail(2);mark();tower("altar",250,true);trail(2);islands();spring("altar",260);trail(2);break;
case 10:arena(["snail","ghost"]);trail(2);tunnel();saws(3);trail(1);bridge();mark();arena(["frog","crystal","bat"]);trail(2);tower(null,270);spring(null,265);trail(1);crossing(1);villageZone(true);boss();break}
if(n>=7&&n<10)crossing(1);if(n!==5&&n!==10)villageZone(true);let a=ground(220);item(a+58,G-28,"star");o.length=x;for(let i=0;i<o.trees.length;i++){let tr=o.trees[i];if(!tr.style)tr.style=["oak","sakura","pine","willow","fruit","twisted","crystal"][(i+n)%7]}return o}
export function activeSurface(s,t){return !s.crumble||s.fallAt===null||t<s.fallAt}
export function pos(s,t){let q=(1-Math.cos(t*.73))/2;return {...s,x:s.x+(s.dx||0)*q,y:s.y+(s.dy||0)*q,source:s}}
export function hazardState(h,t){
 let phase=t+(h.phase||0);
 if(h.type==="crusher"){let q=phase%4.8,down=q<1.65?0:q<2.0?(q-1.65)/.35:q<2.65?1:q<3.45?1-(q-2.65)/.8:0;return {...h,y:h.y+down*(G-h.h-h.y),active:q>=1.65&&q<3.45,warn:q>=.85&&q<1.65,down}}
 if(h.type==="rocks"){let q=phase%4.4;return {...h,y:q<1.4?h.y:h.y+Math.min(G-h.r-h.y,(q-1.4)**2*370),active:q>=1.4&&q<2.55,warn:q>=.65&&q<1.4,show:q<2.55}}
 if(h.type==="pendulum"){let a=Math.sin(phase*1.65)*.86;return {...h,anchorX:h.x,anchorY:h.y,x:h.x+Math.sin(a)*h.len,y:h.y+Math.cos(a)*h.len,active:true}}
 if(h.type==="laser"){let q=phase%4.3;return {...h,active:q>=1.15&&q<2.45,warn:q>=.55&&q<1.15}}
 if(h.type==="wind"){let q=phase%5;return {...h,active:q>=1.3&&q<3.3,warn:q>=.8&&q<1.3}}
 return h
}
export function height(s,x){return s.y2===undefined?s.y:s.y+(s.y2-s.y)*Math.max(0,Math.min(1,(x-s.x)/s.w))}
