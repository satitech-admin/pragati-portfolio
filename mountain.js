// Draw a repeatable mountain skyline at the current screen resolution.
function landscape(){
 const c=document.querySelector('canvas'),g=c.getContext('2d'),w=1440,h=740
 c.width=2880;c.height=1480;g.scale(2,2)
 let seed=127,r=()=> (seed=seed*16807%2147483647)/2147483647
 function gradient(y,Y,...colors){let a=g.createLinearGradient(0,y,0,Y);colors.forEach((v,i)=>a.addColorStop(i/(colors.length-1),v));return a}
 g.fillStyle=gradient(0,570,'#eaf4ff','#fff8ef');g.fillRect(0,0,w,h)
 g.fillStyle=gradient(160,365,'#ffad79','#ffdfb1')
 g.beginPath();g.arc(1085,279,105,0,Math.PI*2);g.fill()
 function pine(x,y,s){
 g.beginPath();g.moveTo(x,y-s)
 for(let k of [1,-1]){
 g.moveTo(x,y-s)
 for(let i=1;i<=13;i++){let b=s*i/13;g.lineTo(x+k*b*(.11+r()*.12),y-s+b);g.lineTo(x+k*b*.056,y-s+b*.86)}
 g.lineTo(x,y+2);g.closePath()}
 g.fill()
 }
 function ridge(points,top,bottom,size){
 let a=[]
 function split(x,y,X,Y,d){if(X-x<=1){a[x]=y;return}let m=x+X>>1,b=(y+Y)/2+(r()-.5)*d;split(x,y,m,b,d*.59);split(m,b,X,Y,d*.59)}
 points.slice(1).forEach(([X,Y],i)=>split(...points[i],X,Y,Math.min(56,(X-points[i][0])*.38)))
 g.fillStyle=gradient(Math.min(...a),620,top,bottom)
 g.beginPath();g.moveTo(0,h);a.forEach((y,x)=>g.lineTo(x,y));g.lineTo(w,h);g.fill()
 if(size)for(let x=0;x<w;x+=1+r()*size*.065)pine(x,a[Math.floor(x)]+4,size*(.15+r()**2)*(.28+.72*Math.min(1,Math.abs(x-940)/390)))
 }
 ridge([[0,525],[590,424],[796,300],[825,317],[907,254],[1020,367],[1130,335],[1220,264],[1260,304],[1440,200]],'#abc5e6','#fff4e8',0)
 ridge([[0,610],[520,493],[759,377],[885,423],[963,383],[1069,415],[1310,299],[1440,258]],'#789ed1','#f1f3fd',0)
 ridge([[0,570],[510,427],[754,471],[936,543],[1170,427],[1270,413],[1440,349]],'#527fb9','#d8e8ff',18)
 ridge([[0,616],[625,535],[843,565],[994,579],[1180,500],[1440,407]],'#355f9c','#a3c3e6',40)
 g.fillStyle=gradient(588,740,'#ffe7d3','#b1cfee','#7da3cc');g.fillRect(0,588,w,152)
 for(let i=0;i<2000;i++){g.fillStyle=r()>.4?'#fff7e964':'#5589c428';g.fillRect(1440*r(),588+152*r(),r()*54,r()*1.8)}
 ridge([[0,715],[330,603],[500,575],[891,682],[984,751],[1100,670],[1285,552],[1440,504]],'#254e86','#183c70',105)
 ridge([[0,650],[450,670],[655,765],[1120,760],[1330,680],[1440,634]],'#123568','#0d284e',208)
 for(let [x,y,s] of [[875,191,15],[929,153,10],[960,202,8],[807,244,7],[1187,167,9]]){
 g.fillStyle='#183867';g.beginPath();g.moveTo(x-s,y-s*.4);g.quadraticCurveTo(x-3,y-s*.32,x,y);g.quadraticCurveTo(x+4,y-s*.6,x+s,y-s*.56);g.quadraticCurveTo(x+3,y-s*.27,x,y+4);g.fill()}
}
landscape()
