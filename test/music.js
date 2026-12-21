import {score,sampleRate} from '../src/music.js';
import fs from 'node:fs';
const tracks=score(false);
const data=Buffer.alloc(tracks[0].length*4);
for(let i=0;i<tracks[0].length;i++)for(let k=0;k<2;k++)data.writeInt16LE(Math.round(tracks[k][i]*32767),4*i+2*k);
fs.writeFileSync('test/bells.pcm',data);
