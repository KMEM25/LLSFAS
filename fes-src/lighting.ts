// Shared lighting metadata. Return independent objects because Reader mutates tracks.
let bundle;
export async function stageData(key){
 try{
   bundle??=fetch(dataUrl('/api/mv-studio/media/0967edbaa60f39aeff59aa36e269ff42.bin'),{cache:'force-cache'})
     .then(r=>{if(!r.ok)throw Error('Lighting '+r.status);return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json()})
     .catch(e=>{bundle=null;throw e});
   const data=(await bundle)[key.replace(/^.*\/(fes-\d+(?:-2)?\/)/,'$1')];
   if(data)return new Response(JSON.stringify(data));
 }catch(e){console.warn('Stage lighting metadata unavailable',e)}
 return new Response(null,{status:404});
}

// Analytic substitutes for masks not included with the offline stages.
export function lightSprite(name){
 const canvas=document.createElement('canvas');
 canvas.width=canvas.height=128;
 const ctx=canvas.getContext('2d'),pixels=ctx.createImageData(128,128);
 const gobo=/gobo/i.test(name),cloud=/cloud|smoke/i.test(name);
 for(let i=0;i<16384;i++){
   const x=((i%128)-63.5)/64,y=((i>>7)-63.5)/64;
   const r=Math.hypot(x,y),theta=Math.atan2(y,x);
   const wave=Math.sin(9*x+3*y)*Math.cos(7*y-2*x);
   let a=Math.max(0,1-r*r)**3;
   if(gobo){
     let pattern=.58+.24*wave+.18*Math.sin(12*y+6*Math.sin(5*x));
     if(/maru/i.test(name))pattern=1;
     if(/zebra/i.test(name))pattern=.5+.5*Math.sin(y*23+3*Math.sin(6*x));
     if(/hana/i.test(name))pattern=.6+.4*Math.cos(5*theta);
     if(/amiami|mizutama/i.test(name))pattern=(.5+.5*Math.cos(x*28))*(.5+.5*Math.cos(y*28));
     a=Math.min(1,Math.max(0,(1-r)*4))*pattern;
   }else if(cloud)a*=.47+.18*wave;
   else if(/ribbon|kamifubuki|feather|hanabira/i.test(name))a=Math.min(1,Math.max(0,12*(.75-4*x*x-y*y)));
   else if(/star|kirakira/i.test(name))a=Math.max(a,Math.exp(-90*Math.abs(x*y)-3*r));
   else if(/snow/i.test(name))a=Math.max(0,1-3*r*r)**2;
   const c=gobo||/glow|light/i.test(name)?255*a:255;
   pixels.data.set([c,c,c,255*a],i*4);
 }
 ctx.putImageData(pixels,0,0);
 return canvas;
}
