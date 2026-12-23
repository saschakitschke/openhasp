// Bilder für die Miniaturwelt-Jury. Aufruf: node shots.js <Adresse oder Pfad der index.html> [Ausgabeordner]
// Beispiel: node shots.js http://localhost:8765/index.html ./jury
// Playwright und Chromium sind in der Umgebung vorinstalliert (nicht neu installieren).
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{
  let url=process.argv[2];const out=process.argv[3]||'jury';if(!url){console.error('Adresse der App fehlt');process.exit(2)}
  if(!/^https?:|^file:/.test(url))url='file://'+path.resolve(url);fs.mkdirSync(out,{recursive:true});
  const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const run=async(name,vp,shots)=>{const p=await(await b.newContext({viewport:vp,deviceScaleFactor:1.5})).newPage();const er=[];p.on('pageerror',e=>er.push(String(e.message).slice(0,200)));
    await p.goto(url);await p.waitForTimeout(500);
    await p.evaluate(()=>{const I=(kind,name,key)=>({k:'cat',ref:'',kind,name,spur:'H0',epoche:'IV',maker:'',set:'',key});state.zug=[{id:'jury',name:'Jury',view:'schraeg',gleis:300,items:[I('Lok','BR 218','di'),I('Güterwagen','Gedeckt','ge'),I('Güterwagen','Kessel','ke')]}];state.zugSel='jury';go('zug')});
    await p.waitForFunction(()=>typeof ZT!=='undefined'&&ZT.scenRoot&&ZT.units.length,null,{timeout:240000});await p.waitForTimeout(2500);
    await p.evaluate(()=>{ZT.windOff=true;document.getElementById('zgFullBtn').click();document.getElementById('zgView').classList.add('quiet')});await p.waitForTimeout(800);
    for(const s of shots){await p.evaluate(s=>{const u=ZT.units[0].body.position,q=ZT.path,n=q.length;let bi=0,bd=1e9;for(let i=0;i<n;i+=4){const d=(q[i][0]-u.x)**2+(q[i][1]-u.z)**2;if(d<bd){bd=d;bi=i}}
        const P=q[bi],tx=P[2],tz=P[3],nx=-tz,nz=tx;let c,t;
        if(s.k==='oben'){c=[u.x,u.y+260,u.z+40];t=[u.x,u.y,u.z]}
        else if(s.k==='tisch'){c=[-60,430,400];t=[0,0,0]}
        else if(s.k==='preiser-quer'){c=[u.x+nx*9+tx*4,u.y+1.9,u.z+nz*9+tz*4];t=[u.x,u.y+1.9,u.z]}
        else{const ah=(q[(bi+44)%n][5]||0);c=[u.x+tx*22+nx*3.2,Math.max(u.y,ah)+1.9,u.z+tz*22+nz*3.2];t=[u.x,u.y+1.9,u.z]} /* 19 mm über Schienenoberkante = Augenhöhe 1:87 */
        const f=()=>{ZT.cam.fov=s.fov;ZT.cam.updateProjectionMatrix()};f();ZT.cam.position.set(c[0],c[1],c[2]);ZT.ctl.target.set(t[0],t[1],t[2]);ZT.ctl.update();f();ZT.r.shadowMap.needsUpdate=true;ZT.r.render(ZT.scene,ZT.cam)},s);
      await p.waitForTimeout(700);await p.evaluate(s=>{ZT.cam.fov=s.fov;ZT.cam.updateProjectionMatrix();ZT.r.render(ZT.scene,ZT.cam)},s);
      await p.screenshot({path:path.join(out,name+'_'+s.k+'.png')})}
    console.log(name,'Seitenfehler:',JSON.stringify(er));await p.close()};
  await run('pc',{width:1280,height:720},[{k:'tisch',fov:48},{k:'oben',fov:30},{k:'preiser-laengs',fov:40},{k:'preiser-quer',fov:40}]);
  await run('handy',{width:390,height:780},[{k:'tisch',fov:60},{k:'preiser-laengs',fov:40}]);
  await b.close()})().catch(e=>{console.error(e);process.exit(1)});
