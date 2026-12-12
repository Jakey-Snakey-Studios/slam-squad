// Slam Squad bench players: neutral team-tintable jerseys (text removed) + phone-sized textures + simplified mesh
import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {simplify, weld, prune, dedup, textureCompress} from '@gltf-transform/functions';
import {MeshoptSimplifier} from 'meshoptimizer';
import sharp from 'sharp';
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS);
const KIT=new Set(['Hips','Spine','Spine01','Spine02','LeftUpLeg','RightUpLeg','LeftShoulder','RightShoulder','neck','LeftArm','RightArm']);
const FLAT=/tall/.test(process.argv[2]);
const [src,dst,dbg]=process.argv.slice(2);
const doc=await io.read(src), root=doc.getRoot();
const skin=root.listSkins()[0], jn=skin.listJoints().map(j=>j.getName());
const mat=root.listMaterials()[0], bt=mat.getBaseColorTexture();
const {data,info}=await sharp(Buffer.from(bt.getImage())).ensureAlpha().raw().toBuffer({resolveWithObject:true});
const W=info.width,H=info.height, region=new Uint8Array(W*H);
for(const mesh of root.listMeshes())for(const p of mesh.listPrimitives()){
  const uv=p.getAttribute('TEXCOORD_0'), J=p.getAttribute('JOINTS_0'), Wt=p.getAttribute('WEIGHTS_0'), I=p.getIndices();
  const kit=i=>{const j=J.getElement(i,[]),w=Wt.getElement(i,[]);let s=0;for(let k=0;k<4;k++) if(KIT.has(jn[j[k]])) s+=w[k]; return s};
  const n=I.getCount(); for(let t=0;t<n;t+=3){ const a=I.getScalar(t),b=I.getScalar(t+1),c=I.getScalar(t+2);
    if((kit(a)+kit(b)+kit(c))/3<.6) continue;
    const P=[a,b,c].map(i=>{const u=uv.getElement(i,[]);return [u[0]*W,u[1]*H]});
    const x0=Math.max(0,Math.floor(Math.min(...P.map(q=>q[0])))), x1=Math.min(W-1,Math.ceil(Math.max(...P.map(q=>q[0]))));
    const y0=Math.max(0,Math.floor(Math.min(...P.map(q=>q[1])))), y1=Math.min(H-1,Math.ceil(Math.max(...P.map(q=>q[1]))));
    const e=(p,q,x,y)=>(q[0]-p[0])*(y-p[1])-(q[1]-p[1])*(x-p[0]); const ar=e(P[0],P[1],P[2][0],P[2][1]); if(!ar) continue;
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){ const px=x+.5,py=y+.5, w0=e(P[1],P[2],px,py)/ar,w1=e(P[2],P[0],px,py)/ar,w2=e(P[0],P[1],px,py)/ar;
      if(w0>=-.02&&w1>=-.02&&w2>=-.02) region[y*W+x]=1 } } }
// dilate region by 2px to cover seams
const reg=region.slice(); for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++) if(!region[y*W+x]){ for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++) if(region[(y+dy)*W+x+dx]){reg[y*W+x]=1;dy=9;break} }
const hsv=(r,g,b)=>{const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;let h=0;if(d){h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360}return [h,mx?d/mx:0,mx/255]};
const mask=new Float32Array(W*H), lum=new Float32Array(W*H);
for(let i=0;i<W*H;i++){ const r=data[i*4],g=data[i*4+1],b=data[i*4+2]; lum[i]=(.3*r+.59*g+.11*b)/255; if(!reg[i]) continue;
  const [h,s,v]=hsv(r,g,b); const skin=h>=4&&h<=42&&s>.18&&s<.62&&v>.18&&v<.92; mask[i]=skin?0:1 }
// small "skin-coloured" islands inside the kit are print (orange letters, number outlines), not skin: fold them into the kit
{ const lab=new Int32Array(W*H).fill(-1), st=[]; for(let i=0;i<W*H;i++){ if(!reg[i]||mask[i]||lab[i]>=0)continue; const comp=[]; lab[i]=i; st.push(i);
    while(st.length){ const k=st.pop(); comp.push(k); const x=k%W,y=(k/W)|0; for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const X=x+dx,Y=y+dy; if(X<0||Y<0||X>=W||Y>=H)continue; const j=Y*W+X; if(reg[j]&&!mask[j]&&lab[j]<0){lab[j]=i;st.push(j)} } }
    if(comp.length<1500) for(const k of comp) mask[k]=1 } }
