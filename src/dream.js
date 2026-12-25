// Opening adapted from snow_globe_winter_dream_1_已修改.html supplied with the project.
(()=>{
    function drawDendriticSnowflake(ctx, cx, cy, radius, color, lineWidth) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3);
        ctx.lineWidth = lineWidth;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -radius);
        ctx.stroke();

        const tiers = [
          { y: -radius * 0.28, len: radius * 0.20, w: lineWidth * 0.72 },
          { y: -radius * 0.48, len: radius * 0.34, w: lineWidth * 0.78 },
          { y: -radius * 0.68, len: radius * 0.25, w: lineWidth * 0.68 },
          { y: -radius * 0.84, len: radius * 0.14, w: lineWidth * 0.55 }
        ];
        for (const t of tiers) {
          ctx.lineWidth = t.w;
          ctx.beginPath();
          ctx.moveTo(0, t.y);
          ctx.lineTo(-t.len * 0.75, t.y - t.len * 0.68);
          ctx.moveTo(0, t.y);
          ctx.lineTo(t.len * 0.75, t.y - t.len * 0.68);
          ctx.stroke();

          if (t.len > radius * 0.22) {
            ctx.lineWidth = t.w * 0.65;
            ctx.beginPath();
            ctx.moveTo(-t.len * 0.38, t.y - t.len * 0.34);
            ctx.lineTo(-t.len * 0.38, t.y - t.len * 0.58);
            ctx.moveTo(t.len * 0.38, t.y - t.len * 0.34);
            ctx.lineTo(t.len * 0.38, t.y - t.len * 0.58);
            ctx.stroke();
          }
        }
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(0, 0, lineWidth * 1.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    const centerFlakeCanvas = document.getElementById('center-snowflake-canvas');
    // 蓝白双层描边：外圈冰蓝 + 内芯纯白，贴近参考视频里那枚"发冷光"的雪花
    drawDendriticSnowflake(centerFlakeCanvas.getContext('2d'), 132, 132, 114, '#9cc4ff', 7.2);
    drawDendriticSnowflake(centerFlakeCanvas.getContext('2d'), 132, 132, 114, '#f4f9ff', 3.6);

  function veilDriver(send){
      const vsSrc = `attribute vec2 aPos; varying vec2 vUv; void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`;
      const fsSrc = `
        precision highp float;
        varying vec2 vUv;
        uniform float uBurn;
        uniform float uTime;
        uniform vec2 uOrigin;
        uniform vec2 uHover;
        uniform vec2 uRes;

        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
        float noise(vec2 p){
          vec2 i = floor(p), f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
        }
        float fbm(vec2 p){
          float v = 0.0, a = 0.5;
          for(int i = 0; i < 3; i++){ v += a * noise(p); p *= 2.04; a *= 0.5; }
          return v;
        }
        float segment(vec2 p,vec2 a,vec2 b){
          vec2 d=b-a;
          return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));
        }
        // One sixth of a flake, folded symmetrically about its main rib.
        float crystalStar(vec2 p,float aa){
          float r=length(p);
          float angle=abs(mod(atan(p.y,p.x)+.523599,1.047198)-.523599);
          vec2 q=vec2(cos(angle),sin(angle))*r;
          float rib=segment(q,vec2(0.),vec2(.94,0.));
          float twig=segment(q,vec2(.36,0.),vec2(.60,.222));
          twig=min(twig,segment(q,vec2(.61,0.),vec2(.783,.16)));
          twig=min(twig,segment(q,vec2(.806,0.),vec2(.916,.097)));
          float lace=1.-smoothstep(.008,.024+aa,min(rib,twig+.006));
          return .61*lace+.20*exp(-rib*8.)+.31*exp(-r*4.);
        }
        float powder(vec2 p,float scale,float time,float seed){
          p*=scale;
          p.y+=time;
          vec2 cell=floor(p);
          float rank=hash(cell+seed);
          vec2 at=.135+.73*vec2(hash(cell+seed+32.4),hash(cell-82.21));
          at.x+=.072*sin(.86*time+rank*53.);
          vec2 v=fract(p)-at;
          float d=dot(v,v);
          float width=mix(.00018,.00137,rank);
          return exp(-d/width)*(.1+.9*rank*rank)*(.7+.3*sin(seed+57.*rank+.79*time));
        }
        void main(){
          float aspect = uRes.x / max(1.0, uRes.y);
          vec2 p = (vUv - uOrigin) * vec2(aspect, 1.0);
          // Slightly vertical organic silhouette matching the tree & dome reveal in video 00:02-00:04
          vec2 pElong = vec2(p.x * 1.28, p.y * 0.88);
          float dist = length(pElong);
          float n = fbm(vUv * vec2(aspect * 4.5, 4.5));
          float fine = fbm(vUv * vec2(aspect * 16.0, 16.0));
          // uBurn is a screen-space radius; the driver calculates the
          // distance to the farthest corner for this precise point of entry.
          float start=smoothstep(0.,.065,uBurn);
          float ripples=(n-.48)*.094+(fine-.5)*.029;
          float edge=dist-uBurn-ripples*smoothstep(.008,.25,uBurn);
          if(edge<-.085&&start>=1.)discard;

          // Deep midnight-blue snowy night veil matching video 00:01-00:04
          float vig = length(vUv - 0.5);
          vec3 nightVeil = mix(vec3(0.045, 0.135, 0.31), vec3(0.015, 0.055, 0.15), smoothstep(0.1, 0.85, vig));
          float warmOrb = exp(-length((vUv - vec2(0.53, 0.48)) * vec2(aspect, 1.0)) * 3.025);
          float hoverGlow = exp(-length((vUv - uHover) * vec2(aspect, 1.0)) * 5.2) * 0.45;
          nightVeil += vec3(0.32, 0.18, 0.05) * (warmOrb * 0.55 + hoverGlow * 0.35);

          // Falling translucent ice-crystal snowflakes on the dark veil (video 00:01-00:04)
          vec3 flakes = vec3(0.0);
          for(int k = 0; k < 14; k++) {
            float fk = float(k);
            float spd = 0.045 + fract(fk * 0.31) * 0.055;
            float mx = fract(hash(vec2(fk, 2.3)) + sin(uTime * 0.24 + fk) * 0.009);
            float my = fract(hash(vec2(fk, 7.1)) - uTime * spd);
            vec2 dv = (vUv - vec2(mx, my)) * vec2(aspect, 1.0);
            float size=(.014+fract(fk*.47)*.020)*min(1.,.64+aspect*.52);
            if(dot(dv,dv)>1.12*size*size)continue;
            float ang=uTime*(.134+fract(fk*.19)*.36)+fk;
            float ca=cos(ang),sa=sin(ang);
            vec2 rv=vec2(dv.x*ca-dv.y*sa,dv.x*sa+dv.y*ca)/size;
            float crystal=crystalStar(rv,clamp(.95/(size*uRes.y),.023,.225));
            float falloff=smoothstep(0.,.054,min(my,1.-my));
            flakes+=vec3(.75,.90,1.)*crystal*(.27+.54*fract(fk*.73))*falloff;
          }
          vec2 snowUV=(vUv-.5)*vec2(aspect,1.);
          float haze=fbm(snowUV*3.1);
          float clear=1.-exp(-dot(snowUV,snowUV)*26.);
          nightVeil+=vec3(.052,.106,.151)*(haze-.39)*(.34+.66*clear);
          float snow=powder(snowUV,19.,uTime*.417,13.34)*.56
                     +powder(snowUV,38.,uTime*.53,37.54)*.39;
          nightVeil+=vec3(.62,.83,1.)*snow*(.24+.76*clear);
          vec3 baseCol=nightVeil+flakes*(.40+.60*clear);
          if(uBurn<=.001){
            gl_FragColor=vec4(baseCol,.96);
            return;
          }
          // A narrow silver meniscus, amber light below and tiny glints on
          // protruding ice. The centre stays transparent once it has thawed.
          float alphaMask=mix(1.,smoothstep(-.043,.051,edge),start);
          if(alphaMask<=.003)discard;
          float frost=exp(-abs(edge-.007)*158.);
          float warm=exp(-abs(edge-.009)*24.);
          float shimmer=.77+.23*sin(uTime*2.53+fine*17.);
          vec3 rim=vec3(.93,.50,.147)*warm*.70*shimmer;
          rim+=vec3(.33,.62,.84)*frost*(.57+fine*.36);
          rim+=vec3(.065,.151,.24)*exp(-abs(edge-.033)*39.)*n;
          float speck=powder(snowUV,36.,0.,16.);
          rim+=vec3(1.,.834,.584)*speck*exp(-abs(edge-.018)*11.)*1.9;
          vec3 col=baseCol+rim*start;

          gl_FragColor = vec4(col, alphaMask * 0.96);
        }
      `;

    // Keep the veil independent of the Three.js drawing buffer. During a cold
    // start it can keep snowing while the models are being built on the page.
    let canvas,gl,ctx,uniforms,active=false,queued=false,painted=false,calm=false;
    let origin=[.5,.5],hover=[.5,.5],epoch=0,start=null,duration=1,last=-1e6;
    const frame=typeof requestAnimationFrame==='function'
      ?fn=>requestAnimationFrame(fn):fn=>setTimeout(fn,16);
    const now=()=>performance.timeOrigin+performance.now();
    function init(surface){
      canvas=surface;
      gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:false,depth:false});
      if(!gl){
        ctx=canvas.getContext('2d');
        if(!ctx)throw Error('No drawing surface');
        return;
      }
      function compile(type,src){
        const sh=gl.createShader(type);
        gl.shaderSource(sh,src);
        gl.compileShader(sh);
        return sh;
      }
      const program=gl.createProgram();
      gl.attachShader(program,compile(gl.VERTEX_SHADER,vsSrc));
      gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fsSrc));
      gl.linkProgram(program);
      if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
      const loc=gl.getAttribLocation(program,'aPos');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
      uniforms=['uBurn','uTime','uOrigin','uHover','uRes'].map(name=>gl.getUniformLocation(program,name));
      gl.clearColor(0,0,0,0);
      canvas.addEventListener('webglcontextlost',()=>{active=false;send('lost')});
    }
    // A matching 2D veil keeps the opening tap-gated in browsers without GL.
    function fallback(t,progress){
      const c=ctx,w=canvas.width,h=canvas.height;
      c.clearRect(0,0,w,h);
      const bg=c.createRadialGradient(.53*w,.48*h,0,.53*w,.48*h,.73*Math.max(w,h));
      bg.addColorStop(0,'#3c3755');bg.addColorStop(.32,'#182c51');bg.addColorStop(1,'#06132f');
      c.globalAlpha=.96;c.fillStyle=bg;c.fillRect(0,0,w,h);
      const fract=x=>x-Math.floor(x);
      for(let k=0;k<14;k++){
        const x=w*fract(Math.sin(k*127.1+716.91)*43758.5453+Math.sin(.24*t+k)*.009);
        const y=h*fract(Math.sin(k*127.1+2213.07)*43758.5453-t*(.045+fract(k*.31)*.055));
        const r=h*(.014+fract(k*.47)*.020);
        c.save();c.translate(x,y);c.rotate(k+t*(.4+fract(k*.19)));
        const light=c.createRadialGradient(0,0,0,0,0,r);
        light.addColorStop(0,'rgba(200,230,255,.65)');light.addColorStop(1,'rgba(200,230,255,0)');
        c.fillStyle=light;c.beginPath();
        for(let i=0;i<12;i++){
          const a=i*Math.PI/6,d=i%2?r*.35:r;
          c.lineTo(d*Math.sin(a),d*Math.cos(a));
        }
        c.closePath();c.fill();c.restore();
      }
      if(progress>0){
        c.save();c.globalAlpha=1;c.translate(w*origin[0],h*(1-origin[1]));c.scale(h/1.28,h/.88);
        const radius=progress;
        c.beginPath();
        for(let i=0;i<=192;i++){
          const a=i*Math.PI/96,r=radius+Math.min(radius,.036)*(.54*Math.cos(7*a)+.32*Math.sin(13*a)+.14*Math.cos(27*a));
          c.lineTo(r*Math.cos(a),r*Math.sin(a));
        }
        c.closePath();c.lineWidth=.016;c.strokeStyle='#ffb869';c.shadowColor='#ff9d3a';c.shadowBlur=.036*h;
        c.stroke();c.globalCompositeOperation='destination-out';c.fillStyle='#000';c.fill();c.restore();
      }
    }
    function draw(stamp){
      const t=calm?0:(stamp-epoch)*.001;
      // A slow local opening for the first third. Blend the radius into the
      // full diagonal with a continuous velocity, even on tall screens.
      const f=start===null?0:Math.min(1,Math.max(0,(stamp-start)/duration));
      const aspect=canvas.width/canvas.height;
      const reach=Math.hypot(Math.max(origin[0],1-origin[0])*aspect*1.28,
                             Math.max(origin[1],1-origin[1])*.88);
      const width=Math.min(1,aspect);
      const initial=Math.min(.48*width,reach*.45);
      const u=Math.max(0,(f-.20)/.8);
      const burn=initial*f+(reach+.082-initial)*u*u*(1.58-.58*u);
      if(gl){
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(uniforms[0],burn);gl.uniform1f(uniforms[1],t);
        gl.uniform2f(uniforms[2],...origin);gl.uniform2f(uniforms[3],...hover);
        gl.uniform2f(uniforms[4],canvas.width,canvas.height);
        gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
      }else fallback(t,burn);
      if(!painted){painted=true;send('painted')}
    }
    function queue(){
      if(queued||!active)return;
      queued=true;
      frame(()=>{
        queued=false;
        if(!active)return;
        const stamp=now();
        // A steady 50 fps costs less on phones and stays smooth for the
        // slow reveal. The 3D scene is not built during this phase.
        if(stamp-last>=20){draw(stamp);last=stamp}
        if(!calm||start!==null)queue();
      });
    }
    return data=>{
      if(data.surface){init(data.surface);epoch=data.epoch;calm=data.calm}
      if(data.size){
        [canvas.width,canvas.height]=data.size;
        if(gl)gl.viewport(0,0,...data.size);
        last=-1e6;
      }
      if(data.hover)hover=data.hover;
      if(data.show){painted=false;active=true;start=null;origin=hover=[.5,.5];last=-1e6}
      if(data.at!==undefined){origin=data.origin;start=data.at;duration=data.duration;active=true;last=-1e6}
      if(data.stop)active=false;
      queue();
    };
  }

  const get=id=>document.getElementById(id);
  const overlay=get('intro-overlay'),world=get('world'),flash=get('reveal-flash');
  const begin=get('begin'),title=get('intro-title');
  let surface=get('intro-snow-canvas');
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const epoch=performance.timeOrigin;
  const duration=8000;
  const clock=()=>epoch+performance.now();
  let post,worker,active=false,opening=null,stage=0;
  function size(){
    const w=Math.max(innerWidth,1),h=Math.max(innerHeight,1);
    const ratio=Math.min(devicePixelRatio||1,1.5,Math.sqrt(1200000/(w*h)));
    return [Math.max(1,Math.round(w*ratio)),Math.max(1,Math.round(h*ratio))];
  }
  function report(value){
    if(value==='painted')overlay.classList.remove('waiting-surface');
    if(value==='lost')runLocal(true);
  }
  function runLocal(replace=false){
    worker?.terminate();worker=null;
    if(replace){
      const fresh=surface.cloneNode(false);
      surface.replaceWith(fresh);surface=fresh;
    }
    post=veilDriver(report);
    post({surface,epoch,calm,size:size(),show:active,...(opening||{})});
  }
  function createDriver(){
    if(typeof Worker!=='function'||!surface.transferControlToOffscreen)return runLocal();
    let url;
    try{
      const code='const drive=('+veilDriver.toString()+')(value=>postMessage(value));onmessage=e=>drive(e.data);';
      url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
      worker=new Worker(url);
      worker.onmessage=e=>report(e.data);
      worker.onerror=e=>{e.preventDefault();runLocal(true)};
      const target=surface.transferControlToOffscreen();
      post=data=>worker.postMessage(data);
      worker.postMessage({surface:target,epoch,calm,size:size()},[target]);
    }catch{runLocal(true)}
    finally{if(url)URL.revokeObjectURL(url)}
  }
  function hold(){
    active=true;opening=null;stage=0;
    world.classList.remove('is-focusing');world.classList.add('is-intro');
    flash.classList.remove('active');
    overlay.classList.add('waiting-surface');overlay.hidden=false;
    overlay.classList.remove('fade-out','revealing','primed');
    title.classList.remove('fade-in');void title.offsetWidth;title.classList.add('fade-in');
    if(!post)createDriver();
    post({show:true,size:size()});
  }
  function prime(point){
    if(!active||opening||overlay.classList.contains('primed'))return;
    overlay.style.setProperty('--tap-x',point.x*100+'%');
    overlay.style.setProperty('--tap-y',(1-point.y)*100+'%');
    overlay.classList.add('primed');
  }
  function enter(point){
    if(!active||opening)return;
    prime(point);
    opening={at:clock(),duration,origin:[point.x,point.y]};
    overlay.classList.add('revealing');
    post(opening);
  }
  function finish(){
    if(active)post({stop:true});
    active=false;opening=null;stage=0;overlay.hidden=true;
    world.classList.remove('is-intro','is-focusing');
    flash.classList.remove('active');
  }
  function advance(){
    if(!opening)return false;
    const elapsed=clock()-opening.at;
    if(stage===0&&elapsed>=.32*duration){
      stage=1;world.classList.add('is-focusing');world.classList.remove('is-intro');
    }
    if(stage===1&&elapsed>=.776*duration){
      stage=2;overlay.classList.add('fade-out');
      if(!calm)flash.classList.add('active');
    }
    if(stage===2&&elapsed>=.884*duration){
      stage=3;flash.classList.remove('active');
    }
    if(elapsed<duration)return false;
    finish();return true;
  }
  begin.dream={duration,hold,prime,enter,advance,finish,ready:()=>world.classList.add('ready')};
  // Keep the first click, even before the main scene has finished loading.
  begin.onclick=e=>{
    begin.earlyTap??=e.detail?{x:e.clientX/innerWidth,y:1-e.clientY/innerHeight}:{x:.5,y:.5};
    prime(begin.earlyTap);
  };
  begin.addEventListener('pointermove',e=>{
    if(active&&!opening&&!calm&&e.pointerType==='mouse')post({hover:[e.clientX/innerWidth,1-e.clientY/innerHeight]});
  },{passive:true});
  addEventListener('resize',()=>{if(active)post({size:size()})});
  const direct=/^#(?:globe|baker|bear|deer|house|lamp|bells|rose)$/.test(location.hash)||location.pathname==='/baker';
  if(history.state?.globePreview?.wasPlaying??direct){begin.hidden=true;finish()}
  else hold();
})();
