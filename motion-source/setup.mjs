import {mkdir,writeFile} from 'node:fs/promises';
import {dirname} from 'node:path';
const root='https://raw.githubusercontent.com/DavidHDev/react-bits/249231e58bac4a16e209634509ace340beab6e6e/';
const entries=[["TextAnimations/BlurText/BlurText.jsx","BlurText.jsx"],["TextAnimations/GradientText/GradientText.jsx","GradientText.jsx"],["TextAnimations/GradientText/GradientText.css","GradientText.css"],["TextAnimations/CircularText/CircularText.jsx","CircularText.jsx"],["TextAnimations/CircularText/CircularText.css","CircularText.css"],["TextAnimations/CountUp/CountUp.jsx","CountUp.jsx"],["Animations/ClickSpark/ClickSpark.jsx","ClickSpark.jsx"],["Components/SpotlightCard/SpotlightCard.jsx","SpotlightCard.jsx"],["Components/SpotlightCard/SpotlightCard.css","SpotlightCard.css"]];
async function get(source,dest){const r=await fetch(root+source);if(!r.ok)throw Error(source+' HTTP '+r.status);const t=await r.text();await mkdir(dirname(dest),{recursive:true});await writeFile(dest,t);}
for(const [source,dest] of entries)await get('src/content/'+source,'src/upstream/'+dest);
await get('LICENSE.md','public/licenses/react-bits.txt');
console.log('Pinned React Bits application dependencies installed.');