// team-coloured bits anywhere on the body (wristbands, sleeves, shoe accents): purple, hot orange and teal
for(let i=0;i<W*H;i++){ if(mask[i])continue; const [h,s,v]=hsv(data[i*4],data[i*4+1],data[i*4+2]); if(v<.2)continue;
  if((h>=245&&h<=320&&s>.3)||(h>=12&&h<=45&&s>.6&&v>.6)||(h>=160&&h<=200&&s>.4)) mask[i]=1 }
// fill: luminance inside the kit = local median-ish (box blur of kit pixels only) so prints/numbers/text disappear; keep fold shading lightly
const boxBlur=(R,use)=>{ const blur=new Float32Array(W*H), S=new Float64Array((W+1)*(H+1)), C=new Float64Array((W+1)*(H+1));
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,m=use[i]?1:0; S[(y+1)*(W+1)+x+1]=lum[i]*m+S[y*(W+1)+x+1]+S[(y+1)*(W+1)+x]-S[y*(W+1)+x]; C[(y+1)*(W+1)+x+1]=m+C[y*(W+1)+x+1]+C[(y+1)*(W+1)+x]-C[y*(W+1)+x]}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const a=Math.max(0,x-R),b=Math.max(0,y-R),c=Math.min(W,x+R+1),d=Math.min(H,y+R+1);
    const q=(X,Y)=>Y*(W+1)+X; const s=S[q(c,d)]-S[q(a,d)]-S[q(c,b)]+S[q(a,b)], n=C[q(c,d)]-C[q(a,d)]-C[q(c,b)]+C[q(a,b)]; blur[y*W+x]=n?s/n:lum[y*W+x]} return blur };
let use=new Uint8Array(W*H); for(let i=0;i<W*H;i++) use[i]=mask[i]>.5;
let blur=boxBlur(14,use);
for(let pass=0;pass<3;pass++){ const u2=new Uint8Array(W*H); for(let i=0;i<W*H;i++) u2[i]=use[i]&&Math.abs(lum[i]-blur[i])<.09; blur=boxBlur(14+pass*6,u2); use=u2 }
const clean=new Float32Array(W*H); for(let i=0;i<W*H;i++) clean[i]=use[i]?lum[i]:blur[i];
if(FLAT){ let sm=0,n=0; for(let i=0;i<W*H;i++) if(mask[i]>.5){sm+=clean[i];n++} const mu=n?sm/n:.4; for(let i=0;i<W*H;i++) if(mask[i]>.5) clean[i]=mu+(clean[i]-blur[i])*.5 }
const out=Buffer.alloc(W*H*4);
for(let i=0;i<W*H;i++){ const m=mask[i]; let r=data[i*4],g=data[i*4+1],b=data[i*4+2];
  if(m>.5){ const L=Math.min(1,Math.max(.08,.5+(clean[i]-.35)*.9)); r=g=b=Math.round(L*255) }
  out[i*4]=r;out[i*4+1]=g;out[i*4+2]=b;out[i*4+3]=m>.5?48:255 }
const T=512;
bt.setImage(await sharp(out,{raw:{width:W,height:H,channels:4}}).resize(T,T).webp({quality:82,alphaQuality:90}).toBuffer());
if(dbg) await sharp(out,{raw:{width:W,height:H,channels:4}}).removeAlpha().resize(512,512).png().toFile(dbg);
// bench players are ~100 px tall on screen: base colour only (no normal / metal-rough maps)
mat.setNormalTexture(null); mat.setMetallicRoughnessTexture(null); mat.setMetallicFactor(0); mat.setRoughnessFactor(.72);
mat.setName('kit');
for(const a of root.listAnimations()) if(!['Idle','happy jump m'].includes(a.getName())) a.dispose();
await MeshoptSimplifier.ready;
await doc.transform(weld(), simplify({simplifier:MeshoptSimplifier,ratio:.22,error:.003}), dedup(), prune());
await io.write(dst,doc);
