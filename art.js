function draw(canvas,lab,level,phase){
let c=canvas.getContext('2d'),seed=43+(level||0)*61,R=n=>((seed=seed*16807%2147483647)%n),ink='#14152e',ice='#abfff3',gold='#ffe399',p=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)},circle=(x,y,r,k)=>{for(let j=-r;j<=r;j++){let d=Math.round(Math.sqrt(r*r-j*j));p(x-d,y+j,d*2+1,1,k)}},line=(x,y,l,k)=>p(x,y,l,1,k)
let sky=lab?['#202454','#234381','#2663a0','#2386af','#38acbd','#84e5d1']:['#503d99','#8851b3','#c16abc','#ff8d98','#ffb37e','#ffdb92']
sky.forEach((k,i)=>p(0,16*i,200,16,k))
for(let i=0;i<78;i++)line(R(200),R(68),1+R(9),sky[R(6)]+'66')
for(let i=0;i<35;i++){let x=R(200),y=R(35);p(x,y,1,1,'white');if(i%8==0){line(x-1,y,3,ice);p(x,y-1,1,3,ice)}}
circle(lab?46:143,32,16,lab?ice:'#fff3b3')
for(let i=0;i<17;i++){let x=R(200),y=19+R(33);line(x,y,12+R(22),sky[5]);p(x+4,y-2,8+R(7),2,sky[4]);p(x+8,y-4,6,2,sky[4])}
for(let j=0;j<3;j++)for(let x=-4;x<200;){let w=7+R(16),y=38+j*13+R(23),k=(lab?['#34779b','#264577',ink]:['#aa547f','#563e83','#272149'])[j];p(x,y,w,90,k);p(x+2,y-3,w-6,4,k);if(R(3)==1)p(x+4,y-12,1,12,k);for(let a=x+2;a<x+w-1;a+=4)for(let b=y+3;b<90;b+=5)if(R(3))p(a,b,2,2,R(3)?(lab?'#5be0df':'#ffac74'):'#7778bc');x+=w+1}
if(!lab){
for(let x of [9,175]){p(x,31,3,55,ink);p(x-2,28,7,4,ink);p(x-3,18,9,10,ink);p(x-2,19,7,8,gold);p(x+1,14,1,5,ink);p(x-4,17,11,2,ink)}
p(0,78,200,18,ink);p(0,79,200,3,'#91618d');for(let i=0;i<35;i++)line(R(200),84+R(12),R(16),'#5d487a')
for(let i=0;i<7;i++){p(116+10*i,81-5*i,10,20+i*5,'#352650');p(116+10*i,81-5*i,10,2,gold)}
p(177,23,1,28,ink);p(178,23,14,8,'#fc515c');p(178,23,13,2,'#ffaba0')
let sprite=['       #######','     ##bbbbbbb##','    #bbbooooobbb#','   #bbooooooooobb#','   #booobbbbbboob#','  #bbbbbbbbbbbbbbb#','  #bbbbbbb##bbbbbb#','  #bbbbbb#ss#bbbb#','   #bbbbbsssss#ss#','   #bbbsbsssss#ss#','    #bbbsssssssss#','     ##bdssssssd#','     #yyyy#######','    #yyyyyyyyyy#','   #aa#yyyyyyyyy#','  #aaa#yyyyyy#oy#','  #aia#oyyyyy#oy#','  #aaa#oyyyyy#os#','  #aaa#oooooo###','   ####vvvvvv#','      #vvv#vv#','      #vvv#vv#','     #iii##iii#','     ##########']
sprite.forEach((r,j)=>[...r].forEach((a,i)=>{if(a!=' ')p(43+i*2,38+j*2,2,2,{'#':ink,b:'#412846',o:'#b95040',s:'#ffbf87',d:'#ec7e58',y:'#ffb431',a:'#9a4444',v:'#56528a',i:'#fce7bb'}[a])}))
}else{
for(let x of [0,33,70,107,144,182])p(x,0,4,76,ink)
p(0,15,200,3,ink);p(0,64,200,32,ink);p(0,68,200,17,'#456694');p(0,84,200,2,ice);p(0,88,200,3,'#353355')
p(121,0,79,56,'#28284f')
for(let y of [10,32,55])p(121,y,79,3,'#777aad')
for(let i=0;i<14;i++){let h=9+R(9);p(126+i*5,32-h,4,h,[ice,'#a784ff','#f58baa'][R(3)]);line(126+i*5,30,4,ink)}
p(86,55,14,17,ink);p(79,71,28,3,ink);p(54,19,79,43,ink);p(56,21,75,39,'#858bc8');p(58,23,71,35,'#17274e')
for(let i=0;i<6;i++){let h=[7,14,10,18,20,26][i];p(65+i*6,53-h,4,h,i%2?ice:'#48b9cd')}
for(let i=0;i<8;i++)line(105,28+i*3,5+R(14),i%2?'#ab9cff':ice)
for(let j=0;j<6;j++)p(64-j,76+j,54+j*2,1,j%2?'#babadd':ink)
for(let x of [14,33,145,168]){let y=x==145?45:35,k=x%2?'#50ffd4':'#eb80ec';p(x,y,7,24,ink);p(x+1,y,5,22,ice);p(x+2,y+1,3,20,'#4976a7');p(x-1,y,9,2,'white');for(let j=0;j<16;j++){let w=Math.min(11,3+j);p(x+3-w,y+14+j,w*2,1,ink);p(x+4-w,y+14+j,2*w-2,1,j>5?k:ice)}p(x-4,y+23,2,4,'white');for(let j=0;j<6;j++)p(x-2+R(10),y-2-R(12),2,2,k)}
}
if(Number.isInteger(level)){
let accent=['#ffce65','#83fbea','#fb8ea4','#85ceff','#abd579','#ff9563','#bda8ff','#fff091'][level],iv='#faf0c9',dark='#292347',mid='#625d98'
canvas.style.filter='hue-rotate('+[0,-15,30,48,12,25,-28,0][level]+'deg)'
if(lab){
p(59,24,69,33,dark)
for(let i=0;i<6;i++){let y=28+i*5;line(62,y,22+R(10),mid);line(62,y,5+R(15),accent)}
let x=109,y=40
if(level===0){p(101,26,20,27,iv);p(106,25,10,4,mid);for(let j=0;j<4;j++){p(103,31+j*5,3,3,mid);line(108,32+j*5,10,ink)}}
if(level===1){for(let i=0;i<4;i++){p(99+i*7,30-i,5,22+i,mid);p(99+i*7,45-i*5,5,7+i*5,accent)}}
if(level===2){for(let j=0;j<3;j++)for(let i=0;i<3;i++)p(98+i*9,27+j*9,7,7,mid);p(100,38,21,2,accent);p(111,29,2,20,accent);circle(112,32,3,iv)}
if(level===3){circle(x,y,13,iv);circle(x,y,11,dark);p(x,y-8,2,9,accent);p(x,y,7,2,accent);for(let j of [-1,1]){p(x+10*j,y,2,1,iv);p(x,y+10*j,1,2,iv)}}
if(level===4){for(let i=0;i<24;i++){p(98+i,48-Math.round(i*.7)+R(3),1,2,accent);p(98+i,31+Math.round(i*.6),1,1,ice)}}
if(level===5){for(let i=0;i<4;i++)p(97+i*7,46-i*6,7,4,iv);p(118,25,2,5,ice);p(119,25,6,3,accent)}
for(let j=0;j<6;j++)p(61+j*11,54,9,2,j<=phase?ice:mid)
}else{
let x=98
if(level===0||level===6){
p(85,43,48,26,dark);for(let i=0;i<11;i++)p(84+i*2,42-i,50-i*4,1,iv)
for(let i=0;i<5;i++){p(88+i*9,45,5,23,mid);p(88+i*9,45,3,22,iv)}
p(83,68,52,3,mid);p(81,71,56,3,iv);circle(109,39,2,dark)}
if(level===1||level===3){
p(83,32,50,43,ink);p(85,34,46,39,mid);for(let i=0;i<4;i++){p(87,36+i*9,42,7,dark);p(88,36+i*9,40,5,level===1?'#bd7677':'#6775a8');p(103,37+i*9,10,2,iv);p(121,38+i*9,3,1,accent)}
if(level===3){p(91,40,34,22,ink);p(93,42,30,18,'#215780');for(let i=0;i<4;i++)line(95,45+3*i,10+R(14),ice)}}
if(level===2||level===5){
p(87,48,65,23,dark);p(89,49,61,18,accent);p(92,46,55,4,iv);for(let j=0;j<5;j++){p(91+12*j,51,10,9,ink);p(92+12*j,52,8,7,mid)}p(90,63,60,2,iv);for(let j of [99,139]){circle(j,70,5,ink);circle(j,70,2,iv)}p(147,61,4,2,gold)}
if(level===4){for(let j=0;j<4;j++){let u=91+j*11;circle(u,48-j%2*3,4,'#fdbe89');p(u-4,42-j%2*3,9,4,dark);p(u-5,53-j%2*3,10,12,[mid,ice,accent,'#fa8c80'][j]);p(u-4,65-j%2*3,3,9,ink);p(u+1,65-j%2*3,3,9,ink)}}
if(level===7){
for(let i=0;i<24;i++)p(84+R(54),20+R(40),2,2,[gold,ice,accent][R(3)])
p(x-6,33,35,4,iv);p(x-6,36,3,12,gold);p(x+26,36,3,12,gold);p(x-6,48,35,3,gold)
for(let j=0;j<22;j++){let k=Math.floor(j*j/44);p(x+k,32+j,23-k*2,1,'#f6ac35');p(x+k+2,32+j,3,1,iv)}
p(x+9,53,5,10,gold);p(x+3,62,17,3,gold);p(x,65,23,7,ink);p(x+4,67,15,3,iv)}
}
}

}
