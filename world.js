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
let o={surfaces:[],walls:[],ladders:[],pads:[],saws:[],items:[],enemies:[],flags:[],signs:[],length:0},x=0,order=0;
const ground=(w,y=G,y2=y)=>{let a=x;o.surfaces.push({x:a,w,y,y2,ground:true});x+=w;return a};
const pf=(x,y,w,dx=0,dy=0)=>o.surfaces.push({x,y,w,dx,dy});
const wall=(x,y,w,h)=>{let b={x,y,w,h,solid:true};o.walls.push(b);o.surfaces.push(b)};
const item=(x,y,type)=>{if(type)o.items.push({x,y,type,id:o.items.length,order:type==="altar"?order++:0,got:false})};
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
ground(270);item(52,G-28,"gem");item(115,G-28,"star");item(194,G-28,"coin");sign(140,"↑ Saltar / trepar · X disparar");
switch(n){
case 1:hill();saws();mark();tunnel();arena(["snail"]);pit();branches();break;
case 2:tower("chime",225);hill("chime");arena(["frog"]);mark();spring("chime");pit();break;
case 3:arena(["snail"],true);tunnel();arena(["frog"],true);mark();branches();arena(["ghost"],true);break;
case 4:tower("lever",245,true);saws(3);tunnel();mark();tower("lever",255);bridge();spring("lever",245);break;
case 5:hill();arena(["frog","bat"]);bridge();saws();boss();break;
case 6:branches("kitten");tunnel();arena(["spider","frog"]);mark();tower("kitten",260);islands("kitten");break;
case 7:islands("fragment");bridge();arena(["bat","crystal"]);mark();islands("fragment");tower(null,240,true);bridge("fragment");break;
case 8:arena(["crystal"],true);tunnel();tower(null,245,true);arena(["crystal"],true);mark();saws(3);bridge();arena(["crystal"],true);break;
case 9:tower("altar",250);arena(["ghost","spider"]);tunnel();mark();tower("altar",250,true);islands();spring("altar",260);break;
case 10:arena(["snail","ghost"]);tunnel();saws(3);bridge();mark();arena(["frog","crystal","bat"]);tower(null,270);spring(null,265);boss();break}
let a=ground(220);item(a+58,G-28,"star");o.length=x;return o}
export function pos(s,t){let q=(1-Math.cos(t*.73))/2;return {...s,x:s.x+(s.dx||0)*q,y:s.y+(s.dy||0)*q,source:s}}
export function height(s,x){return s.y2===undefined?s.y:s.y+(s.y2-s.y)*Math.max(0,Math.min(1,(x-s.x)/s.w))}
