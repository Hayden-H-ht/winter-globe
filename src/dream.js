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

  // Cache both cool halos at twice CSS resolution. Rotating a finished
  // transparent texture avoids two live blur filters on every frame.
  let flakeReady=false;
  function centerFlake(){
    if(flakeReady)return;
    const canvas=document.getElementById('center-snowflake-canvas');
    const original=document.createElement('canvas'),near=document.createElement('canvas');
    original.width=original.height=264;
    near.width=near.height=528;
    const branches=original.getContext('2d');
    drawDendriticSnowflake(branches,132,132,114,'#9cc4ff',7.2);
    drawDendriticSnowflake(branches,132,132,114,'#f4f9ff',3.6);
    const inner=near.getContext('2d');
    inner.shadowColor='rgba(219,234,254,.95)';inner.shadowBlur=40;
    inner.drawImage(original,132,132);
    const outer=canvas.getContext('2d');
    outer.shadowColor='rgba(147,197,253,.85)';outer.shadowBlur=96;
    outer.drawImage(near,0,0);
    flakeReady=true;
  }

  function veilDriver(send){
      const vsSrc = `attribute vec2 aPos; varying vec2 vUv; void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`;
      const common = `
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
          for(int i = 0; i < 5; i++){ v += a * noise(p); p *= 2.04; a *= 0.5; }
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
      `;
      // The five octaves of frost, fine grain and haze do not move. Bake them
      // once per viewport and sample them in the live snow and melt shader.
      const fieldSrc = common + `
        void main(){
          float aspect = uRes.x/max(1.,uRes.y);
          vec2 uv=vUv*vec2(aspect,1.);
          vec2 sky=(vUv-.5)*vec2(aspect,1.);
          gl_FragColor=vec4(fbm(uv*4.5),fbm(uv*16.),fbm(sky*3.1),powder(sky,36.,0.,16.));
        }
      `;
      const fsSrc = common + `
        uniform sampler2D uField;
        void main(){
          float aspect = uRes.x / max(1.0, uRes.y);
          vec2 p = (vUv - uOrigin) * vec2(aspect, 1.0);
          // Slightly vertical organic silhouette matching the tree & dome reveal in video 00:02-00:04
          vec2 pElong = vec2(p.x * 1.28, p.y * 0.88);
          float dist = length(pElong);
          vec4 field=texture2D(uField,vUv);
          float n=field.r,fine=field.g;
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

          vec2 snowUV=(vUv-.5)*vec2(aspect,1.);
          float haze=field.b;
          float clear=1.-exp(-dot(snowUV,snowUV)*26.);
          nightVeil+=vec3(.052,.106,.151)*(haze-.39)*(.34+.66*clear);
          float snow=powder(snowUV,19.,uTime*.417,13.34)*.56
                     +powder(snowUV,38.,uTime*.53,37.54)*.39;
          nightVeil+=vec3(.62,.83,1.)*snow*(.24+.76*clear);
          vec3 baseCol=nightVeil;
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
          float speck=field.a;
          rim+=vec3(1.,.834,.584)*speck*exp(-abs(edge-.018)*11.)*1.9;
          vec3 col=baseCol+rim*start;

          gl_FragColor = vec4(col, alphaMask * 0.96);
        }
      `;

      // Place every moving crystal on its own quad. One batch, with the
      // original angles, speeds and six-branch pattern. No full-screen
      // loop over all 22 crystals on each pixel of a tablet.
      const crystals = 22;
      const crystalVS = common + `
        attribute vec2 aPos;
        attribute float aIndex;
        varying vec2 vCrystal, vTint;
        void main(){
          float fk=aIndex, aspect=uRes.x/uRes.y;
          float spd=.045+fract(fk*.31)*.055;
          float mx=fract(hash(vec2(fk,2.3))+sin(uTime*.24+fk)*.009);
          float my=fract(hash(vec2(fk,7.1))-uTime*spd);
          float size=(.014+fract(fk*.47)*.020)*min(1.,.64+aspect*.52);
          vec2 dv=aPos*1.06;
          vUv=vec2(mx,my)+dv*size/vec2(aspect,1.);
          gl_Position=vec4(vUv*2.-1.,0.,1.);
          float ang=uTime*(.134+fract(fk*.19)*.36)+fk;
          float ca=cos(ang),sa=sin(ang);
          vCrystal=vec2(dv.x*ca-dv.y*sa,dv.x*sa+dv.y*ca);
          float falloff=smoothstep(0.,.054,min(my,1.-my));
          vTint=vec2(clamp(.95/(size*uRes.y),.023,.225),(.27+.54*fract(fk*.73))*falloff);
        }
      `;
      const crystalFS = common + `
        varying vec2 vCrystal, vTint;
        void main(){
          if(dot(vCrystal,vCrystal)>1.12)discard;
          vec2 sky=(vUv-.5)*vec2(uRes.x/uRes.y,1.);
          float clear=1.-exp(-dot(sky,sky)*26.);
          float crystal=crystalStar(vCrystal,vTint.x)*vTint.y;
          gl_FragColor=vec4(vec3(.75,.90,1.)*crystal*(.40+.60*clear),0.);
        }
      `;

    // Keep the veil independent of the Three.js drawing buffer. During a cold
    // start it can keep snowing while the models are being built on the page.
    let canvas,gl,ctx,uniforms,bake,drawCrystals,active=false,queued=false,painted=false,calm=false,retired=false;
    let origin=[.5,.5],hover=[.5,.5],epoch=0,start=null,duration=1,last=-1e6;
    const frame=typeof requestAnimationFrame==='function'
      ?fn=>requestAnimationFrame(fn):fn=>setTimeout(fn,16);
    const now=()=>performance.timeOrigin+performance.now();
    function init(surface,software){
      canvas=surface;
      gl=software?null:canvas.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:false,depth:false});
      if(!gl){
        // Some tablet WebViews support 2D only in a worker, but expose
        // a full WebGL context on the page. Try that before the 2D path.
        if(typeof document==='undefined')throw Error('Use page WebGL');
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
      function link(fragment,vertex=vsSrc){
        const program=gl.createProgram();
        gl.attachShader(program,compile(gl.VERTEX_SHADER,vertex));
        gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fragment));
        gl.bindAttribLocation(program,0,'aPos');
        if(vertex===crystalVS)gl.bindAttribLocation(program,1,'aIndex');
        gl.linkProgram(program);
        return program;
      }
      const program=link(fsSrc),field=link(fieldSrc);
      const snow=link(crystalFS,crystalVS),flakes=gl.createBuffer();
      // Submit all three programs before a status query can stall the driver.
      for(const pass of [program,field,snow]){
        if(!gl.getProgramParameter(pass,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pass));
      }
      const vertices=[];
      for(let i=0;i<crystals;i++){
        for(const [x,y] of [[-1,-1],[1,-1],[-1,1],[-1,1],[1,-1],[1,1]])vertices.push(x,y,i);
      }
      gl.bindBuffer(gl.ARRAY_BUFFER,flakes);
      gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
      const quad=gl.createBuffer();
      const time=gl.getUniformLocation(snow,'uTime'),res=gl.getUniformLocation(snow,'uRes');
      drawCrystals=t=>{
        gl.useProgram(snow);
        gl.bindBuffer(gl.ARRAY_BUFFER,flakes);
        gl.vertexAttribPointer(0,2,gl.FLOAT,false,12,0);
        gl.enableVertexAttribArray(1);
        gl.vertexAttribPointer(1,1,gl.FLOAT,false,12,8);
        gl.uniform1f(time,t);
        gl.uniform2f(res,canvas.width,canvas.height);
        // Preserve the exact alpha mask of the opening in the layer below.
        gl.enable(gl.BLEND);
        gl.blendFuncSeparate(gl.ONE,gl.ONE,gl.ZERO,gl.ONE);
        gl.drawArrays(gl.TRIANGLES,0,crystals*6);
        gl.disable(gl.BLEND);
        gl.disableVertexAttribArray(1);
        gl.useProgram(program);
        gl.bindBuffer(gl.ARRAY_BUFFER,quad);
        gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
      };
      gl.bindBuffer(gl.ARRAY_BUFFER,quad);
      gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
      uniforms=['uBurn','uTime','uOrigin','uHover','uRes'].map(name=>gl.getUniformLocation(program,name));
      const fb=gl.createFramebuffer(),map=gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D,map);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      let lastW=0,lastH=0;
      bake=(w,h)=>{
        gl.viewport(0,0,w,h);
        if(w===lastW&&h===lastH)return;
        lastW=w;lastH=h;
        gl.useProgram(field);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
        gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
        gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,map,0);
        if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Frost buffer unavailable');
        gl.uniform2f(gl.getUniformLocation(field,'uRes'),w,h);
        gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
        gl.bindFramebuffer(gl.FRAMEBUFFER,null);
        gl.useProgram(program);
        gl.uniform1i(gl.getUniformLocation(program,'uField'),0);
      };
      gl.clearColor(0,0,0,0);
      canvas.addEventListener('webglcontextlost',()=>{active=false;if(!retired)send('lost')});
    }
    // A matching 2D veil keeps the opening tap-gated in browsers without GL.
    function fallback(t,progress){
      const c=ctx,w=canvas.width,h=canvas.height;
      c.clearRect(0,0,w,h);
      const bg=c.createRadialGradient(.53*w,.48*h,0,.53*w,.48*h,.73*Math.max(w,h));
      bg.addColorStop(0,'#3c3755');bg.addColorStop(.32,'#182c51');bg.addColorStop(1,'#06132f');
      c.globalAlpha=.96;c.fillStyle=bg;c.fillRect(0,0,w,h);
      const fract=x=>x-Math.floor(x);
      for(let k=0;k<22;k++){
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
        drawCrystals(t);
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
        if(stamp-last>=14){draw(stamp);last=stamp}
        if(!calm||start!==null)queue();
      });
    }
    return data=>{
      if(data.surface){init(data.surface,data.software);epoch=data.epoch;calm=data.calm}
      if(data.size){
        if(canvas.width!==data.size[0]||canvas.height!==data.size[1])[canvas.width,canvas.height]=data.size;
        if(gl)bake(...data.size);
        last=-1e6;
      }
      if(data.hover)hover=data.hover;
      if(data.show){painted=false;active=true;start=null;origin=hover=[.5,.5];last=-1e6;send('prepared')}
      if(data.at!==undefined){origin=data.origin;start=data.at;duration=data.duration;active=true;last=-1e6}
      if(data.retire){
        active=false;retired=true;
        gl?.getExtension('WEBGL_lose_context')?.loseContext();
        return;
      }
      if(data.stop){
        active=false;
        // No full-sized buffers in the background once the globe is visible.
        canvas.width=canvas.height=1;
        if(gl)bake(1,1);
      }
      queue();
    };
  }

  const get=id=>document.getElementById(id);
  const overlay=get('intro-overlay'),world=get('world'),flash=get('reveal-flash');
  const begin=get('begin'),skip=get('skip-thaw'),title=get('intro-title');
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duration=calm?180:7600;
  const fixedSurface=typeof OffscreenCanvas==='undefined'&&'WebKitCSSMatrix' in window;
  const epoch=performance.timeOrigin,clock=()=>epoch+performance.now();
  let surface=get('intro-snow-canvas'),post,worker,active=false,opening=null,painted;
  let watchdog,focusTimer,fadeTimer,flashTimer,endTimer,notifyStage;
  function size(){
    const w=innerWidth||1,h=innerHeight||1;
    const ratio=Math.min(devicePixelRatio||1,2,Math.sqrt(2200000/(w*h)));
    return [Math.max(1,Math.round(w*ratio)),Math.max(1,Math.round(h*ratio))];
  }
  function report(value){
    if(value==='prepared')notifyStage?.(82,'正在绘制飘雪');
    if(value==='painted'){
      notifyStage=null;
      clearTimeout(watchdog);
      overlay.classList.remove('waiting-surface');
      painted?.();painted=null;
    }
    if(value==='lost')runLocal(true,true);
  }
  function runLocal(replace=false,software=false){
    clearTimeout(watchdog);
    worker?.terminate();worker=null;
    if(replace){
      const fresh=surface.cloneNode(false);
      surface.replaceWith(fresh);surface=fresh;
    }
    try{
      post=veilDriver(report);
      post({surface,epoch,calm,software,size:size(),show:active,...(opening||{})});
    }catch{
      if(!software)return runLocal(true,true);
      // A browser with no graphics context must still let the user enter.
      post=()=>{};
      painted?.();painted=null;
    }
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
  function prepare(onStage){
    centerFlake();
    notifyStage=onStage;
    notifyStage?.(42,'正在凝结冰霜');
    active=true;opening=null;
    world.classList.add('is-intro');
    overlay.hidden=false;begin.hidden=skip.hidden=true;
    overlay.className='waiting-surface';flash.className='';
    title.classList.remove('fade-in');
    const ready=new Promise(resolve=>{painted=resolve});
    if(!post)createDriver();
    post({show:true,size:size()});
    if(painted)watchdog=setTimeout(()=>{
      if(!painted||!active)return;
      if(!worker)post({retire:true});
      runLocal(true,!worker);
    },6500);
    return ready;
  }
  function arm(){
    if(!active)return;
    title.classList.add('fade-in');
    begin.hidden=false;
  }
  async function hold(){
    await prepare();arm();
    if(active)begin.focus({preventScroll:true});
  }
  function finish(){
    clearTimeout(watchdog);clearTimeout(focusTimer);clearTimeout(fadeTimer);
    clearTimeout(flashTimer);clearTimeout(endTimer);
    if(active&&fixedSurface&&post){
      post({retire:true});post=null;
      const fresh=surface.cloneNode(false);
      surface.replaceWith(fresh);surface=fresh;
    }else if(active)post?.({stop:true});
    active=false;opening=null;notifyStage=null;
    painted?.();painted=null;
    overlay.hidden=begin.hidden=skip.hidden=true;
    world.classList.remove('is-intro','is-focusing');
    flash.classList.remove('active');
  }
  function end(){
    if(!opening)return;
    finish();
    begin.dispatchEvent(new Event('enter'));
  }
  function enter(point){
    if(!active||opening||begin.hidden)return;
    begin.hidden=true;skip.hidden=false;
    overlay.style.setProperty('--tap-x',point.x*100+'%');
    overlay.style.setProperty('--tap-y',(1-point.y)*100+'%');
    overlay.classList.add('primed','revealing');
    opening={at:clock(),duration,origin:[point.x,point.y]};
    post(opening);
    begin.dispatchEvent(new Event('thaw'));
    // Independent completion: even if the rendering thread stops responding,
    // a second tap or the deadline always releases the controls.
    focusTimer=setTimeout(()=>{
      world.classList.add('is-focusing');world.classList.remove('is-intro');
    },duration*.32);
    fadeTimer=setTimeout(()=>{
      overlay.classList.add('fade-out');
      if(!calm)flash.classList.add('active');
    },duration*.776);
    flashTimer=setTimeout(()=>flash.classList.remove('active'),duration*.884);
    endTimer=setTimeout(end,duration);
  }
  function listen(button,action){
    button.addEventListener('touchend',e=>{
      e.preventDefault();
      const p=e.changedTouches[0];
      if(p&&!e.touches.length)action({x:p.clientX/innerWidth,y:1-p.clientY/innerHeight});
    },{passive:false});
    button.onclick=e=>action(e.detail?{x:e.clientX/innerWidth,y:1-e.clientY/innerHeight}:{x:.5,y:.5});
  }
  listen(begin,enter);listen(skip,end);
  begin.dream={prepare,arm,hold,finish,duration};
  window.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
    if(e.key==='Enter'||e.key===' '){
      if(!begin.hidden){e.preventDefault();begin.click()}
      else if(opening){e.preventDefault();end()}
    }else if(e.key==='Escape'&&opening){e.preventDefault();end()}
  });
  begin.addEventListener('pointermove',e=>{
    if(active&&!opening&&!calm&&e.pointerType==='mouse')post({hover:[e.clientX/innerWidth,1-e.clientY/innerHeight]});
  },{passive:true});
  let rescale;
  addEventListener('resize',()=>{
    if(!active)return;
    clearTimeout(rescale);
    rescale=setTimeout(()=>{
      if(!active)return;
      const dims=size();
      if(fixedSurface&&post){
        if(surface.width===dims[0]&&surface.height===dims[1])return;
        // Rebind the small frost program without restarting the melt clock.
        post({retire:true});
        runLocal(true);
      }else post?.({size:dims});
    },90);
  });
})();
