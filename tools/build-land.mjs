import fs from 'fs';
import {feature} from 'topojson-client';
import {geoContains} from 'd3-geo';
const topo=JSON.parse(fs.readFileSync('node_modules/world-atlas/land-110m.json'));
const land=feature(topo,topo.objects.land);
const out=[];const step=1.1;
for(let lat=-56;lat<=84;lat+=step){
  const n=Math.max(1,Math.round(360*Math.cos(lat*Math.PI/180)/step));
  for(let i=0;i<n;i++){const lon=-180+i*360/n;
    if(geoContains(land,[lon,lat]))out.push(Math.round(lat*10),Math.round(lon*10));}
}
fs.writeFileSync('land.js','const LAND="'+out.map(v=>(v+2000).toString(36).padStart(3,'0')).join('')+'";');
console.log(out.length/2, fs.statSync('land.js').size);
