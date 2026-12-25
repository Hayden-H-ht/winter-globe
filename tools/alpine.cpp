// Build the original cylindrical panorama or use --terrain to bake height
// and material maps for the three 3D mountain ranges.
// From project root: g++ -O3 -std=c++17 -fopenmp tools/alpine.cpp -o tools/alpine.exe -ljpeg -lpng
// Run ../tools/alpine.exe --terrain inside src/ to update relief.png and crags.jpg.
// Without arguments, regenerates the legacy atlases and villages.json.
#include <cstdint>
#include <cmath>
#include <algorithm>
#include <vector>
#include <cstdio>
#include <string>
#include <random>
#include <jpeglib.h>
#include <png.h>
using namespace std;
constexpr int W=16320,H=768,P=16;
constexpr float pi=3.14159265f, tau=pi*2.f;
struct RGB{
 float r,g,b;
 RGB operator*(float a)const{return {r*a,g*a,b*a};}
 RGB operator+(RGB b2)const{return {r+b2.r,g+b2.g,b+b2.b};}
};
RGB image[W][H];
int top[W];
inline float sat(float a){return clamp(a,0.f,1.f);}
inline float cubic(float x){return x*x*(3-2*x);}
inline float fade(float a,float b,float x){return cubic(sat((x-a)/(b-a)));}
template<typename T> inline T mix(T x,T y,float a){return x*(1-a)+y*a;}
uint32_t h2(int x,int y){
 uint32_t r=0x716421b5u*uint32_t(x)+0x386f82b1u*uint32_t(y);
 r=(r^(r>>16))*0x7feb352du;r=(r^(r>>15))*0x846ca68bu;return (r^(r>>16));
}
float rnd(int a,int b){return (h2(a,b)>>8)*(1.f/16777216.f);}
inline float grad(uint32_t i, float x,float y){
 static const float u[8]={1,-1,0,0,.7071f,-.7071f,.7071f,-.7071f};
 static const float v[8]={0,0,1,-1,.7071f,.7071f,-.7071f,-.7071f};
 return u[i&7]*x+v[i&7]*y;
}
float perlin(float x,float y){
 int i=floorf(x),j=floorf(y);
 x-=i;y-=j;
 return 1.72f*mix(mix(grad(h2(i,j),x,y),grad(h2(i+1,j),x-1,y),cubic(x)),
     mix(grad(h2(i,j+1),x,y-1),grad(h2(i+1,j+1),x-1,y-1),cubic(x)),cubic(y));
}
float fb(float x,float y,int oct=4){
 float f=0,k=.61;
 for(int i=0;i<oct;i++){
   f+=k*perlin(x,y);k*=.51;
   float t=x*1.73f-y*1.17f;y=x*1.17f+y*1.73f+15.37f;x=t-2.6;
 }
 return f;
}
float ridge(float x,float y,int oct){
 float v=0,w=1,k=.675f;
 for(int i=0;i<oct;i++){
   float n=1-abs(perlin(x,y));n*=n*w;
   v+=k*n;w=sat(n*1.94f+.12f);k*=.485;
   float u=x*1.84f-y*.92f;y=x*.92f+y*1.84f+6.17f;x=u+1.13f;
 }
 return v;
}
inline float view(int x){return (x-W*.5f)*(tau/W);}
inline int wrap(int x){return (x+W)%W;}
float mountains(float x,float z,int layer){
 // z goes from the distant skyline towards the valley.
 float f=layer==0?480.f:layer==1?761.f:891.f;
 float s=x/f+4.21f+layer*32.31f,d=z/f+layer*19.733f;
 float along=(z-395.f)/450.f;
 float range=1.f-along*along*.82f;
 float u=s+.073f*fb(s*2.81f,d*2.81f,3)+.009f*perlin(s*13.f,d*9.21f);
 float v=d+.067f*fb(s*2.59f-7,d*2.23f+3,3)+.012f*perlin(s*7,d*6.19f);
 float base=fb(s*.91f+55.f,d*.97f+9.41f,3)+.22f*perlin(s*2.9f,d*2.27f);
 float spires=ridge(u*1.53f,v*1.32f,8);
 float alt=range*.66f+.31f*base+.407f*spires-.32f;
 return alt;
}
// Keep a top-down map for each range. Horizontal samples run around the
// lake, vertical samples run down the mountain towards the viewer.
constexpr int columns=W/4,rows=128,sw=2*columns,sh=3*rows;
vector<uint8_t> elevation,stoneColor;
uint8_t byteValue(float);
void peaks(int layer,bool terrain){
 const int D=964;
 vector<float> field(W*D);
 #pragma omp parallel for schedule(dynamic,16)
 for(int x=0;x<W;x++){
   float a=view(x),fadeout=fade(.43f,.84f,abs(a));
   float breadth=.89f+.113f*cosf(a*9-.4f)+.093f*sinf(a*21-1.5f);
   float valley=.92f+.10f*sinf(a*24+.8f);
   float peak=layer==0?325:layer==1?427:262;
   peak*=mix(valley,(layer==0?1.27f:1.50f)*breadth,fadeout);
   for(int z=0;z<D;z++){
     float value=mountains(x,z,layer);
     if(x>W-768)value=mix(value,mountains(x-W,z,layer),fade(W-768,W,x));
     field[x*D+z]=peak*value-(layer==2?36:0);
   }
 }
 // Directional moonlight. Project terrain into the valley to cast real
 // shadows, then shade snow and exposed gneiss from the local slope.
 vector<uint8_t> shade(W*D);
 #pragma omp parallel for
 for(int z=0;z<D;z++){
   float line=-900;
   for(int x=-1800;x<W;x++){
     int p=wrap(x)*D+z;
     float alt=field[p];
     if(x>=0)shade[p]=(uint8_t)(255*fade(-.15f,9.f,line-alt));
     line=max(line,alt)-.61f;
   }
 }
 auto rock=[&](int x,int z){
     int p=x*D+z,tilt=wrap(x-1)*D,right=wrap(x+1)*D;
     float alt=field[p];
     float dx=(field[right+z]-field[tilt+z])*.5f;
     float dz=(field[p+1]-field[p-1])*.5f;
     float slope=dx*dx+dz*dz,ny=1.f/sqrtf(1+slope);
     float light=sat((.58f+dx*.92f-dz*.32f)*.887f*ny);
     float relief=1.f-shade[p]/255.f;
     float broad=field[wrap(x-6)*D+z]+field[wrap(x+6)*D+z]-2*alt;
     float powder=.73f*perlin(.037f*x+3.f,.023f*z)+.35f*perlin(.24f*x,.19f*z)+.2f*rnd(x,z);
     float snow=fade(.21f,.57f,ny+.14f*powder+.002f*broad+.09f*sat(alt/280.f));
     float ao=.88f-.13f*clamp(broad*.12f,-1.f,1.f);
     float high=.25f+.75f*fade(35.f,255.f,alt);
     float depth=sat(float(870-z)/820.f);
     float fog=layer==0?.57f:layer==1?.155f:.082f;
     fog+=depth*depth*.15f;
     float rim=fade(.51f,.93f,light)*relief;
     RGB ice=RGB{44,77,135}*(.59f+.36f*ny+.26f*light+.073f*powder)
        +RGB{118,126,119}*(light*(.09f+.91f*relief))+RGB{38,23,16}*(rim*.81f);
     RGB stone=RGB{11,24,56}*(.71f+.3f*ny+.17f*powder)
        +RGB{44,61,85}*(light*(.19f+.81f*relief));
     RGB col=mix(stone,ice,snow)*ao;
     col=mix(col,RGB{105,147,201},fog);
     col=mix(col,RGB{85,123,170},(1-high)*.88f);
     col=col+RGB{35,39,40}*((1-high)*(.55f+.55f*perlin(x*.007f,z*.006f)));
     return col;
 };
 if(terrain){
   #pragma omp parallel for
   for(int j=0;j<sh;j++){
     int z=2+int((D-5)*(j+.5f)/sh);
     for(int i=0;i<sw;i++){
       RGB color=rock(2*i,z);
       int idx=((layer*sh+j)*sw+i)*3;
       for(float f:{color.r,color.g,color.b})stoneColor[idx++]=byteValue(f);
     }
   }
   for(int j=0;j<rows;j++){
     int z=2+int((D-5.f)*j/(rows-1));
     for(int i=0;i<columns;i++){
       float v=field[4*i*D+z];
       elevation[(layer*rows+j)*columns+i]=byteValue(v/3.16f);
     }
   }
   return;
 }
 #pragma omp parallel for
 for(int x=0;x<W;x++){
   int last=0;
   float prev=0;
   for(int z=D-2;z>3;z--){
     int p=x*D+z;
     float alt=field[p];
     if(alt<=prev)continue;
     int until=clamp(int(alt+.5f),0,H-1);
     if(until<=last)continue;
     RGB col=rock(x,z);
     for(int y=last;y<until;y++)image[x][y]=col;
     last=until;prev=alt;
   }
   top[x]=max(top[x],last);
 }
}
inline void draw(int x,int y,RGB c,float a=1){
 if(y<0||y>=H)return;
 x=wrap(x);image[x][y]=mix(image[x][y],c,sat(a));top[x]=max(top[x],y+1);
}
void stroke(float x,float y,float X,float Y,float r,RGB c,float a=1){
 float dx=X-x,dy=Y-y,inv=1/max(.0001f,dx*dx+dy*dy);
 for(int j=floorf(min(y,Y)-r);j<=ceilf(max(y,Y)+r);j++)
 for(int i=floorf(min(x,X)-r);i<=ceilf(max(x,X)+r);i++){
    float k=sat(((i-x)*dx+(j-y)*dy)*inv);
    float u=i-x-dx*k,v=j-y-dy*k;
    draw(i,j,c,a*sat(.52f+r-sqrtf(u*u+v*v)));
 }
}
void shine(float x,float y,int R,RGB c){
 for(int i=-R;i<=R;i++)for(int j=-R;j<=R;j++){
   int u=roundf(x)+i,v=roundf(y)+j;
   if(v>=0&&v<H)image[wrap(u)][v]=image[wrap(u)][v]+c*expf(-(i*i+j*j)*4.27f/(R*R));
 }
}
mt19937 rng(2145);
float randf(float a=0,float b=1){return a+(b-a)*float(rng())/rng.max();}
void spruce(float x,float y,float h,RGB c,float light=0){
 float lean=randf(-.053,.053)*h;
 stroke(x,y,x+lean,y+h,.44,c);
 float width=randf(.125f,.21f);
 for(float v=.04f;v<.96f;v+=randf(.04,.1)){
   float b=x+lean*(1-v),z=y+h*(1-v);
   for(int s:{-1,1}){
     float t=h*width*(.14f+v)*randf(.59f,1.21f);
     float f=randf(.78f,1.14f);
     stroke(b,z,b+s*t,z-t*f,.31f+t*.16f,c*randf(.86,1.13));
     if(light>0&&t>1.2f)stroke(b+s*t*.41f,z-t*f*.41f+t*.164f,b+s*t,z-t*f+t*.13f,.31+t*.051f,RGB{144,187,231},light*randf(.43,1.f));
   }
 }
}
void woods(){
 for(int layer=0;layer<4;layer++){
   float coast[W];
   for(int x=0;x<W;x++){
     float a=view(x);
     float range=fade(.44,.80,abs(a));
     float skirt=151.f-39*layer+range*(125-33*layer);
     float offset=layer*5.91f;
     float rolling=.61f+.176f*sinf(a*11+offset)+.12f*cosf(a*26+offset*1.52f)+.07f*sinf(51*a-offset);
     float edge=skirt*rolling+5*sinf(111*a-2*offset)+3*cosf(192*a-offset);
     coast[x]=max(1.f,edge);
     for(int y=0;y<coast[x];y++){
       float n=fb(x*.007f,y*.029f+offset,3);
       RGB tint=RGB{25,57,101}*(1.f-layer*.168f);
       float cloud=.12f+.61f*fade(edge-3,edge-77,y)+n*.18f;
       RGB fog=RGB{88,132,183}*(1.f-.12f*layer);
       draw(x,y,mix(tint,fog,cloud)+RGB{9,12,16}*rnd(x,y));
     }
   }
   for(float x=0;x<W;x+=randf(.73f,2.7f)){
     float h=randf(4,13+layer*5.61f);
     float y=coast[int(x)];
     spruce(x,y-randf(.5,11),h,RGB{30,56,97}*randf(.78f,.98f)*(1.12f-layer*.18f),.035f+layer*.026f);
   }
   if(layer<3)for(int x=0;x<W;x++){
     float a=view(x);
     for(int y=1;y<top[x];y++){
       float b=(y-64.f-56.f*sinf(a*12-layer*3.6f)-17.f*cosf(a*52.f+layer))/(23.f+9.f*cosf(34.f*a));
       image[x][y]=mix(image[x][y],RGB{148,185,220},.22f*expf(-b*b)*(.68f+.28f*cosf(a*56.6f+layer*3.2f)));
     }
   }
 }
}
// The village shares the terrain's cylindrical coordinates. Its silhouettes,
// pools of lamplight, chimney stacks and quays are drawn back to front in
// one offline pass. Only the small changing light fields are sampled at run time.
constexpr int LH=192,LW=3072,X0=(W-LW)/2;
RGB details[LH][LW];
struct Flue{float x,y;};
vector<Flue> flues;
constexpr RGB night{12,24,44},powder{165,196,225};
void line(float x,float y,float dx,float dy,float r,RGB c,float a=1){
 stroke(x,y,x+dx,y+dy,r,c,a);
}
// Convex quads and triangles with a one-texel coverage ramp at the edge.
struct Pt{float x,y;};
void face(initializer_list<Pt> vertices, RGB c, float amount=1){
 float bottom=H,topY=0;
 for(auto p:vertices){bottom=min(bottom,p.y);topY=max(topY,p.y);}
 for(int y=(int)ceilf(bottom);y<=topY;y++){
   float x1=W,x2=0;
   Pt a=vertices.begin()[vertices.size()-1];
   for(auto b:vertices){
     if(y>=min(a.y,b.y)&&y<=max(a.y,b.y)&&a.y!=b.y){
       float x=mix(a.x,b.x,(y-a.y)/(b.y-a.y));
       x1=min(x1,x);x2=max(x2,x);
     }
     a=b;
   }
   for(int i=(int)floorf(x1);i<=ceilf(x2);i++)
     draw(i,y,c*(.948f+rnd(i,y)*.1f),sat(min(i-x1,x2-i)+.55f)*amount);
 }
}
void window(float x,float y,float w,float h,float power){
 RGB candle=randf()<.25f?RGB{255,211,138}:RGB{255,169,79};
 line(x,y,-.1f,h,w+.54f,night);
 if(power<=0)return;
 shine(x,y+.5f*h,int(1+w*4.1),RGB{113,51,12}*power);
 line(x,y,0,h,w,candle*power);
 if(w>1.29f)line(x,y-.5f,0,h+1,.22f,RGB{85,43,12},.80f);
 line(x-w-.39f,y-.91f,w*2.1f+.8f,0,.42f,candle,power*.52f);
}
void lodge(float x,float y,float r,bool chimney=true){
 // Project two walls and a gabled roof. Vary yaw, eaves and floor count
 // independently so that the cabins do not repeat across the slope.
 float flip=randf()<.55f?1.f:-1.f;
 float side=randf(.19f,.62f);
 float a=x-flip*r,b=x+flip*r,c=mix(a,b,side),g=(c+b)*.5f;
 float floors=r>12&&randf()<.51f?2:1;
 float h=r*randf(.65f,.97f)*(floors>1?1.54f:1);
 float z=y+h,peak=z+abs(c-b)*randf(.39f,.57f),rear=peak+(c-a)*.1f*flip;
 float lift=rear-peak;
 RGB wood=mix(RGB{32,39,57},RGB{95,85,79},randf(.17f,.89f));
 if(randf()<.16f)wood=RGB{104,116,130};
 line(a-flip*2,y,flip*(2*r+5),-.45f,r*.119f,night,.83f);
 face({{a,y+.5f},{c,y-.48f},{c,z},{a,z+lift}},wood*.64f);
 face({{c,y-.5f},{b,y+.33f},{b,z+.5f},{g,peak},{c,z}},wood);
 line(c,y,0,h,.65f,night,.82f);
 line(b,y,0,h,.57f,night,.75f);
 if(floors>1)line(c,y+.48f*h,b-c,.5f,.91f,night,.77f);
 for(int j=0;j<floors;j++){
   float Y=y+(.22f+.48f*j)*h;
   int windows=abs(c-b)>16?3:2;
   float w=r*(j==1?.061f:.074f),l=r*randf(.137f,.213f);
   for(int k=0;k<windows;k++){
     float u=(k+.55f)/windows,X=mix(c,b,u);
     float intensity=randf()<.23f&&k!=0?0:randf(.85f,1.34f);
     window(X,Y+u*.3f,w,l,intensity);
   }
   for(int k=0;k<(side>.41f?2:1);k++){
     float u=k==0?.62f:.235f;
     window(mix(a,c,u),Y+(1-u)*lift,.87f*w,l,randf()<.76f?randf(.68f,1.2f):0);
   }
 }
 if(peak-z>5.9f&&randf()<.79f)window(g,z-.23f,.064f*r,.115f*r,randf(.79f,1.27f));
 float q=g-(c-a);
 float e=c-flip*r*.186f,m=b+flip*r*.168f;
 float th=max(.92f,r*.153f);
 line(e,z-1,g-e,peak-z,th,night);
 line(g,peak-1,m-g,z-peak,th,night);
 line(a-flip*1.2f,z+lift-1,e-a+flip*1.2f,-lift,th*.95f,night);
 RGB slate=flip<0?RGB{90,126,166}:RGB{116,150,186};
 float t=randf(.83f,1.14f);
 face({{a-flip*r*.168f,z+lift},{q,rear},{g,peak},{e,z}},slate*t);
 line(q,rear,g-q,peak-rear,.80f,powder,t*.76f);
 line(a-flip*r*.168f,z+lift,e-a+flip*r*.168f,-lift,.63f,slate*1.21f);
 line(e,z,g-e,peak-z,th*.54f,powder,t*.93f);
 line(g,peak,m-g,z-peak,th*.54f,slate*1.15f);
 if(chimney&&r>9.6f&&randf()<.78f){
   float X=mix(q,g,randf(.16f,.64f)),Y=peak+r*randf(.18f,.38f);
   float width=max(.84f,r*.079f);
   line(X,peak-.134f*r,0,Y-peak+.134f*r,width,night);
   line(X-width,Y,width*2,0,.8f,RGB{42,48,65});
   line(X-width,Y+.95f,width*2,0,.52f,powder);
   if(randf()<.58f)flues.push_back({X,Y+1});
 }
 if(r>11){
   shine(x,y+3,int(r*1.22f),RGB{59,28,9});
   line(b-r*.24f,y-.32f,r*.94f,.2f,.76f,powder,.6f);
 }
}
void belfry(float x,float y,float r){
 const RGB plaster{126,133,150},cap{45,67,103};
 float z=y+r*4.94f;
 face({{x-r,y},{x+r,y},{x+r,z},{x-r,z}},plaster*.91f);
 face({{x-r,y},{x-r*.48f,y},{x-r*.48f,z},{x-r,z}},plaster*.61f);
 for(float k:{1.3f,2.26f,3.83f,4.81f}){
   line(x-r*1.1f,y+k*r,r*2.22f,0,.91f,night);
   line(x-r*1.1f,y+k*r+1.f,r*2.22f,0,.54f,powder);
 }
 for(int j=-1;j<=1;j++)window(x+.49f*r*j+.13f*r,z-.86f*r,r*.118f,r*.52f,1.36f);
 float cy=z-r*1.84f;
 line(x+1,cy,0,.2f,r*.608f,night);
 shine(x+1,cy,16,RGB{160,87,30});
 line(x+1,cy,0,.2f,r*.416f,RGB{255,230,155});
 line(x+1,cy,-.18f*r,.23f*r,.61f,night);
 line(x+1,cy,.23f*r,.04f*r,.6f,night);
 float tip=z+r*4.22f;
 face({{x-r*1.28f,z},{x,tip},{x+r*1.28f,z}},cap);
 face({{x-r*1.28f,z},{x,tip},{x-.18f*r,z}},powder*.67f);
 line(x-1.24f*r,z,r*1.24f,tip-z,.82f,powder);
 line(x-1.25f*r,z,r*2.52f,0,.89f,night);
 line(x,tip,0,r*.78f,.51f,RGB{218,205,162});
 line(x,tip+r*.8f,0,0,.92f,RGB{255,233,165});
 shine(x,tip+6,8,RGB{88,55,22});
}
struct Hamlet{float azimuth,width,height;int rows;};
constexpr Hamlet villages[]={
 {-.492f,81,21,1},{-.391f,161,57,3},{-.277f,91,35,2},
 {-.163f,137,43,2},{-.067f,54,20,1},{.045f,77,31,2},
 {.142f,119,46,3},{.224f,68,21,1},{.323f,166,60,3},{.438f,103,31,2}
};
float apron(float a){
 return 6.6f+2.3f*sinf(35*a)+1.83f*sinf(83*a+1.5f)+1.26f*sinf(158*a+.17f);
}
void village(){
 rng.seed(152333);
 for(int i=0;i<W;i++){
   float a=view(i),rise=fade(.442f,.68f,abs(a));
   float edge=apron(a)+rise*(22+12*sinf(23*a)+8*cosf(74*a))+randf(-1,1);
   for(int j=0;j<edge;j++)draw(i,j,mix(RGB{10,23,42},RGB{77,106,145},fade(edge-6,edge,j)));
   if(randf()<.155f*rise+.038f)spruce(i,edge-4,randf(12,44),RGB{10,25,48},.21f);
 }
 for(auto v:villages){
   float x=W*.5f+v.azimuth*W/tau,r=v.width;
   auto slope=[v,x,r](float i){
     float a=i/r;
     float range=max(0.f,1-a*a);
     return 5+range*(v.height*(.9f+.157f*sinf(x+i*.031f))+
       11.f*perlin(i*.029f,x/30.f)+4*perlin(i*.086f,x/37.f));
   };
   shine(x,35,roundf(r*1.34f),RGB{25,12,4});
   for(int i=-r;i<r;i++){
     float edge=slope(i);
     for(int y=0;y<edge;y++){
       float n=fb(i*.024f,y*.169f,3);
       RGB ground=mix(RGB{21,37,63},RGB{85,111,140},.24f+.46f*y/edge+n*.44f);
       draw(x+i,y,ground);
     }
   }
   for(int row=0;row<v.rows;row++){
     float frac=v.rows==1?.45f:1.f-row*.83f/(v.rows-1);
     float pos=-r+randf(3,17);
     while(pos<r-12){
       float size=randf(8.1f,13.9f)*(1.26f-.47f*frac);
       pos+=size;
       float u=x+pos,h=max(apron(view(u))+1,5+slope(pos)*frac+randf(-4,3));
       if(randf()<.22f)spruce(u,h-1,randf(15,44),{8,24,44},.3f);
       else lodge(u,h,size);
       pos+=size+randf(2.6,13.6);
     }
     for(int j=0;j<int(r/12);j++){
       float off=randf(-r,r),u=x+off;
       float y=max(6.f,4+frac*slope(off)-randf(0,4));
       if(randf()<.46f)spruce(u,y,randf(12,29),{11,29,48},.32f);
       else line(u,y,randf(3,13),randf(-.7f,.7f),.63f,powder,.62f);
     }
     if(v.azimuth==.323f&&row==1){
       float place=x+7;
       lodge(place-24,25,18,false);belfry(place,27,8.5f);
     }
   }
   for(float i=-r*.96f;i<r;i+=randf(11,34)){
     float X=x+i,h=apron(view(X))+.23f;
     if(randf()<.17f){spruce(X,h,randf(12,34),{8,19,34},.22f);continue;}
     if(randf()<.44f)continue;
     line(X,h,0,6,.59f,night);
     line(X,h+6,0,.5f,1.13f,RGB{255,234,165});
     shine(X,h+6,12,RGB{146,73,21});
     shine(X,h+1,6,RGB{94,54,31});
   }
 }
 for(int i=0;i<W;i++){
   float edge=apron(view(i))+.7f*randf();
   float coastWeight=fade(.69f,.47f,abs(view(i)));
   for(int y=0;y<edge;y++){
     RGB ground=RGB{10,22,41}+RGB{21,34,43}*rnd(i,y);
     if(y+1>=edge)ground=RGB{121,153,184}*(.53f+.55f*rnd(i,0));
     draw(i,y,ground,.45f+.54f*coastWeight);
   }
 }
 // Recover the light from the final, occlusion-tested window pixels.
 // Integrating only the lit windows prevents a second mountain silhouette.
 vector<float> flux(LW);
 for(int i=0;i<LW;i++)for(int j=0;j<LH;j++){
   RGB color=image[i+X0][j];
   float lit=sat((color.r-color.b-18)/110)*fade(57,161,color.r);
   details[j][i].r=lit;flux[i]+=lit*expf(-j*.025f);
 }
 for(auto p:flues){
   for(int j=1;j<51;j++){
     int y=int(p.y)+j;if(y>=LH)break;
     float u=j/51.f;
     float cx=p.x-X0+12*u*u+u*4*sinf(u*6+p.x);
     float radius=1.3f+u*10.2f;
     for(int i=roundf(cx)-24;i<=roundf(cx)+24;i++)if(i>=0&&i<LW){
       float d=(i-cx)/radius;
       details[y][i].g+=expf(-d*d)*fade(.01f,.14f,u)*fade(.98f,.1f,u);
     }
   }
 }
 for(int j=0;j<LH;j++)for(int i=0;i<LW;i++){
   float radius=1.25f+j*.093f,weight=0,total=0;
   for(int k=-int(2*radius);k<=int(2*radius);k++){
     float gain=expf(-k*k/(radius*radius));
     total+=gain*flux[clamp(i+k,0,LW-1)];weight+=gain;
   }
   details[j][i].b=1-expf(-total/weight*.49f);
 }
 // Export the same terraces for hit testing and pyrotechnic launch sites.
 FILE *coords=fopen("villages.json","wb");
 if(!coords){perror("villages.json");exit(1);}
 fprintf(coords,"[\n");
 bool first=true;
 for(auto v:villages){
   if(!first)fprintf(coords,",\n");
   first=false;
   float roof=v.azimuth==.323f?125.f:v.height+32.f;
   fprintf(coords,"  {\"center\": %.4f, \"radius\": %.6f, \"top\": %.6f}",v.azimuth,v.width*tau/W,roof/1480.f);
 }
 fprintf(coords,"\n]\n");fclose(coords);
 printf("%d chimney plumes\n",int(flues.size()));
}
void pngFile(const char *path,int w,int h,int format,const vector<uint8_t>& data){
 png_image result{};result.version=PNG_IMAGE_VERSION;
 result.width=w;result.height=h;result.format=format;
 if(!png_image_write_to_file(&result,path,0,data.data(),0,nullptr)){
   fprintf(stderr,"%s: %s\n",path,result.message);exit(1);
 }
}
uint8_t byteValue(float f){return uint8_t(clamp(f+.5f,0.f,255.f));}
int main(int argc,char** argv){
 bool terrain=argc==2 && string(argv[1])=="--terrain";
 if(terrain){
   elevation.resize(columns*rows*3);
   stoneColor.resize(sw*sh*3*3);
 }
 for(int layer=0;layer<3;layer++)peaks(layer,terrain);
 if(terrain){
   pngFile("relief.png",columns,rows*3,PNG_FORMAT_GRAY,elevation);
   auto *fp=fopen("crags.jpg","wb");
   if(!fp){perror("crags.jpg");return 1;}
   jpeg_compress_struct jpeg{};jpeg_error_mgr error{};
   jpeg.err=jpeg_std_error(&error);jpeg_create_compress(&jpeg);
   jpeg_stdio_dest(&jpeg,fp);
   jpeg.image_width=sw;jpeg.image_height=sh*3;
   jpeg.input_components=3;jpeg.in_color_space=JCS_RGB;
   jpeg_set_defaults(&jpeg);jpeg_set_quality(&jpeg,89,TRUE);
   jpeg.optimize_coding=TRUE;
   jpeg_start_compress(&jpeg,TRUE);
   for(int y=0;y<sh*3;y++){
     JSAMPROW row=stoneColor.data()+y*sw*3;
     jpeg_write_scanlines(&jpeg,&row,1);
   }
   jpeg_finish_compress(&jpeg);jpeg_destroy_compress(&jpeg);fclose(fp);
   return 0;
 }
 woods();village();
 FILE* fp=fopen("chain.jpg","wb");
 if(!fp){perror("chain.jpg");return 1;}
 constexpr int width=W/2+2*P;
 jpeg_compress_struct jpeg{};jpeg_error_mgr error{};
 jpeg.err=jpeg_std_error(&error);jpeg_create_compress(&jpeg);
 jpeg_stdio_dest(&jpeg,fp);
 jpeg.image_width=width;jpeg.image_height=2*H;
 jpeg.input_components=3;jpeg.in_color_space=JCS_RGB;
 jpeg_set_defaults(&jpeg);jpeg_set_quality(&jpeg,91,TRUE);
 jpeg.comp_info[0].h_samp_factor=jpeg.comp_info[0].v_samp_factor=1;
 jpeg.optimize_coding=TRUE;
 jpeg_start_compress(&jpeg,TRUE);
 vector<uint8_t> mask,lights;
 for(int half=0;half<2;half++)for(int y=H-1;y>=0;y--){
   uint8_t pixels[width*3];uint8_t* dst=pixels;
   for(int i=-P;i<W/2+P;i++){
     int x=wrap(i+half*W/2);
     RGB c=image[x][max(0,min(top[x]-1,y))];
     for(float f:{c.r,c.g,c.b})*dst++=byteValue(f);
     mask.push_back(y<top[x]?255:0);
   }
   JSAMPROW row=pixels;jpeg_write_scanlines(&jpeg,&row,1);
 }
 jpeg_finish_compress(&jpeg);jpeg_destroy_compress(&jpeg);fclose(fp);
 pngFile("ridgeline.png",width,2*H,PNG_FORMAT_GRAY,mask);
 for(auto& row: details)for(auto c:row)
   for(float f:{c.r,c.g,c.b})lights.push_back(byteValue(f*255));
 pngFile("harbor.png",LW,LH,PNG_FORMAT_RGB,lights);
}
