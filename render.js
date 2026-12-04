import {W,H,G,levels,pos,height,hazardState} from "./world.js";
export function portrait(s){let extra=(s.family==="mage"||s.second==="mage")?'<path d="M18 32 L35 2 L62 32Z" fill="'+s.color+'"/><ellipse cx="40" cy="32" rx="29" ry="5" fill="'+s.color+'"/>':s.family==="wing"?'<ellipse cx="40" cy="10" rx="13" ry="4" fill="none" stroke="#d2ac55" stroke-width="3"/>':s.family==="guard"?'<rect x="20" y="23" width="40" height="9" rx="4" fill="'+s.color+'"/>':"";return '<svg viewBox="0 0 80 80"><rect width="80" height="80" rx="13" fill="#efe2f6"/>'+((s.family==="wing"||s.second==="wing")?'<ellipse cx="13" cy="50" rx="12" ry="21" fill="'+s.color+'"/><ellipse cx="67" cy="50" rx="12" ry="21" fill="'+s.color+'"/>':"")+'<ellipse cx="40" cy="67" rx="20" ry="12" fill="'+s.fur+'" stroke="#65536e"/><path d="M17 36 L19 15 L32 28 L49 28 L62 15 L64 36Z" fill="'+s.mark+'" stroke="#65536e" stroke-width="2"/><ellipse cx="40" cy="44" rx="27" ry="21" fill="'+s.fur+'" stroke="#65536e" stroke-width="2"/><ellipse cx="29" cy="34" rx="10" ry="5" fill="'+s.mark+'"/><ellipse cx="53" cy="34" rx="8" ry="5" fill="'+s.mark+'"/><ellipse cx="29" cy="44" rx="3" ry="4" fill="#66546e"/><ellipse cx="51" cy="44" rx="3" ry="4" fill="#66546e"/><ellipse cx="22" cy="52" rx="5" ry="3" fill="#e9a8be"/><ellipse cx="58" cy="52" rx="5" ry="3" fill="#e9a8be"/><path d="M33 52 Q37 58 40 52 Q43 58 47 52" fill="none" stroke="#b47591" stroke-width="2"/>'+extra+'</svg>'}
export function render(c,s){
const {o,p,t,cam,n,skin,rank,perk,ready,shots,bad,paused,shop,cinema,injury,keys}=s,th=levels[n-1];
function rect(x,y,w,h,r,fill,edge){if(w<=0||h<=0)return;c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=1.6;c.stroke()}}
function oval(x,y,rx,ry,fill,edge){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=1.6;c.stroke()}}
function poly(a,fill,edge){c.beginPath();a.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=2;c.stroke()}}
function line(x,y,X,Y,col,w=2){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=w;c.lineCap="round";c.stroke()}
function txt(v,x,y,z=14,col="#543f69",b=false){c.save();const headline=b&&z>=18;c.font=(headline?"800 ":"700 ")+z+"px "+(headline?'"Baloo 2", "Arial Rounded MT Bold", sans-serif':'"Quicksand", "Arial Rounded MT Bold", sans-serif');c.textAlign="center";c.fillStyle=col;if(headline){c.shadowColor="#39244e88";c.shadowOffsetY=2;c.shadowBlur=1;c.lineJoin="round";c.strokeStyle="#39244e33";c.lineWidth=1.2;c.strokeText(v,x,y);}c.fillText(v,x,y);c.restore()}
function star(x,y,r,fill="#ffd15f"){poly(Array.from({length:10},(_,i)=>{let q=i%2?r*.46:r,z=i*Math.PI/5-Math.PI/2;return[x+Math.cos(z)*q,y+Math.sin(z)*q]}),fill,"#ad7a32")}
if(p.secretRoom){let r=p.secretRoom;if(r.maze){let m=r.maze;c.fillStyle="#514064";c.fillRect(0,0,W,H);rect(m.x0,m.y0,m.cols*m.cell,m.rows*m.cell,8,"#e5d6b9");for(let w of m.walls){rect(w.x,w.y,w.w,w.h,2,"#527c70","#35594f");line(w.x+1,w.y+1,w.x+w.w-1,w.y+1,"#a5c799",2);}for(let y=0;y<m.rows;y++)for(let x=0;x<m.cols;x++){if((x*11+y*7)%9===0)oval(m.x0+(x+.5)*m.cell,m.y0+(y+.5)*m.cell+8,3,2,"#c3b29a");}for(let a of m.prizes)if(!a.got)star(a.x,a.y,12,"#ffdb83");rect(m.end.x-17,m.end.y-17,34,34,6,"#9bc9a6","#4a795c");txt("E",m.end.x,m.end.y+5,15,"#385c48",true);c.save();c.translate(r.x,r.y);c.scale(r.face||1,1);oval(-13,7,6,5,skin.mark);poly([[-14,-4],[-12,-17],[-3,-8],[4,-8],[13,-17],[14,-4]],skin.mark,"#65566f");oval(0,0,15,12,skin.fur,"#65566f");oval(-5,-1,2,3,"#413447");oval(5,-1,2,3,"#413447");if(skin.family==="mage"||skin.second==="mage"){poly([[-12,-10],[-3,-25],[10,-10]],skin.color,"#60417b");oval(0,-10,15,3,skin.color)}if(skin.family==="wing"||skin.second==="wing"){oval(-17,6,8,5,skin.color);oval(17,6,8,5,skin.color)}c.restore();txt("Laberinto de tesoros · "+m.prizes.filter(a=>a.got).length+"/"+m.prizes.length+" estrellas",W/2,29,19,"#fff1d5",true);txt("Flechas para explorar · E en la salida",W/2,429,14,"#fff1d5",true);return;}let gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,"#3f345d");gr.addColorStop(1,"#80669d");c.fillStyle=gr;c.fillRect(0,0,W,H);for(let i=0;i<22;i++){let x=(i*137+r.age*(4+i%3))%W,y=45+(i*79)%240+Math.sin(r.age*.7+i)*7;c.save();c.globalAlpha=.35+.65*(.5+.5*Math.sin(r.age*2+i*1.7));star(x,y,2+i%3,"#f7dfa0");c.restore()}rect(0,306,W,134,0,"#62547b");rect(0,306,W,12,2,"#b2a0cd");for(let i=0;i<8;i++)poly([[i*140,306],[i*140+22,270],[i*140+42,306]],"#a28abf","#65527d");rect(726,218,70,88,15,"#342943","#c4a7dd");txt("E · Regresar",761,207,13,"#fff0d5",true);{for(let b of r.blocks){rect(b.x,b.y,b.w,b.h,5,"#9b83b6","#624d81");for(let yy=b.y+15;yy<b.y+b.h;yy+=22)line(b.x,yy,b.x+b.w,yy,"#77648e",2)}}if(r.secret.bonus){[280,475,700].forEach((x,i)=>{if(!r.stars[i])star(x,258,14,"#ffe19a")})}else if(r.guard>0){let gx=650+Math.sin(r.age*1.5)*55;oval(gx,285,22,21,"#9675b6","#513e70");poly([[gx-20,280],[gx-17,250],[gx-4,267],[gx+17,250],[gx+21,280]],"#9b7abe","#513e70");oval(gx-7,281,3,4,"#fff1ba");oval(gx+7,281,3,4,"#fff1ba");txt("♥".repeat(r.guard),gx,240,14,"#ffe1a0",true);txt("X · Atacar / saltar encima",gx,222,12,"#fff1d5",true)}for(let b of r.bolts){oval(b.x,b.y,10,5,"#ffe2a1","#a77bbb");star(b.x,b.y,6,"#fff1c8")}if(!r.got&&r.guard<=0){oval(700,254,23,19,"#f9dc8050");c.save();c.translate(700,251);c.scale(.53,.53);c.rotate(-.65);if(r.secret.bonus){star(0,0,24,"#f6d78a");star(20,10,11,"#fff2bc")}else{line(-8,0,29,0,"#88602c",13);line(-8,0,29,0,"#f8cc63",8);rect(17,0,8,13,2,"#f8cc63","#88602c");rect(28,0,7,9,2,"#f8cc63","#88602c");oval(-19,0,16,16,"#eeb950","#88602c");oval(-19,0,7,7,"#65517e","#88602c");}c.restore();if(n<=3&&(r.age<6||Math.abs(r.x-700)<100)){rect(590,183,220,32,8,"#fff5db","#b99b65");txt(r.secret.bonus?"E · Recoger tesoro":"E · Recoger llave",700,204,16,"#674927",true)}}else if(r.got){txt(r.secret.bonus?"Tesoro obtenido ✓":"Llave obtenida ✓",700,203,15,"#ffedaf",true)}c.save();c.translate(r.x,r.y+20);c.scale(r.face||1,1);if(p.immune)c.globalAlpha=.8;if(p.shield||p.barrier)oval(0,0,p.barrier?40:32,p.barrier?40:32,"#a2e1ed55","#418da6");if(skin.family==="wing"||skin.second==="wing"){oval(-24,-5,22+rank*3,12,skin.color,"#769bc2");oval(24,-5,22+rank*3,12,skin.color,"#769bc2")}if(["mage","guard"].includes(skin.family)||["mage","guard"].includes(skin.second))poly([[-7,2],[-26,25],[18,22],[8,2]],skin.color,"#624a77");line(-13,10,-28,1,skin.mark,8);oval(0,9,15,12,skin.fur,"#65566f");let step=r.ground&&(keys.left||keys.right)?Math.sin(r.age*22)*3:0;oval(-9,17+step,6,4,skin.fur,"#65566f");oval(10,17-step,6,4,skin.fur,"#65566f");poly([[-20,-6],[-17,-24],[-4,-14],[8,-14],[18,-24],[21,-6]],skin.mark,"#65566f");poly([[-15,-19],[-7,-11],[-15,-8]],"#e8a7bd");poly([[16,-19],[8,-11],[17,-8]],"#e8a7bd");oval(0,-4,20,15,skin.fur,"#65566f");oval(-9,-12,9,4,skin.mark);oval(12,-11,7,4,skin.mark);let eye=["night","moon"].includes(skin.id)?"#ffe8b5":"#413447";oval(-7,-5,2.6,3.5,eye);oval(9,-5,2.6,3.5,eye);oval(-13,1,4,2.4,"#eea9bd");oval(14,1,4,2.4,"#eea9bd");txt("ω",1,6,10,"#b37390");if(skin.family==="mage"||skin.second==="mage"){poly([[-16,-17],[-5,-43-rank*2],[14,-17]],skin.color,"#60417b");oval(-1,-17,23,4,skin.color,"#60417b");star(-4,-28,4+rank)}if(skin.family==="guard"||skin.second==="guard"){rect(-15,-19,30,8,3,skin.color,"#4f6c83");star(0,-18,4+rank)}if(skin.family==="wing"||skin.second==="wing")oval(0,-29,12+rank,3,"#ffedab","#c5a457");if(skin.family==="tiger"){line(-16,-8,-10,-6,skin.mark,3);line(16,-8,10,-6,skin.mark,3)}if(skin.second){star(-13,11,5,"#ffebad");star(13,11,5,"#ffebad")}if(rank>=2)star(0,10,4+rank);if(perk)star(-28,-22,4);if(p.letter){rect(12,2,24,24,4,"#e0c8f0","#806399");txt(p.letter.letter.letter,24,20,17,"#65497c",true)}c.restore();txt(r.secret.bonus?"El escondite del relojero":"Cámara olvidada",W/2,38,22,"#fff0d5",true);return;}
let gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,th[1]);gr.addColorStop(1,th[2]);c.fillStyle=gr;c.fillRect(0,0,W,H);oval(790,65,40,40,"#fff1bc");
for(let i=-2;i<12;i++)oval(i*240-(cam*.12)%240,371,200,150+i%3*18,th[3]);
for(let i=-2;i<9;i++){let x=i*175-(cam*.26)%175;if([3,6,9].includes(n)){rect(x-9,115,18,240,5,"#78675988");oval(x+Math.sin(t*.85+i)*9,127,48,73,"#62917e99");oval(x-24+Math.sin(t*.85+i)*7,160,33,49,"#a1c7a899")}else if(n===4||n===8)poly([[x-110,350],[x,65+i%3*28],[x+125,350]],"#8c7db377");else if(n===10){rect(x,115+i%3*29,110,240,4,"#8c71a8aa");for(let j=0;j<3;j++)rect(x+j*39,104+i%3*29,24,22,2,"#8c71a8aa");rect(x+40,165+i%3*29,26,53,8,"#604c8177")}else if(n===7)oval(x,200+i%3*43,69,20,"#fff8f2aa");else if(n===5)oval(x,310,80,22,"#81bece99")}
for(let i=0;i<6;i++){let x=((i*230+70+t*7-(cam*.04)%230)%1380+1380)%1380-100,y=44+i%3*25+Math.sin(t*.4+i)*4;oval(x-25,y+8,32,16,"#fffaf0bb");oval(x,y,29,22,"#fffaf0cc");oval(x+26,y+8,29,16,"#fffaf0bb")}
c.save();c.translate(-cam,0);let visible=(x,w=100)=>x+w>=cam-100&&x<=cam+W+100;
for(let tr of o.trees){
 if(!visible(tr.x-tr.w/2-35,tr.w+70))continue;
 let {x,y,h,w,style}=tr,edge="#725b69";let sway=Math.sin(t*1.15+tr.x*.015)*Math.min(7,h*.035);
 const palettes={oak:["#88b99a","#aad0ab","#618f79"],sakura:["#e8b3cd","#f5d3e2","#b980aa"],pine:["#80ab99","#a5c5ad","#5f887f"],willow:["#a7c6ab","#c2dcb2","#80a88f"],fruit:["#a6c38e","#c7d8a2","#789a72"],twisted:["#a18ab8","#c4afd6","#7e6897"],crystal:["#b5a1db","#d8c9f0","#8875b7"]};
 let [leaf,light,dark]=palettes[style]||palettes.oak,bark=style==="twisted"?"#937a9c":"#99725c",shift=style==="twisted"?w*.15:style==="willow"?-w*.10:0;
 // Separate crown from the trunk, and keep the climbing limbs in front of foliage.
 c.save();c.translate(sway,0);if(style==="pine"){
  for(let k=0;k<3;k++){let cy=y-h*(.86-k*.18),r=w*(.26+k*.1);poly([[x,cy-h*.20],[x+r,cy+h*.14],[x+r*.5,cy+h*.12],[x,cy+h*.17],[x-r*.5,cy+h*.12],[x-r,cy+h*.14]],k%2?leaf:light,dark)}
 }else if(style==="crystal"){
  for(let k=0;k<5;k++){let cx=x+(k-2)*w*.15,cy=y-h*(.83+((k%2)*.08));poly([[cx,cy-h*.19],[cx+w*.16,cy],[cx+w*.07,cy+h*.17],[cx-w*.10,cy+h*.12],[cx-w*.14,cy]],k%2?light:leaf,dark);line(cx,cy-h*.12,cx,cy+h*.08,"#f7e9ff",2)}
 }else if(style==="willow"){
  oval(x+shift,y-h*.84,w*.44,h*.18,leaf,dark);
  for(let k=0;k<7;k++){let cx=x+shift+(k-3)*w*.12;line(cx,y-h*.82,cx+Math.sin(k)*7,y-h*(.48+(k%3)*.07),dark,9);line(cx-2,y-h*.83,cx+Math.sin(k)*7-2,y-h*(.52+(k%3)*.07),light,5)}
 }else{
  let count=style==="twisted"?3:5;for(let k=0;k<count;k++){let cx=x+shift+(k-(count-1)/2)*w*.14,cy=y-h*(.78+(k%2)*.09);oval(cx,cy,w*.23,h*.15,k%2?light:leaf,dark)}
  if(style==="sakura"||style==="fruit")for(let k=0;k<11;k++){let cx=x+shift+Math.sin(k*2.1)*w*.31,cy=y-h*(.76+.13*Math.cos(k*1.7));oval(cx,cy,style==="fruit"?4:3.5,style==="fruit"?4.5:3.5,style==="fruit"?"#e6a0a6":"#fff0ec");if(style==="fruit")line(cx,cy-4,cx+2,cy-7,dark,1)}
 }
 c.restore();let trunkW=tr.decor?13:23;
 line(x,y-1,x+shift*.6,y-h*.42,edge,trunkW+3);line(x+shift*.6,y-h*.42,x+shift,y-h*.79,edge,trunkW*.75+3);
 line(x,y-1,x+shift*.6,y-h*.42,bark,trunkW);line(x+shift*.6,y-h*.42,x+shift,y-h*.79,bark,trunkW*.75);
 line(x-4,y-5,x+shift*.6-4,y-h*.42,"#c6a087",3);
 for(let side of [-1,1]){line(x+side*4,y-8,x+side*w*.15,y-1,bark,8);line(x+shift*.5,y-h*.57,x+side*w*.30,y-h*.78,edge,7);line(x+shift*.5,y-h*.57,x+side*w*.30,y-h*.78,bark,5)}
 for(let br of tr.branches||[]){
  let left=br.x<x,tip=left?br.x:br.x+br.w,root=left?br.x+br.w:br.x;
  line(x+shift*.35,br.y+24,root,br.y+9,edge,12);line(x+shift*.35,br.y+24,root,br.y+9,bark,9);
  poly([[br.x,br.y],[br.x+br.w,br.y],[br.x+br.w-4,br.y+9],[br.x+br.w*.52,br.y+14],[br.x+4,br.y+9]],bark,edge);
  line(br.x+3,br.y+2,br.x+br.w-3,br.y+2,light,3);line(root,br.y+5,tip,br.y+5,"#b99076",2);
  if(style!=="crystal")oval(tip,br.y-4,8,4,leaf,dark);
 }
}
for(let d of o.decorations||[]){
 if(!visible(d.x,d.x2?d.x2-d.x:80))continue;
 if(d.type==="lamp"){line(d.x,d.y,d.x,d.y-61,"#796487",5);line(d.x,d.y-60,d.x+9,d.y-69,"#796487",3);rect(d.x+1,d.y-70,17,22,5,"#ffe7a7","#9d7e99");line(d.x+2,d.y-61,d.x+17,d.y-61,"#b19391",1);oval(d.x+9,d.y-71,9,3,"#a18ab5")}
 else if(d.type==="pot"){rect(d.x-9,d.y-13,18,13,4,"#d3a6ac","#8c6d85");for(let k=-1;k<=1;k++){line(d.x,d.y-12,d.x+k*7,d.y-28,"#6b9a7c",2);oval(d.x+k*7,d.y-28,5,5,["#edb8d4","#f7d59e","#cab6df"][k+1],"#ae89a8")}}
 else if(d.type==="bunting"){c.beginPath();c.moveTo(d.x,d.y);c.quadraticCurveTo((d.x+d.x2)/2,d.y+24,d.x2,d.y);c.strokeStyle="#9982ac";c.lineWidth=1.5;c.stroke();for(let k=1;k<6;k++){let q=k/6,x=d.x+(d.x2-d.x)*q,y=d.y+48*q*(1-q);poly([[x-6,y],[x+6,y],[x,y+12]],["#e6aec6","#f3d79d","#c6d8b7","#cbb4e3"][k%4],"#af95b3")}}
 else if(d.type==="welcome"){line(d.x,d.y,d.x,d.y-73,"#947058",5);rect(d.x-66,d.y-94,132,28,7,"#f4d3e7","#a58391");txt(d.name,d.x,d.y-76,11,"#72516f",true)}
}
for(let a of o.houses){
 if(!visible(a.x,a.w))continue;
 let {x,y,w}=a,body=["#f4d7dc","#f5dfb8","#e9c2b2","#c3c5de","#cbe7e5","#e4d3aa","#d8e5f9","#e3d5ef","#c9c7e8","#dfc4e2"][n-1],roof=["#c5789e","#ad8dcc","#ba7b77","#8273b1","#69a8aa","#779c73","#8b9ed4","#a18ac9","#8273bb","#845f9a"][n-1];
 rect(x+5,y+22,w,G-y-22,7,"#654a7055");
 rect(x,y+20,w,G-y-20,6,body,"#876987");
 poly([[x-12,y],[x+w+12,y],[x+w+19,y+25],[x-19,y+25]],roof,"#71517d");
 line(x-9,y+4,x+w+9,y+4,"#fff4dfaa",3);
 for(let i=0;i<6;i++)line(x+i*w/6,y+7,x+i*w/6-3,y+21,"#62467066",1);
 rect(x+w-33,y-24,18,24,3,body,"#876987");rect(x+w-37,y-25,26,7,3,roof,"#71517d");
 rect(x+13,y+37,30,31,5,"#c1d7e8","#806e98");line(x+28,y+37,x+28,y+68,"#fff8e8");line(x+13,y+52,x+43,y+52,"#fff8e8");
 rect(x+w-43,y+37,30,31,5,"#c1d7e8","#806e98");line(x+w-28,y+37,x+w-28,y+68,"#fff8e8");line(x+w-43,y+52,x+w-13,y+52,"#fff8e8");
 rect(x+w/2-18,G-44,36,44,9,"#a77eac","#765a88");oval(x+w/2+9,G-21,3,3,"#ffdd8b");
 rect(x+17,y+25,w-34,16,5,"#d2e7f3","#a58b91");txt(a.name,x+w/2,y+37,10,"#654566",true);
 if(a.variant==="shop"||a.variant==="stall"){
  rect(x+10,y+48,w-20,13,3,roof,"#71517d");for(let k=0;k<6;k++)rect(x+10+k*(w-20)/6,y+48,(w-20)/6,13,2,k%2?"#fff2e2":roof);
  rect(x+12,y+65,w-24,10,2,"#b68e9f","#896a89");for(let k=0;k<4;k++)oval(x+22+k*(w-45)/3,y+62,6,5,["#efc4d6","#e5d1a3","#b5d4bc","#c9b6e3"][k]);
 }else if(a.variant==="inn"){rect(x+5,y+21,w-10,8,3,"#f9e6c5","#a887a3");rect(x+15,y+71,23,7,3,roof);rect(x+w-38,y+71,23,7,3,roof);star(x+w/2,y+12,7,"#f4d88c")}
 else if(a.variant==="cottage"){oval(x+w/2,y+12,8,6,"#f8e4bc","#9c799e");line(x+w/2-4,y+12,x+w/2+4,y+12,"#b690a7",2)}
 else {star(x+w/2,y+13,7,"#f4db9e")}

}
for(let d of o.dungeons||[]){if(!visible(d.x,d.w))continue;rect(d.x,0,d.w,G,0,"#514560");for(let yy=8;yy<G;yy+=33)for(let xx=-25;xx<d.w;xx+=52){let sx=Math.max(d.x,d.x+xx+(Math.floor(yy/33)%2)*23),sw=Math.min(48,d.x+d.w-sx);if(sw>3)rect(sx,yy,sw,29,5,["#665873","#71607f","#594d68"][Math.abs(Math.floor(xx/52)+yy)%3],"#493d59");}rect(d.x,0,d.w,85,3,"#8c799e","#584666");for(let xx=0;xx<d.w;xx+=48){rect(d.x+xx,45,Math.min(45,d.w-xx),39,3,"#ad98bd","#6c577f");}for(let xx of [65,390,730]){line(d.x+xx,85,d.x+xx,123,"#bcadc8",2);rect(d.x+xx-12,121,24,33,5,"#ae91ba","#4c3a60");oval(d.x+xx,133,6,10+Math.sin(t*5+xx)*2,"#ffdea4");}}
for(let a of o.surfaces){let b=pos(a,t);if(!visible(b.x,b.w))continue;if(b.door||b.wordGate||b.pipe||b.mazeRock||b.dungeonRoof)continue;if(b.dungeon){rect(b.x,b.y,b.w,35,4,"#b3a0c5","#665275");for(let k=0;k<b.w;k+=24)rect(b.x+k+2,b.y+4,Math.min(21,b.w-k-2),12,3,"#d1bddb","#88769c");line(b.x,b.y,b.x+b.w,b.y,"#f3dfec",4);continue;}if(b.disabled){if(b.built){let next=o.builds.some(s=>s.slots[s.placed]===a);rect(b.x+1,b.y,b.w-2,42,4,next?"#e8cc92":"#a89abb","#69517d");rect(b.x+6,b.y+5,b.w-12,30,3,"#554765","#d6bd8a");line(b.x+6,b.y+7,b.x+b.w-6,b.y+7,"#fff2cb",2);txt(String(b.socketIndex+1),b.x+b.w/2,b.y+26,15,"#fff4dd",true);if(next&&p.letter&&Math.abs(p.x+17-b.x)<125){rect(b.x-33,b.y-48,130,24,5,"#f4cfe4","#9f7e6b");txt("E · Colocar",b.x+32,b.y-32,13,"#694781",true)}}continue}if(b.houseRoof||b.tree||b.treeBranch)continue;
if(b.crumble){
 let elapsed=b.fallAt===null?-1:t-b.fallAt;
 if(elapsed>1.05)continue;
 let shake=b.fallAt!==null&&elapsed<0?Math.sin(t*68)*3:0,drop=elapsed>=0?elapsed*elapsed*430:0;
 c.save();c.translate(b.x+b.w/2+shake,b.y+drop+10);if(elapsed>=0){c.rotate(elapsed*.85);c.globalAlpha=Math.max(0,1-elapsed)}
 rect(-b.w/2,-10,b.w,20,3,"#c89b75","#79583f");
 for(let i=1;i<4;i++)line(-b.w/2+i*b.w/4,-8,-b.w/2+i*b.w/4,8,"#8c674d",1.5);
 line(-b.w/2+3,-6,b.w/2-3,-6,"#f5dab0",2);
 poly([[-4,-10],[2,-4],[-2,1],[7,10],[2,10],[-7,1],[-3,-4]],"#735645");
 if(b.fallAt!==null&&elapsed<0)txt("!",0,-18,18,"#a44459",true);
 c.restore();continue;
}
if(b.built&&!b.disabled){rect(b.x,b.y,b.w,42,4,"#d4b8e7","#806399");line(b.x+4,b.y+4,b.x+b.w-4,b.y+4,"#fff5e2",3);txt(b.letter,b.x+b.w/2,b.y+29,25,"#65497c",true);continue}if(b.form==="mushroom"){let x=b.x,y=b.y,w=b.w;rect(x+w*.39,y+9,w*.22,65,12,"#ead5b4","#9b7a88");oval(x+w/2,y+10,w/2,17,"#d892b7","#996786");for(let k=0;k<4;k++)oval(x+w*(.15+k*.23),y+5+(k%2)*8,5,4,"#fff1d9");line(x+4,y,x+w-4,y,"#f6d7e8",4);continue}if(b.form==="gardenIsland"){let x=b.x,y=b.y,w=b.w;poly([[x,y],[x+w,y],[x+w*.88,y+26],[x+w*.62,y+53],[x+w*.35,y+46],[x+w*.12,y+23]],"#987b86","#705a76");for(let k=0;k<5;k++)oval(x+w*(.1+k*.17),y+15+(k%2)*13,7,5,"#ba9a9a");rect(x,y-5,w,12,6,"#99bd88","#6c9878");for(let k=0;k<4;k++){line(x+12+k*w/4,y-5,x+12+k*w/4,y-15,"#7b9b73",2);oval(x+12+k*w/4,y-17,4,4,"#e7a7c5")}continue}if(b.form&&!b.crumble){
 let x=b.x,y=b.y,w=b.w,form=b.form,deep=form==="crystal"?43:form==="castle"?36:form==="branch"?19:form==="gear"?27:29;
 let colors={petal:["#e1b6ca","#a97c9a","#b6d3a5"],cloud:["#ddd9f1","#9e99c4","#f5edfb"],branch:["#b89480","#846858","#9ac09e"],gear:["#c2b1d8","#82719b","#e2c88e"],lily:["#a8c9bc","#729e91","#c4dfb7"],crystal:["#b6a0de","#7764a6","#e0cef4"],moon:["#c4b4d9","#8973ae","#dfd3ee"],castle:["#b4a0cd","#796293","#d9c3e4"]};
 let [base,outline,top]=colors[form]||colors.petal;
 if(b.dx||b.dy){let s=b.source;line(s.x+s.w/2,s.y+12,s.x+s.w/2+s.dx,s.y+12+s.dy,"#ad95c3",2);oval(s.x+s.w/2,s.y+12,3,3,"#8d75ab");}
 if(form==="cloud"||form==="lily"){poly([[x,y],[x+w,y],[x+w-7,y+deep*.6],[x+w*.62,y+deep],[x+w*.25,y+deep*.72],[x+5,y+deep*.48]],base,outline);rect(x,y,w,8,4,top,outline);for(let k=0;k<3;k++)oval(x+w*(.2+k*.3),y+11,Math.min(11,w/8),4,"#fff6ff66")}
 else if(form==="branch"){poly([[x,y],[x+w,y],[x+w-7,y+15],[x+w*.45,y+deep],[x+7,y+13]],base,outline);line(x+5,y+5,x+w-5,y+5,top,6);line(x+12,y+13,x+w-11,y+9,"#99745e",2);oval(x+w*.2,y-3,8,4,top,outline)}
 else{poly([[x,y],[x+w,y],[x+w-5,y+deep*.62],[x+w*.66,y+deep],[x+w*.42,y+deep*.78],[x+w*.23,y+deep*.91],[x+7,y+deep*.5]],base,outline);poly([[x,y],[x+w,y],[x+w-4,y+8],[x+4,y+8]],top,outline);if(form==="gear"||form==="castle"){for(let k=0;k<w-10;k+=19)line(x+k+9,y+10,x+k+9,y+19,outline,1.5)}else{poly([[x+w*.25,y+11],[x+w*.5,y+deep*.88],[x+w*.58,y+11]],"#e7d6ef88");line(x+w*.77,y+10,x+w*.66,y+deep*.74,outline,1)}}
 continue;
}
if(b.ground){poly([[b.x,b.y],[b.x+b.w,b.y2],[b.x+b.w,H],[b.x,H]],"#c7a8b7");poly([[b.x,b.y],[b.x+b.w,b.y2],[b.x+b.w,b.y2+14],[b.x,b.y+14]],"#75a68a","#447b5b");for(let x=b.x+20;x<b.x+b.w-5;x+=65)if(visible(x))txt(th[4],x,height(b,x)-5,14)}else if(b.solid){rect(b.x+5,b.y+7,b.w,b.h,4,"#55416a55");rect(b.x,b.y,b.w,b.h,4,"#b69dc9","#73578f");for(let y=b.y+25;y<b.y+b.h;y+=25){line(b.x+2,y,b.x+b.w-2,y,"#826a9b");for(let x=b.x+25;x<b.x+b.w;x+=50)line(x,y-20,x,y,"#826a9b")}rect(b.x-2,b.y,b.w+4,10,3,"#d6c0e6","#755a95")}else{rect(b.x+5,b.y+7,b.w,22,5,"#48325855");rect(b.x,b.y,b.w,22,5,"#ac91ce","#694e86");rect(b.x+2,b.y+2,b.w-4,8,3,b.dx||b.dy?"#efb966":"#80b693","#507d68");if(b.dx||b.dy)txt(b.dy?"↕":"↔",b.x+b.w/2,b.y+20,14)}}
for(let site of o.builds||[]){for(let l of site.letters){if(l.used||l.held||!visible(l.x-18,36))continue;rect(l.x-17,l.y-13,34,34,5,"#d6b8e8","#806399");txt(l.letter,l.x,l.y+11,22,"#65497c",true)}}
for(let m of o.mazes||[]){if(!visible(m.x,m.w))continue;rect(m.x,110,m.w,G-110,0,"#c7ae99");for(let k=0;k<Math.floor(m.w/38);k++){let xx=m.x+18+k*38;oval(xx,145+(k*71)%177,3,2,"#a68978");}for(let b of m.blocks){let yy=Math.max(0,b.y),hh=b.y+b.h-yy;rect(b.x,yy,b.w,hh,2,"#927460","#6e574e");for(let k=0;k<b.w;k+=24){line(b.x+k,yy+5,b.x+k+8,Math.min(yy+hh-4,yy+22),"#b99c82",2);}if(b.y<0){line(b.x,110,b.x+b.w,110,"#6e8867",8);for(let k=0;k<b.w;k+=42)line(b.x+k,110,b.x+k+9,130,"#98785c",3);}}txt("Entrada",m.x+20,G-12,11,"#f8e8d2",true);txt("Salida",m.x+m.w-20,G-12,11,"#f8e8d2",true);}
for(let pipe of o.pipes||[]){if(!visible(pipe.x-25,50))continue;rect(pipe.x-20,G-47,40,47,3,"#87ad9c","#577d77");rect(pipe.x-25,G-52,50,14,4,"#a1c6af","#577d77");oval(pipe.x,G-49,18,4,"#456f65");if(Math.abs(p.x+17-pipe.x)<95){let yy=G-85+Math.sin(t*4)*3;rect(pipe.x-17,yy-16,34,26,6,"#cce8f4","#78978a");txt("↓",pipe.x,yy+3,20,"#456f65",true);}if(pipe.secret){oval(pipe.x+15,G-32,3,3,"#e7d4ad");oval(pipe.x+17,G-33,2.5,2.5,"#87ad9c")}}
for(let s of o.secrets||[]){if(s.kind==="hatch"&&visible(s.x-30,60)){line(s.x-23,6,s.x+23,6,"#947b8e",3);oval(s.x+14,3,2,2,"#e5ce97")}if(s.kind==="pit"&&visible(s.x-20,40)){for(let k=0;k<3;k++)oval(s.x+(k%2?4:-4),G+12+k*17,2,2,"#e8d6af")}}
for(let d of o.doors||[]){if(!visible(d.x-20,96))continue;let top=G-155;rect(d.x-9,-10,d.w+18,top+10,3,"#aa91bc","#715780");for(let y=4;y<top;y+=25){line(d.x-7,y,d.x+d.w+7,y,"#826a99",2);line(d.x+20+(y%50?0:12),y,d.x+20+(y%50?0:12),y+24,"#826a99",1.5)}rect(d.x-8,top-8,d.w+16,163,8,"#8c6b9a","#5d466f");rect(d.x,top,d.w,155,8,d.disabled?"#493c5e":"#ba997d","#66506e");if(!d.disabled){for(let k=1;k<4;k++)line(d.x+k*d.w/4,top+13,d.x+k*d.w/4,G-5,"#92705f",2);rect(d.x+4,top+11,d.w-8,12,3,"#d5b58b","#85604f");rect(d.x+4,G-26,d.w-8,12,3,"#d5b58b","#85604f");oval(d.x+d.w/2,G-76,15,18,"#f2d17b","#8f6d40");oval(d.x+d.w/2,G-80,5,5,"#523b55");poly([[d.x+d.w/2-3,G-79],[d.x+d.w/2+3,G-79],[d.x+d.w/2+5,G-68],[d.x+d.w/2-5,G-68]],"#523b55");if(n<=3&&Math.abs(p.x+17-d.x)<135){rect(d.x-80,top-45,216,30,7,"#cce8f4","#aa8c74");txt("E · Abrir puerta",d.x+d.w/2,top-25,15,"#674927",true)}}else{txt("✓",d.x+d.w/2,top+73,25,"#e6d7ba",true)}}
for(let r of o.ropes||[]){if(!visible(r.x-20,r.travel+40))continue;line(r.x,r.y,r.x+r.travel,r.y,"#8a719f",7);line(r.x,r.y-4,r.x+r.travel,r.y-4,"#d8c9eb",3);let x=r.x+(r.offset||0);rect(x-13,r.y-9,26,17,4,"#cbb6e4","#806399");oval(x-6,r.y-1,4,4,"#f8e4b9");oval(x+6,r.y-1,4,4,"#f8e4b9");line(x,r.y+8,x,r.y+r.len,"#856b91",4);rect(x-12,r.y+r.len-3,24,8,4,"#e2bd8e","#89658d");if(Math.abs(p.x+17-x)<65)txt(p.rope?"E · Soltar":"E · Colgarse",x,r.y+r.len-14,11,"#694781",true)}
for(let a of o.springPads||[]){if(!visible(a.x,a.w))continue;rect(a.x,a.y-9,a.w,9,3,"#987fb8","#655278");for(let i=0;i<3;i++)line(a.x+5+i*a.w/3,a.y-7,a.x+12+i*a.w/3,a.y-18,"#947ca8",3);rect(a.x-2,a.y-22,a.w+4,9,4,"#edb5cb","#aa759d");txt("↑",a.x+a.w/2,a.y-28,15,"#7e6097",true)}
for(let m of o.mechanisms||[]){if(m.liftOnly){if(visible(m.lever.x-45,90)){line(m.lever.x,m.lever.y,m.platform.x+m.platform.w/2,m.platform.y,m.active?"#8ab49b":"#b19ac6",2);if(!m.active){rect(m.platform.x,m.platform.y,m.platform.w,8,3,"#d4c2e099","#977db4")}}continue}if(!visible(m.lever.x-10,220))continue;line(m.lever.x,m.lever.y+6,m.gate.x+16,G-118,m.active?"#92bda5":"#a98abf",3);oval(m.gate.x+16,G-118,7,7,m.active?"#9cdbb2":"#edb3cb","#816491");if(!m.active){rect(m.gate.x,0,m.gate.w,G,3,"#8c759e","#564467");for(let y=10;y<G;y+=24){rect(m.gate.x+4,y,m.gate.w-8,9,2,"#c4b1d6");}}else{rect(m.gate.x,0,m.gate.w,24,3,"#8c759e","#564467");txt("Paso abierto",m.gate.x+16,50,12,"#4e7658",true);}}
for(let l of o.ladders){line(l.x-10,l.top,l.x-10,G,"#936847",6);line(l.x+10,l.top,l.x+10,G,"#936847",6);for(let y=l.top+10;y<G;y+=17)line(l.x-10,y,l.x+10,y,"#d9ab77",5)}
for(let x of o.pads){rect(x,G-10,68,10,3,"#79649c","#54436c");for(let i=0;i<3;i++)line(x+8+i*17,G-9,x+20+i*17,G-19,"#8a75a7",4);rect(x-2,G-23,72,10,4,"#ed9caf","#98547c");txt("↑",x+34,G-30,19)}
for(let a of o.saws){let x=a.x+Math.sin(t*1.6)*a.amp;c.save();c.translate(x,a.y);c.rotate(t*5);poly(Array.from({length:32},(_,i)=>{let z=i*Math.PI/16,r=i%2?19:27;return[Math.cos(z)*r,Math.sin(z)*r]}),"#bfc6d7","#60536f");oval(0,0,14,14,"#efeaf4","#8b7892");oval(0,0,6,6,"#b37a9f","#745578");c.restore()}
for(let h of o.hazards){
 let z=hazardState(h,t);
 if(z.type==="hairball"){let cx=h.startX-56,cy=G-165;if(visible(cx-75,150)){c.save();c.translate(cx,cy);oval(0,52,62,62,"#c3a4be","#806585");poly([[-62,-10],[-60,-79],[-20,-47],[20,-47],[60,-79],[62,-10]],"#ad94bd","#806585");poly([[-53,-61],[-48,-29],[-24,-42]],"#e8afc5");poly([[53,-61],[48,-29],[24,-42]],"#e8afc5");oval(0,-5,68,49,"#f5dfd3","#806585");oval(-24,-12,6,9,"#513f5a");oval(24,-12,6,9,"#513f5a");oval(-43,5,10,6,"#e2a3b9");oval(43,5,10,6,"#e2a3b9");oval(24,18,z.warn?15:8,z.warn?18:6,"#79526d");if(z.warn){txt("!",42,-61,25,"#c45c78",true);for(let i=0;i<3;i++)oval(46+i*12,22,3,3,"#d4b9cd");}c.restore();}if(z.show&&visible(z.x-z.r,z.r*2)){c.save();c.translate(z.x,z.y);c.rotate(z.spin);oval(0,0,z.r,z.r,"#b29ab8","#735c80");for(let i=0;i<12;i++){let a=i*Math.PI/6;line(Math.cos(a)*9,Math.sin(a)*9,Math.cos(a+.5)*(z.r-5),Math.sin(a+.5)*(z.r-5),i%2?"#ddc6d6":"#82698e",3);oval(Math.cos(a)*22,Math.sin(a)*22,7,4,"#c8b0c9");}c.restore();}}else if(z.type==="thorns"){if(!visible(z.x,z.w))continue;for(let i=0;i<z.w;i+=12)poly([[z.x+i,z.y+z.h],[z.x+i+6,z.y],[z.x+Math.min(i+12,z.w),z.y+z.h]],"#9b7790","#684b71");}else if(z.type==="thornPod"){if(!visible(z.x-z.r,z.r*2))continue;line(h.x,h.y-45,z.x,z.y,"#806451",4);poly(Array.from({length:16},(_,i)=>{let a=i*Math.PI/8,r=i%2?z.r*.48:z.r;return [z.x+Math.cos(a)*r,z.y+Math.sin(a)*r]}),"#8caa83","#526e59");oval(z.x,z.y,z.r*.42,z.r*.42,"#b7c9a0","#526e59");}else if(z.type==="airSaw"){if(z.rail)line(h.x,h.y-h.dy,h.x,h.y+h.dy,"#a99ab9",4);if(z.dungeonSaw){line(z.x,82,z.x,z.y,"#6c4b66",13);line(z.x,82,z.x,z.y,"#c7a48e",7);}
 if(!visible(z.x-z.r,z.r*2))continue;
 c.save();c.translate(z.x,z.y);c.rotate(t*5.2);poly(Array.from({length:32},(_,i)=>{let angle=i*Math.PI/16,r=i%2?z.r*.76:z.r;return [Math.cos(angle)*r,Math.sin(angle)*r]}),"#c9c4df","#655879");oval(0,0,z.r*.48,z.r*.48,"#ebe2f6","#85729b");oval(0,0,4,4,"#b17eaa");c.restore();
 }else if(z.type==="crusher"){
 if(!visible(z.x,z.w))continue;
 line(z.x+z.w/2,0,z.x+z.w/2,z.y,"#514660",12);line(z.x+z.w/2,0,z.x+z.w/2,z.y,"#c3b4d5",6);
 rect(z.x-4,z.y,z.w+8,z.h,5,"#9386ae","#5c4b79");rect(z.x,z.y+8,z.w,z.h-18,3,"#c1b3d4","#75648c");
 for(let i=0;i<z.w;i+=18)line(z.x+i,z.y+z.h-10,z.x+Math.min(z.w,i+8),z.y+z.h-2,"#6c5879",5);
 if(z.warn){rect(z.x,G-5,z.w,5,2,"#d4507599");txt("!",z.x+z.w/2,z.y+28,24,"#c14569",true)}
 }else if(z.type==="pendulum"){
 line(z.anchorX,z.anchorY,z.x,z.y,"#6c5a7a",5);oval(z.anchorX,z.anchorY,8,8,"#9a81b9","#58446b");
 if(z.spiked)poly(Array.from({length:24},(_,i)=>{let a=i*Math.PI/12,r=z.r*(i%2?.76:1.18);return [z.x+Math.cos(a)*r,z.y+Math.sin(a)*r]}),"#9980b2","#614374");oval(z.x,z.y,z.r,z.r,"#b78bc7","#614374");oval(z.x-7,z.y-7,9,8,"#ead3f1");for(let i=0;i<6;i++){let a=i*Math.PI/3;oval(z.x+Math.cos(a)*15,z.y+Math.sin(a)*15,3,3,"#7c5b9c")}
 }else if(z.type==="rocks"){
 if(z.warn){oval(z.x,G-4,28,5,"#c6547699");txt("!",z.x,G-38,21,"#b54a68",true)}
 if(z.show){poly([[z.x-23,z.y-6],[z.x-11,z.y-22],[z.x+12,z.y-20],[z.x+23,z.y-1],[z.x+14,z.y+19],[z.x-13,z.y+21]],"#987e9c","#695773");line(z.x-10,z.y-12,z.x+5,z.y-15,"#d4bdcd",4)}
 }else if(z.type==="laser"){
 rect(z.x-13,z.y-8,13,30,4,"#7e68ac","#533f75");rect(z.x+z.w,z.y-8,13,30,4,"#7e68ac","#533f75");
 if(z.active){rect(z.x,z.y-5,z.w,z.h+10,5,"#ce65c455");rect(z.x,z.y,z.w,z.h,4,"#cb4ba9");line(z.x,z.y+z.h/2,z.x+z.w,z.y+z.h/2,"#ffe1f6",3)}else if(z.warn){line(z.x,z.y+6,z.x+z.w,z.y+6,"#c56cc4",2);txt("!",z.x+z.w/2,z.y-15,18,"#bc4b99",true)}
 }else if(z.type==="wind"&&(z.active||z.warn)){
 c.save();c.globalAlpha=z.active?.65:.25;
 for(let i=0;i<10;i++){let f=((i*.137+t*.6)%1),x=z.x+(z.dir>0?f:1-f)*z.w,y=z.y+24+(i*41)%Math.min(z.h,205);line(x,y,x-z.dir*38,y,"#f8f8ff",3);line(x,y,x-z.dir*7,y-5,"#e5edff",2)}
 txt(z.dir>0?"» » »":"« « «",z.x+z.w/2,z.y+23,22,"#566eaa",true);c.restore();
 }
}
for(let gate of o.oneWays||[]){if(visible(gate.x-40,80)){
 let y=gate.y-22;rect(gate.x-34,y-15,67,19,5,"#d6eaf6","#b79aab");txt("→",gate.x,y,18,"#8b659c",true);
}}
for(let a of o.signs){if(!visible(a.x-160,320))continue;let lines=a.text.split("|"),ww=Math.min(350,Math.max(155,...lines.map(s=>(c.font='700 12px "Quicksand", sans-serif',c.measureText(s).width+24))));line(a.x,G-68,a.x,G,"#936e5488",4);rect(a.x-ww/2,G-68-lines.length*19,ww,lines.length*19+12,6,"#f3cde3ee","#98734f");lines.forEach((s,i)=>txt(s,a.x,G-68-lines.length*19+17+i*19,12,"#795439",true));if(a.wings){oval(a.x-14,G-125,15,8,"#fff3df","#9684bc");oval(a.x+14,G-125,15,8,"#fff3df","#9684bc");star(a.x,G-125,6,"#e8c77d")}}
for(let site of o.builds){let d=site.gate;if(!d||d.disabled||!visible(d.x-30,80))continue;rect(d.x,0,d.w,G,4,"#8b718d","#5d466f");for(let yy=8;yy<G;yy+=30){line(d.x,yy,d.x+d.w,yy,"#d3b8d5",2);poly([[d.x,yy],[d.x-10,yy+8],[d.x,yy+16]],"#927494","#634e70")}rect(d.x-58,G-102,136,30,6,"#f3cde3","#98734f");txt("Completá el puente",d.x+10,G-83,12,"#795439",true)}
for(let a of o.flags){let y=a.active?G-64:G-37;line(a.x,G,a.x,G-66,"#735881",3);poly([[a.x,y],[a.x+33,y+11],[a.x,y+23]],a.active?"#65b58a":"#dba2c8","#8c638b");txt(a.active?"✓":"E",a.x+10,y+15,13,"white",true)}
for(let a of o.items){if(!visible(a.x))continue;let y=a.y+Math.sin(t*2+a.x)*2;if(a.type==="lever"||a.type==="altar"){rect(a.x-15,y+7,30,19,4,"#8b74ae","#604978");if(a.type==="lever"){line(a.x,y+9,a.x+(a.got?12:-10),y-8,"#655078",5);oval(a.x+(a.got?12:-10),y-8,7,7,a.got?"#62b183":"#d77b9e")}else{oval(a.x,y-3,14,15,a.got?["#dc80b0","#6bb59c","#ecc15a"][a.order]:"#a49db3");txt(a.order+1,a.x,y+2,14,"white",true)}if(!a.got)txt("E",a.x,y-24,12);continue}if(a.got)continue;if(a.type==="star")star(a.x,y,13);else if(a.type==="gem")poly([[a.x,y-15],[a.x+13,y-2],[a.x,y+14],[a.x-13,y-2]],"#9275de","#59418e");else if(a.type==="supply"){y-=210*(a.fall||0);rect(a.x-20,y-13,40,27,5,"#deb87c","#926a49");txt("💎",a.x,y+8,19);txt("+6",a.x,y-20,13)}else if(a.type==="moon"){oval(a.x,y,15,15,"#e2d9ff","#7761b9");oval(a.x+1,y,10,11,"#a89ae4");oval(a.x+6,y-4,8,9,"#e2d9ff")}else{oval(a.x,y,17,17,a.type==="coin"?"#ffdc8d":"#fff1dd","#ab84a1");txt(({coin:"🔔",chime:"🔔",fragment:"🌙",heart:"💗",shield:"🛡️",kitten:"🐱"})[a.type],a.x,y+8,25);if(a.type==="chime")star(a.x+15,y-14,5,"#d6b1ed")}}
for(let a of o.npcs){
 if(!visible(a.x))continue;
 let talking=o.dialogue?.npc===a,act=a.activity,anim=t*5+a.phase;let move=talking?0:Math.sin(anim);c.save();c.translate(a.x,a.y+20+(talking?0:Math.sin(t*2+a.x)*1.1));if(talking)c.scale(o.dialogue.face,1);
 let color=a.color,edge="#79617a",kind=a.kind||"cat";
 if(kind==="bird"||kind==="owl"){
  oval(0,4,15,16,color,edge);oval(-9,7,7,9,"#a993c2",edge);oval(9,7,7,9,"#a993c2",edge);
  oval(0,-5,16,12,color,edge);
  if(kind==="owl"){poly([[-13,-11],[-13,-22],[-4,-15],[4,-15],[13,-22],[13,-11]],color,edge);oval(-7,-4,7,8,"#f7e9dc");oval(7,-4,7,8,"#f7e9dc")}
  else{line(0,-17,-4,-23,edge,3);line(0,-17,4,-21,color,3)}
  oval(-6,-5,2.4,3.4,"#46364f");oval(6,-5,2.4,3.4,"#46364f");poly([[-3,1],[3,1],[0,5]],"#e5b56b",edge);
  oval(-11,1,3,2,"#efafc4");oval(11,1,3,2,"#efafc4");line(-5,17,-5,20,"#a57b65",3);line(5,17,5,20,"#a57b65",3);
 }else if(kind==="frog"){oval(0,5,16,14,"#b5d7ac",edge);oval(-10,-11,7,8,"#c7e1b8",edge);oval(10,-11,7,8,"#c7e1b8",edge);oval(0,-1,17,12,"#c7e1b8",edge);face(0,-5,8,.9);oval(-11,16,8,4,"#9fc59c",edge);oval(11,16,8,4,"#9fc59c",edge)}
 else{
  if(kind==="squirrel"){oval(-17,0,12,20,"#c69a81",edge);oval(-17,-5,7,12,"#e8c4a6")}
  else if(kind==="fox"||kind==="raccoon"){oval(-20,10,15,7,color,edge);oval(-28,10,6,6,kind==="fox"?"#fff3e5":"#8d7b99");if(kind==="raccoon")line(-16,4,-16,15,"#8d7b99",4)}
  else if(kind==="rabbit")oval(-16,12,5,6,"#fff5e9",edge);
  else line(-10,9,-23,1,color,7);
  oval(0,10,14,13,color,edge);
  if(kind==="rabbit"){oval(-8,-20,5.5,16,color,edge);oval(8,-20,5.5,16,color,edge);oval(-8,-21,2.4,10,"#e8a9c6");oval(8,-21,2.4,10,"#e8a9c6")}
  else if(kind==="raccoon"||kind==="squirrel"){oval(-12,-17,7,8,color,edge);oval(12,-17,7,8,color,edge);oval(-12,-17,3.3,4,"#e9b3c6");oval(12,-17,3.3,4,"#e9b3c6")}
  else poly([[-17,-6],[-15,-25],[-3,-14],[7,-14],[17,-25],[19,-6]],color,edge);
  oval(0,-4,19,15,color,edge);
  if(kind==="fox"){poly([[-16,-1],[0,9],[16,-1],[9,9],[0,11],[-9,9]],"#fff2e3")}
  if(kind==="raccoon"){oval(-7,-5,7,5,"#94839d");oval(7,-5,7,5,"#94839d")}
  face(0,-6,7,.93);rect(-11,11,22,5,2,"#d3a6c9");star(0,15,4);
 }
 if(!talking){
 if(act==="garden"||act==="water"){
  c.save();c.translate(22,10);c.rotate(move*.22);rect(-6,-9,15,11,3,"#92b6be","#6e8a9a");line(9,-5,17,-12,"#789fae",4);oval(-9,-5,5,6,"#c0d7db","#789fae");c.restore();
  for(let k=0;k<3;k++){let q=(t*2+k/3)%1;oval(39+q*7,4+q*15,1.7,3,"#a2c9de")}
 }else if(act==="sweep"){line(12,0,28+move*9,21,"#93705a",3);poly([[23+move*9,13],[33+move*9,13],[36+move*9,21],[20+move*9,21]],"#d8b88e","#a48569");}
 else if(act==="read"){poly([[-13,5],[0,8],[13,5],[13,17],[0,20],[-13,17]],"#faf0d9","#9b81a6");line(0,8,0,20,"#b69ab7",1);line(-9,11,-3,13,"#ad9ca9",1);line(3,13,9,11,"#ad9ca9",1)}
 else if(act==="carry"){rect(10,3,17,15,3,"#caa37b","#9f7d68");line(10,8,27,8,"#ad896c",2);oval(18,1,4,4,"#d4bce7")}
 else if(act==="repair"){line(15,8,25+move*4,-5+move*5,"#b38b70",4);rect(21+move*4,-11+move*5,11,6,2,"#ada0be","#746786");if(move>.75)star(32,4,4,"#f7d88d")}
 else if(act==="wander"){oval(-6,18+move*2,5,3,color,edge);oval(6,18-move*2,5,3,color,edge)}
 else if(act==="rest"){c.save();c.globalAlpha=.65;txt("z",20,-19+move*2,10,"#a187b6");txt("z",27,-28+move*2,8,"#a187b6");c.restore()}
 }
 c.restore();
 let labelY=a.y-(kind==="rabbit"?56:43);
 let closest=o.npcs.filter(b=>Math.abs(b.x-p.x-17)<65&&Math.abs(b.y-p.y)<48).sort((b,d)=>Math.abs(b.x-p.x-17)-Math.abs(d.x-p.x-17))[0];
 if(closest===a&&!o.dialogue){rect(a.x-12,labelY-5,24,21,6,"#d5eaf8","#b39bc9");txt("E",a.x,labelY+9,12,"#73538c",true)}
}
let x=o.length-60;rect(x-32,G-70,64,70,6,"#f4d7e4","#906593");poly([[x-42,G-68],[x,G-106],[x+42,G-68]],"#ae8ace","#6c4e8b");rect(x-14,G-40,28,40,8,ready?"#7bb994":"#9f89af","#634d76");txt(ready?"✓":"🔒",x,G-48,20);
// Original vector sprites with the same outlines, cheeks and palette as Michi.
function face(x,y,spacing=7,scale=1,eye="#51405d"){
 oval(x-spacing,y,2.5*scale,3.5*scale,eye);oval(x+spacing,y,2.5*scale,3.5*scale,eye);
 oval(x-spacing-.6,y-1,0.8*scale,1.1*scale,"#fff9ef");oval(x+spacing-.6,y-1,.8*scale,1.1*scale,"#fff9ef");
 oval(x-spacing-4*scale,y+5*scale,3.3*scale,2*scale,"#e5a0b8");oval(x+spacing+4*scale,y+5*scale,3.3*scale,2*scale,"#e5a0b8");
 c.beginPath();c.moveTo(x-4*scale,y+4*scale);c.quadraticCurveTo(x-2*scale,y+8*scale,x,y+5*scale);c.quadraticCurveTo(x+2*scale,y+8*scale,x+4*scale,y+4*scale);c.strokeStyle="#805773";c.lineWidth=1.3*scale;c.stroke();
}
function enemySprite(e){
 const edge="#675475",flap=Math.sin(t*8+e.min*.015),bob=Math.sin(t*6+e.min)*1.2;
 if(e.type==="bat"){
  // Rounded scalloped wings, tiny feet, lavender fur and pink inner ears.
  for(let side of [-1,1]){c.save();c.scale(side,1);c.translate(7,-2);c.rotate(flap*.16);c.beginPath();c.moveTo(0,-3);c.quadraticCurveTo(14,-19,29,-13);c.quadraticCurveTo(23,-3,27,8);c.quadraticCurveTo(17,1,13,10);c.quadraticCurveTo(7,3,0,9);c.closePath();c.fillStyle="#ab91cb";c.fill();c.strokeStyle=edge;c.lineWidth=1.8;c.stroke();line(3,-1,22,-9,"#d9c5e7",1.5);c.restore()}
  oval(0,6,11,10,"#b9a6d3",edge);oval(-5,14,3,2.7,"#a28bbd",edge);oval(5,14,3,2.7,"#a28bbd",edge);
  poly([[-13,-3],[-12,-20],[-3,-12],[4,-12],[12,-20],[14,-3]],"#a995c5",edge);
  poly([[-10,-16],[-5,-10],[-10,-7]],"#eab0ce");poly([[10,-16],[5,-10],[10,-7]],"#eab0ce");
  oval(0,-3,15,12,"#d4c2e6",edge);face(0,-5,5.8,.83);
  oval(0,7,3,2,"#f7e4e7");
 }else if(e.type==="frog"){
  oval(-13,12,9,5,"#8fbd9b",edge);oval(13,12,9,5,"#8fbd9b",edge);
  oval(0,4,18,13,"#aed6aa",edge);oval(-10,-10,8,8,"#bce0b5",edge);oval(10,-10,8,8,"#bce0b5",edge);
  oval(0,0,18,12,"#bfe1b3",edge);oval(0,10,10,5,"#e6ecd0");face(0,-5,9,.86);oval(-4,9,3,1.4,"#f2eed5");
 }else if(e.type==="spider"){
  line(0,-390,0,-10,"#b6a0c6",1.5);
  for(let side of [-1,1])for(let k=0;k<4;k++){let y=-6+k*5,dy=Math.sin(t*6+k)*1.2;c.beginPath();c.moveTo(side*7,y);c.lineTo(side*(15+k%2*3),y-5+dy);c.lineTo(side*(21+k%2*2),y+5+dy);c.strokeStyle="#75628c";c.lineWidth=2.7;c.stroke()}
  oval(0,-1,15,15,"#a993bf",edge);oval(0,5,13,10,"#cbb8dd",edge);oval(-4,-10,6,4,"#dacbea");face(0,2,5.5,.8);star(1,-9,4,"#f7dea4");
 }else if(e.type==="ghost"){
  let wave=Math.sin(t*4)*1.5;c.beginPath();c.moveTo(-18,12);c.bezierCurveTo(-22,-15,-10,-20,0,-19);c.bezierCurveTo(15,-19,22,-10,18,12);c.quadraticCurveTo(12,22+wave,6,13);c.quadraticCurveTo(0,23-wave,-6,13);c.quadraticCurveTo(-12,20+wave,-18,12);c.closePath();c.fillStyle="#ece3f6";c.fill();c.strokeStyle=edge;c.lineWidth=1.8;c.stroke();oval(-8,-10,5,3,"#fff9fc");face(0,-3,6,.86);star(0,10,3,"#d4bee7");
 }else if(e.type==="snail"){
  oval(3,10,21,8,"#a9d3aa",edge);oval(-6,0,16,16,"#b9a0d1",edge);oval(-6,0,11,11,"#d6c3e7");
  c.beginPath();for(let k=0;k<=40;k++){let a=k/40*Math.PI*3.6,r=10*(1-k/44),x=-6+Math.cos(a)*r,y=Math.sin(a)*r;k?c.lineTo(x,y):c.moveTo(x,y)}c.strokeStyle="#886fa9";c.lineWidth=2;c.stroke();
  if(!e.armor){line(13,-4,10,-15,edge,2);line(20,-4,23,-15,edge,2);oval(10,-15,3,3,"#9ac39e",edge);oval(23,-15,3,3,"#9ac39e",edge);oval(15,3,10,10,"#c5e0b4",edge);face(15,1,4,.65)}
  else{star(-6,0,5,"#e8c2dd");}
 }else if(e.type==="crystal"){
  line(-8,15,-16,24,edge,5);line(8,15,16,24,edge,5);oval(-18,8,5,8,"#b7a1d6",edge);oval(18,8,5,8,"#b7a1d6",edge);
  poly([[0,-25],[17,-10],[18,13],[0,24],[-18,13],[-17,-10]],"#b9a0dc",edge);
  poly([[0,-25],[0,-8],[-17,-10]],"#e4d2f2");poly([[0,-8],[17,-10],[0,24]],"#9782c1");poly([[-18,13],[0,-8],[0,24]],"#d1bce9");
  face(0,0,6,.85);star(0,13,4,"#f6dca7");
 }else if(e.type==="boss"){
  let color=n===10?"#a088c2":"#91bfc4",dark=n===10?"#7a609b":"#6797a1";
  oval(-29,30,12,8,color,edge);oval(29,30,12,8,color,edge);oval(0,9,43,33,color,edge);
  poly([[-36,-8],[-34,-38],[-11,-24],[11,-24],[34,-38],[36,-8]],dark,edge);
  poly([[-29,-31],[-18,-22],[-29,-15]],"#e6b0c9");poly([[29,-31],[18,-22],[29,-15]],"#e6b0c9");
  oval(0,-2,41,29,color,edge);oval(-17,-19,13,6,dark);oval(17,-19,13,6,dark);
  face(0,-4,13,1.75,"#4d3d63");oval(0,23,20,8,"#e6d5e9");star(0,22,8,"#f4d88c");
  poly([[-18,-32],[-20,-49],[-8,-42],[0,-54],[8,-42],[20,-49],[18,-32]],"#e4bc68","#987747");rect(-18,-35,36,5,2,"#f8dc8c","#987747");oval(0,-42,4,5,"#b891ce",edge);
 }
}
for(let e of o.enemies){
 if(!e.hp||!visible(e.x-18,e.w+36))continue;
 c.save();c.translate(e.x+e.w/2,e.y+e.h/2);c.scale(e.dir<0?-1:1,1);
 enemySprite(e);if(e.hit){oval(0,-e.h*.35,3,3,"#fff1bf")}c.restore();
 if(e.type!=="boss"){rect(e.x,e.y-10,e.w,4,2,"#e7d0e2","#765c7b");rect(e.x,e.y-10,e.w*e.hp/e.max,4,2,"#c05b85")}
}
for(let a of shots){oval(a.x,a.y,a.r,a.r,"#e2d3ff","#8866bd");star(a.x,a.y,a.r*.7,"#fff2aa")}for(let a of bad){oval(a.x,a.y,11,11,"#a64b90","#63315f");oval(a.x-3,a.y-4,3,3,"#ffe3ef")}
c.save();c.translate(p.x+17,p.y+20);c.scale(p.face,1);if(p.immune)c.globalAlpha=.8;if(p.shield||p.barrier)oval(0,0,p.barrier?40:32,p.barrier?40:32,"#a2e1ed55","#418da6");if(skin.family==="wing"||skin.second==="wing"){oval(-24,-5,22+rank*3,12,skin.color,"#769bc2");oval(24,-5,22+rank*3,12,skin.color,"#769bc2")}if(["mage","guard"].includes(skin.family)||["mage","guard"].includes(skin.second))poly([[-7,2],[-26,25],[18,22],[8,2]],skin.color,"#624a77");line(-13,10,-28,1,skin.mark,8);oval(0,9,15,12,skin.fur,"#65566f");let step=p.ground&&(keys.left||keys.right)?Math.sin(t*22)*3:0;oval(-9,17+step,6,4,skin.fur,"#65566f");oval(10,17-step,6,4,skin.fur,"#65566f");poly([[-20,-6],[-17,-24],[-4,-14],[8,-14],[18,-24],[21,-6]],skin.mark,"#65566f");poly([[-15,-19],[-7,-11],[-15,-8]],"#e8a7bd");poly([[16,-19],[8,-11],[17,-8]],"#e8a7bd");oval(0,-4,20,15,skin.fur,"#65566f");oval(-9,-12,9,4,skin.mark);oval(12,-11,7,4,skin.mark);let eye=["night","moon"].includes(skin.id)?"#ffe8b5":"#413447";oval(-7,-5,2.6,3.5,eye);oval(9,-5,2.6,3.5,eye);oval(-13,1,4,2.4,"#eea9bd");oval(14,1,4,2.4,"#eea9bd");txt("ω",1,6,10,"#b37390");if(skin.family==="mage"||skin.second==="mage"){poly([[-16,-17],[-5,-43-rank*2],[14,-17]],skin.color,"#60417b");oval(-1,-17,23,4,skin.color,"#60417b");star(-4,-28,4+rank)}if(skin.family==="guard"||skin.second==="guard"){rect(-15,-19,30,8,3,skin.color,"#4f6c83");star(0,-18,4+rank)}if(skin.family==="wing"||skin.second==="wing")oval(0,-29,12+rank,3,"#ffedab","#c5a457");if(skin.family==="tiger"){line(-16,-8,-10,-6,skin.mark,3);line(16,-8,10,-6,skin.mark,3)}if(skin.second){star(-13,11,5,"#ffebad");star(13,11,5,"#ffebad")}if(rank>=2)star(0,10,4+rank);if(perk)star(-28,-22,4);if(p.letter){rect(12,2,24,24,4,"#e0c8f0","#806399");txt(p.letter.letter.letter,24,20,17,"#65497c",true)}c.restore();c.restore();
rect(10,10,365,30,8,"#e8d6f5ee","#b59bc4");txt("Nivel "+n+" · "+th[0],192,30,15,"#5a406f",true);
rect(W-155,10,145,30,7,"#e8d6f5ee","#b59bc4");let progress=Math.min(1,(p.x+34)/o.length);rect(W-145,29,125,5,2,"#ddd0e6");rect(W-145,29,125*progress,5,2,"#a282c7");txt("Recorrido "+Math.floor(progress*100)+"%",W-82,24,11,"#60466f",true);
if(o.dialogue){
 let d=o.dialogue,a=d.npc,x=Math.max(220,Math.min(W-220,a.x-cam)),words=a.text.split(" "),lines=[],l="";
 for(let word of words){let next=l?l+" "+word:word;if(next.length>49&&l){lines.push(l);l=word}else l=next}if(l)lines.push(l);
 let h=56+lines.length*17,y=G-102-h;
 c.save();c.globalAlpha=Math.min(1,.35+d.age*5);
 rect(x-211,y,422,h,13,"#f5d8e9","#a887b2");
 poly([[x-10,y+h],[x+12,y+h],[x,y+h+12]],"#f5d8e9","#a887b2");
 txt(a.name,x,y+20,15,"#785593",true);
 lines.forEach((line,i)=>txt(line,x,y+41+i*17,13,"#5d456e"));
 txt("E · Continuar",x,y+h-8,10,"#947ba4");c.restore();
}
let boss=o.enemies.find(e=>e.type==="boss"&&e.hp);if(boss&&p.x>=boss.arena&&p.x<=boss.arena+860){let phase=boss.hp/boss.max<.34?3:boss.hp/boss.max<.67?2:1;txt((n===10?"Rey Sombra":"Guardián de la Laguna")+" · Fase "+phase,W/2,57,15,"#513763",true);rect(W/2-150,65,300,13,5,"#e6cee5","#855c85");rect(W/2-150,65,300*boss.hp/boss.max,13,5,"#c15a84");txt("💎 Próxima caja: "+Math.ceil(boss.drop)+" s",W/2,98,13)}
if(injury){c.fillStyle="#ae527522";c.fillRect(0,0,W,H);oval(W/2,H/2,80,80,"#fff1f2bb");txt(injury.shield?"🛡️":"💔",W/2,H/2,65);txt(injury.shield?"Escudo perdido":"−1 corazón",W/2,H/2+55,24,"#a65377",true)}
if(o.powerNotice&&t<o.powerNotice.until){rect(200,65,560,85,12,"#fff0c9","#b88c46");txt("¡NUEVO PODER DESBLOQUEADO!",W/2,98,24,"#795391",true);txt(o.powerNotice.text,W/2,127,17,"#795391",true)}if(cinema){let q=cinema.age,X=W/2,Y=H/2-35;if(cinema.kind==="boss"){
 let e=cinema.boss;
 let fade=Math.min(1,q/.6),lift=Math.max(0,q-2.0),dissolve=Math.min(1,Math.max(0,(q-2.8)/1.9));
 // Keep the battle arena visible and focus the camera on the defeated character.
 c.fillStyle="rgba(48,32,70,"+(.19+fade*.35*(1-Math.min(1,Math.max(0,q-5.8)/1.8)))+")";c.fillRect(0,0,W,H);
 let realX=e?e.x+e.w/2-cam:X,realY=e?e.y+e.h/2:Y;
 let cx=realX+(X-realX)*Math.min(1,q/1.2),cy=realY+(Y-realY)*Math.min(1,q/1.2)-Math.min(42,lift*16);
 let scale=1+Math.min(1,q/1.25)*.85;
 if(q<4.75&&e){
  c.save();c.translate(cx+(q>1&&q<2.8?Math.sin(q*65)*3:0),cy);c.scale(e.dir*scale*(1-dissolve*.22),scale*(1-dissolve*.22));c.globalAlpha=1-dissolve;
  enemySprite(e);
  if(q<.65){oval(0,0,49,51,"rgba(255,236,184,"+(.35*Math.sin(q*Math.PI/.65))+")")}
  if(q>1.0){
   let cracks=[[[-18,-24],[-9,-12],[-14,-3],[-1,8],[-5,26]],[[19,-23],[8,-10],[17,0],[5,10],[16,24]],[[0,-30],[-2,-16],[6,-8],[1,8]]];
   for(let a of cracks){c.beginPath();a.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=q<2.1?"#eac3e9":"#fff0b3";c.lineWidth=1.5+Math.min(2,q-1);c.stroke()}
  }
  c.restore()
 }
 if(q>1.6&&q<5.9){let age=q-1.6;for(let k=0;k<44;k++){
  let z=k*2.399,delay=(k%9)*.18,v=age-delay;if(v<0)continue;
  let radius=19+v*(20+k%5*8),x=cx+Math.cos(z+v*.32)*radius,y=cy+Math.sin(z)*radius*.67-v*22;
  c.save();c.globalAlpha=Math.max(0,Math.min(1,v*4,1-(v-1.4)/2.6));if(k%3===0&&q>2.6)star(x,y,3+k%4,"#ffe4a5");else oval(x,y,3+k%4,2+k%3,k%2?"#59426f":"#9c79b8");c.restore()
 }}
 if(q>=4.1){
  let age=q-4.1,rr=Math.min(42,age*48),opacity=Math.min(1,age*2);
  c.save();c.globalAlpha=opacity*.7;oval(cx,cy,rr*1.8+6,rr*1.8+6,"#ffe9b552");c.restore();
  c.save();c.globalAlpha=opacity;star(cx,cy,rr+Math.sin(q*4)*2,"#fff0a7");c.restore();
  for(let k=0;k<20;k++){let z=k*Math.PI/10+q*.24,r=rr+12+age*23;c.save();c.globalAlpha=Math.max(0,1-age/4);star(cx+Math.cos(z)*r,cy+Math.sin(z)*r,3+k%4,"#fff0b5");c.restore()}
  if(age>.85){c.beginPath();c.arc(cx,cy,(age-.85)*280,0,Math.PI*2);c.strokeStyle="rgba(255,240,193,"+Math.max(0,.75-(age-.85)*.32)+")";c.lineWidth=12;c.stroke()}
 }
 if(q>6.1){c.fillStyle="rgba(255,240,204,"+Math.max(0,.24-Math.abs(q-6.7)*.22)+")";c.fillRect(0,0,W,H)}
 let lineText=q<1.3?"El último golpe resquebraja el hechizo…":q<3.1?"La magia oscura comienza a desprenderse…":q<4.9?"La sombra se deshace en fragmentos…":q<6.6?"La luz del reino vuelve a brillar.":n===10?"¡La sombra ha desaparecido!":"¡El guardián ha sido liberado!";
 rect(95,360,770,45,12,"#38264dcc","#d6bbdd");txt(lineText,W/2,388,22,"#fff2d6",true);
}else{c.fillStyle="#f8d9e7";c.fillRect(0,0,W,H);oval(480,155,65,65,"#fff0ab");for(let i=0;i<8;i++)oval(i*155,420,130,110+i%3*35,"#a9d1a8");for(let i=0;i<34;i++){let x=i*29+10,y=390+Math.sin(i)*12;line(x,y,x,y-25*Math.min(1,q/4),"#69a17a",3);oval(x,y-25*Math.min(1,q/4),5,5,["#eda5bc","#d7b0e9","#ffe18b"][i%3])}for(let i=0;i<7;i++)txt("🐱",250+i*76,310+Math.sin(q*4+i)*7,48);for(let i=0;i<30;i++)star((i*149+q*20)%W,(i*43+q*24)%300,3+i%4);star(480,207,32);txt(q<2.5?"La oscuridad desaparece…":q<5.2?"Los jardines florecen y los guardianes regresan.":"¡El Reino Gatuno ha renacido!",480,65,26,"#73518e",true);if(q>6)txt("♡ FIN DE LA AVENTURA ♡",480,413,22,"#73558b",true)}}
if(paused||shop){c.fillStyle="#39284f88";c.fillRect(0,0,W,H);txt(shop?"✦ Boutique del Reino Gatuno ✦":"❀ Partida en pausa ❀",W/2,H/2,27,"#fff6e7",true)}
}