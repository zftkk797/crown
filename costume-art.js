/* 噹噹王國：120 套時裝，獨立服裝構造、圖騰和頭飾。使用原本分層動作骨架，不改角色數值。 */
const CrownCostumeArt=(()=>{
// ID|女/男姿勢底圖|輪廓|主布色 副布色 滾邊 紋樣色|頭飾|紋樣|配件
const source=`
1|gn/gn|pirate|912e3d 342c38 e8b958 f5eed9|tricorn|anchor|long,boots,ruff
2|vamp/rg|gala|253467 4c3272 bac8e8 f9f3c9|tophat|stars|cape,vest
3|horn/horn|winter|628fb4 d0e5ed f2f5ee 9bcbe8|fur|snow|fur,scarf
4|ac/ac|chef|f4eee1 29353e d7ad74 a33b36|toque|utensils|apron,button
5|vamp/vamp|dark|b45225 30213f e8a648 7cba55|pumpkin|pumpkin|cape,jagged
6|sm/ba|dress|f3a3a6 7a9b61 f8e9ce 9f4c72|flower|flowers|ruffle
7|salt/mc|mascot|53b5df bbecfc 267aa7 f8fcff|slime|drops|belly,drop
8|cr/cr|armor|303039 5d2532 b54b48 f3a358|dragonhelm|scales|cape,spikes
9|sa/sa|robe|263548 6a4766 d5b96c f1ead8|mortar|book|stole
10|pr/rg|gala|eee9e1 9bb8d1 d7b56a 6486bf|crown|fleur|cape,vest
11|gn/gn|coat|9d7553 473e37 bdb28a a0adbe|beret|magnify|collar,pockets
12|salt/mc|mascot|a56b40 f1d3a0 b85a4e 633e31|bear|paws|belly,scarf
13|rg/rg|formal|2f3443 e7e6de d0bd91 887daa|tophat|bow|vest,tailcoat
14|salt/mc|apron|254f45 f7eee3 b7c5a4 d98191|maid|teapot|skirt,bow
15|ba/sn|formal|a93648 e7dbbf d4b36a 3b3548|tophat|music|epaulettes,tailcoat
16|pr/pr|robe|eee1c6 b76c36 d7a960 94846a|turban|sun|wrap,stole
17|bs/bs|work|765139 4e4c4a e0ac57 9dc3cd|goggles|gear|apron,tools
18|sm/sa|magic|ede8f6 7b4fbf edc25e e293bd|witch|stars|ruffle,cape,bow
19|nc/as|skeleton|262632 444657 e4dbc6 d2c9b8|skull|bones|rib,hood
20|pr/pr|ice|79c4e4 e3f1f7 c4e6f3 f4fbff|icecrown|snow|cape,crystals
21|salt/mc|mascot|eabc46 493a36 b88d31 f4e8bf|bee|stripes|wings,stinger
22|mo/mo|martial|f2e9d6 483e3c b74a42 c6b29a|headband|knot|wrap,belt
23|dr/dr|robe|a34444 e7c4a2 f2eade 8f6447|mushroom|dots|collar,ruffle
24|mc/mc|beach|e69b64 3ca0b2 e9d79a f1888a|straw|flowers|shorts,ring
25|kn/kn|armor|cddce1 3979ba eff5f5 e3b962|plumehelm|gem|cape,skirt
26|cr/cr|armor|c69749 8e4c34 f1d18a a87543|lionhelm|lion|fur,spikes
27|salt/mc|mascot|eee8e5 efb5bd b87c8a f8f0e8|rabbit|heart|belly,bow,pufftail
28|salt/mc|mascot|363a49 eee8db e8a04b d4e5e9|penguin|paws|belly,flippers
29|ember/pr|kimono|283e76 98573d e4a852 efb3ba|hana|fireworks|obi,long
30|pr/pr|kimono|f6f0e2 b9333b e9bd60 d67b70|kagura|ribbon|hakama,obi
31|cr/cr|samurai|a83439 352d36 d9b259 69504b|samurai|lamella|sode,skirt
32|rg/rg|school|304462 95606a d8b667 f2eddd|beret|plaid|tie,skirt,satchel
33|ac/ac|sailor|f2eddd 284d84 bd444e d2ddf5|sailor|anchor|collar,skirt
34|vamp/vamp|dark|282434 962e3f d1b16a eee1d9|tophat|bat|cape,ruff
35|vamp/rg|gala|302737 66426c 9c3155 d7c3dd|rose|roses|lace,cape
36|cr/cr|armor|397353 244b48 cbb46b 91c48c|dragonhelm|scales|spikes,cape
37|cr/kn|armor|e2e6e6 c4a269 eacb83 f8f6e1|crownhelm|star|cape,plate
38|cr/cr|armor|34313e 6c2b40 c15d70 e1a4a0|thornhelm|roses|spikes,cape
39|sw/sw|gladiator|a77842 5a3c38 d8b16e ba463f|cresthelm|rivet|bare,skirt
40|horn/horn|winter|5d738a c0c6c9 8fadc7 e5e8e6|wolf|fang|fur,cape
41|salt/mc|mascot|db8343 f2e3cd 654636 386c59|fox|paws|belly,foxtail,scarf
42|salt/mc|mascot|e7e6d9 383941 97b38b 657b61|panda|bamboo|belly,paws
43|salt/mc|mascot|f0c84f eedb8c d5903a e76a45|chick|feather|belly,wings
44|gn/gn|rain|326e4a 80b866 f2d66c c7dfb4|frog|drops|hood,coat
45|as/as|cat|272736 4b3a4b de99af bda461|cat|bell|skirt,cat tail
46|salt/mc|mascot|e8deca 9d8677 f1ead8 78604e|sheep|swirls|belly,fur
47|salt/mc|mascot|5b8caa e2eaf0 a1c4d1 333b4b|shark|teeth|belly,fin
48|ember/pr|kimono|f3e9d9 a94049 d7b46e e59b94|foxmask|ribbon|obi,robe
49|as/as|ninja|253956 4c79a3 b9c5d3 597b99|ninja|moon|scarf,wrap
50|pr/pr|kimono|e996b8 c75476 e2b75d f4ded7|hana|petals|obi,sleeves
51|gn/gn|coat|74604a 58524c b29b70 8e775b|straw|stitch|worn,wrap
52|sn/sn|uniform|333d51 697589 c5a65e e2dbcf|cap|clock|epaulettes,pockets
53|ac/ac|uniform|dbe8e6 f4e3e9 c5d2d8 b75875|nurse|heart|bib,pockets
54|bs/bs|work|b74740 474349 f0c75c e6e5e2|firehelmet|reflect|utility,boots
55|gn/gn|coat|78543f 525261 d3bc8b b4c9dc|aviator|wings|fur,scarf
56|ac/mc|apron|295544 f1ecdf 493b35 ca9254|beret|coffee|bib,pockets
57|mc/mc|uniform|3e7d67 e8e4d7 d26b45 c5dfbf|visor|stripes|bib,badge
58|ac/mc|sport|e8e3d5 365689 b74b48 656d88|baseball|number|pinstripe,shorts
59|mo/mo|sport|a83b4b 332e42 eab55d ece2d1|headband|number|shorts,armband
60|mc/mc|uniform|365c91 e0c8a0 f4e6cf ba6653|cap|envelope|satchel,badge
61|nc/nc|dark|292533 5e3c8c c8becf a67ddb|brokenhalo|cracks|cape,chains
62|gn/gn|coat|36363c 674a3f c4a57f e2d5ae|beak|cross|collar,tools
63|pr/pr|robe|ead5a2 99713d cda448 2d6b90|pharaoh|sun|wrap,bandage
64|nc/nc|dark|393246 74647e b4a7bb 574060|hood|smoke|jagged,cape
65|gn/gn|pirate|41665f 374a51 8bac9b d0bc8b|ghosttricorn|anchor|worn,coat
66|pr/rg|wedding|f6f1e8 ece4d9 e1c58c e9b9b7|flowercrown|flowers|veil,ruffle
67|vamp/rg|gala|9e293f 641f38 e7b65c f4b5a9|rose|diamond|ruffle,tailcoat
68|rg/rg|formal|30313d ece3d7 a9aabf b44c52|mask|comedy|cape,vest
69|ba/rg|formal|a12e42 302f3b d9bc7b f4e7d2|tophat|cards|split,bow
70|pr/sa|mermaid|4aabb0 6185b5 c8e3d7 f3e0aa|coral|scales|pearls,fishtail
71|gn/gn|coat|a4754b 42667c d8bd8a a84342|cowboy|star|vest,holster
72|as/as|casual|69799d 353d55 a8b3c9 e9b995|hood|headphones|jeans,pockets
73|ac/ac|work|e1d1ab 637d91 d8ba80 bf526a|beret|paint|apron,pockets
74|mc/mc|work|60826a 927047 e7c77e e0e4c0|straw|leaf|overalls,pockets
75|cr/cr|diver|8d7550 405b60 c2a466 8ec7c9|diving|bolts|tank,boots
76|gn/gn|rain|bf9b60 566770 e8d4a4 6d9ca9|rainhat|drops|coat,collar
77|bm/bm|armor|78503b 34343c d2c2a3 a27c51|bonehelm|fang|fur,spikes
78|horn/horn|winter|bf4858 4e8ba8 e7dec9 f2b65d|goggles|zigzag|puffy,scarf
79|ba/rg|formal|bc3c43 383446 d7ac59 f5e5c5|tophat|stars|tailcoat,epaulettes
80|ac/mc|apron|8b6083 566b60 f1caac f4b5b8|flower|flowers|pockets,bib
81|gn/gn|coat|394451 6f5242 d2a950 eeb969|tophat|lantern|long,collar
82|mo/mo|kimono|8c6345 d8c9a8 b8a070 6b8c63|headband|teapot|wrap,obi
83|gn/gn|work|986e47 52656b d4b581 9eafb1|straw|umbrella|apron,tools
84|mc/mc|work|7d8650 a68551 e4cd8d c7a46d|straw|weave|basket,overalls
85|salt/mc|sailor|597f8c c4b792 f2e1c8 7aa8bd|headband|anchor|bare,shorts
86|ac/ac|work|d2aa54 e8e1c7 b28a39 805c3d|beekeeper|honey|mesh,gloves
87|gn/gn|coat|aec5cf 557687 d9c28f e8eee9|cap|compass|cape,satchel
88|bs/bs|work|81734c c8baa0 d7b987 5e6254|goggles|book|apron,pockets
89|mc/mc|uniform|965a42 c79a65 e5bd6e 7f3d39|lampcap|lantern|apron,badge
90|gn/gn|coat|a77c57 54778d d9bf91 c46552|aviator|balloon|scarf,pockets
91|bs/bs|work|8b563c ccc4b8 d89b5b 86b7c4|goggles|glass|apron,gloves
92|mo/mo|kimono|597b77 e6dbba e5ba7a a55f4d|headband|steam|wrap,obi
93|pr/pr|robe|858782 c8c1ad b1a489 8f8a72|straw|broom|wrap,stole
94|undead/undead|coat|696272 9f8672 b5a38a 9db9b8|cap|music|worn,scarf
95|dr/dr|coat|b2a06c 6c7952 d9c791 ba8c4c|straw|weave|fur,stole
96|sn/sn|uniform|28536e 516e7c d5ad61 9fbbc8|cap|whistle|epaulettes,badge
97|pr/sa|robe|278fb0 89b6cc d3e5e2 f1e5bd|coral|waves|stole,cape
98|as/as|ninja|303644 844342 dca75e f4b657|lampcap|lantern|belt,scarf
99|cr/cr|samurai|a6513e 704b3e e2aa58 d8914b|samurai|leaves|sode,skirt
100|cr/cr|armor|805047 3e3b43 e67b32 fdc67b|dragonhelm|cracks|spikes,plate
101|gn/sn|coat|f1e7d7 688ba6 dbb768 d6e9ef|cap|wings|epaulettes,tailcoat
102|pr/pr|kimono|a7bac6 897192 eed1b3 6e6898|hana|ribbon|sleeves,obi
103|kn/kn|armor|e3e7e4 819da8 d9be7d f5ede0|plumehelm|feather|cape,plate
104|cr/cr|armor|9f7e4d 524b43 d6ad65 6f9a95|bellhelm|bell|plate,spikes
105|wz/wz|robe|324078 756499 c9d2e4 f0de9a|witch|constellation|stole,cape
106|dr/dr|kimono|2b5947 687e57 d3bf87 94bb82|straw|bamboo|wrap,obi
107|pr/rg|gala|de8f95 6ca7ad e5d3ad f6c5bb|coral|pearls|ruffle,vest
108|horn/horn|winter|7e8b73 c9bc9c d6bd88 e7d9c1|antlers|leaves|fur,scarf
109|rg/rg|formal|5a3f51 654838 cb9c54 7eaaaa|tophat|gear|vest,chains
110|pr/sa|robe|eeeae0 9fa7bb e0ba76 f2d8c6|hana|crane|sleeves,stole
111|kn/kn|armor|8e9daa 435d77 c0a36c 7a4c55|cresthelm|crest|cape,plate
112|cr/cr|armor|344879 b59041 f4d171 b7dcee|plumehelm|lightning|feather,spikes
113|pr/rg|gala|eef1e6 d6c29b e7cf86 f3f4ec|halo|sun|cape,vest
114|cr/cr|ice|8dbdce 496f9d c9edf2 e3f9fd|dragonhelm|crystals|cape,scales
115|pr/pr|robe|393748 e8e0d5 b6a8c8 6a698f|mirrorcrown|mirror|split,stole
116|cr/cr|armor|e6e8e1 7faabe c7dce1 b4d6df|dragonhelm|waves|cape,scales
117|pr/pr|robe|a8373e 663341 e7b667 fac379|lampcap|lantern|stole,chains
118|gn/gn|coat|35353f a27d47 ddc08a 78a3af|tophat|clock|long,chains
119|vamp/rg|wedding|33283d 633a60 b2868b d7a1bb|rose|roses|veil,lace
120|pr/pr|robe|f2eee3 d8d7ca e2c77f f9f6df|halo|sun|stole,light
`.trim();
const list=Object.fromEntries(source.split('\n').map(line=>{let [id,b,style,pal,hat,motif,extras]=line.split('|');const [f,m]=b.split('/');return [+id,{id:+id,f,m,style,pal:pal.split(' ').map(s=>'#'+s),hat,motif,extras:extras.split(',')}] }));
const rgb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(c,k)=>'#'+rgb(c).map(x=>Math.round(clamp(k<1?x*k:x+(255-x)*(k-1),0,255)).toString(16).padStart(2,'0')).join('');
const ink='#272632';
function poly(g,pts,c,edge=ink,lw=1.8){g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();if(c){g.fillStyle=c;g.fill()}if(edge){g.strokeStyle=edge;g.lineWidth=lw;g.lineJoin='round';g.stroke()}}
function line(g,pts,c,lw=1.7){g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=c;g.lineWidth=lw;g.lineJoin='round';g.lineCap='round';g.stroke()}
function ellipse(g,x,y,a,b,c,edge=ink,lw=1.6){g.beginPath();g.ellipse(x,y,a,b,0,0,Math.PI*2);if(c){g.fillStyle=c;g.fill()}if(edge){g.strokeStyle=edge;g.lineWidth=lw;g.stroke()}}
function box(g,x,y,w,h,c,edge=ink){g.fillStyle=c;g.fillRect(x,y,w,h);if(edge){g.strokeStyle=edge;g.lineWidth=1.6;g.strokeRect(x,y,w,h)}}
function star(g,x,y,r,c,e=ink){poly(g,Array.from({length:10},(_,i)=>[x+Math.sin(i*Math.PI/5)*(i%2?r*.43:r),y-Math.cos(i*Math.PI/5)*(i%2?r*.43:r)]),c,e,1.3)}
function diamond(g,x,y,r,c,e=ink){poly(g,[[x,y-r],[x+r*.8,y],[x,y+r],[x-r*.8,y]],c,e,1.3)}
function rose(g,x,y,r,c,e){for(let i=0;i<5;i++)ellipse(g,x+Math.sin(i*1.256)*r*.43,y+Math.cos(i*1.256)*r*.43,r*.51,r*.49,c,e,1);ellipse(g,x,y,r*.31,r*.29,mix(c,1.3),e,1)}
function emblem(g,t,x,y,r,c,d){
 const a=()=>ellipse(g,x,y,r,r,c,ink),b=()=>diamond(g,x,y,r,c,ink);
 switch(t){
 case'stars':case'star':case'constellation':star(g,x,y,r,c);break;
 case'anchor':line(g,[[x,y-r],[x,y+r],[x-r,y+r*.25],[x-r,y],[x-r*.7,y+.1]],c,2);line(g,[[x,y+r],[x+r,y+r*.25],[x+r,y]],c,2);line(g,[[x-r*.5,y-r*.35],[x+r*.5,y-r*.35]],c,2);break;
 case'snow':case'crystals':for(let i=0;i<3;i++){let u=Math.cos(i*Math.PI/3)*r,v=Math.sin(i*Math.PI/3)*r;line(g,[[x-u,y-v],[x+u,y+v]],c,1.6)}ellipse(g,x,y,1.5,1.5,d,null);break;
 case'roses':case'flowers':case'petals':rose(g,x,y,r,c,ink);break;
 case'heart':ellipse(g,x-r*.44,y-r*.3,r*.55,r*.5,c,ink,.9);ellipse(g,x+r*.44,y-r*.3,r*.55,r*.5,c,ink,.9);poly(g,[[x-r,y],[x+r,y],[x,y+r]],c,ink,.9);break;
 case'paws':ellipse(g,x,y+r*.2,r*.53,r*.39,c,ink,1);for(let i=-1;i<=1;i++)ellipse(g,x+i*r*.55,y-r*.5,r*.22,r*.27,c,ink,.9);break;
 case'gear':case'bolts':a();for(let i=0;i<8;i++){let q=i*Math.PI/4;box(g,x+Math.cos(q)*r-1,y+Math.sin(q)*r-1,2,2,c,ink)}ellipse(g,x,y,r*.34,r*.34,d,ink);break;
 case'scales':case'lamella':case'weave':case'plaid':case'stripes':case'reflect':case'pinstripe':case'zigzag':for(let i=-1;i<=1;i++)line(g,[[x-r,y+i*r*.55],[x+r,y+i*r*.55]],c,1.8);if(['scales','weave','plaid','lamella'].includes(t))for(let i=-1;i<=1;i++)line(g,[[x+i*r*.6,y-r],[x+i*r*.6,y+r]],d,1);break;
 case'coffee':ellipse(g,x,y,r*.6,r,c,ink,1.2);line(g,[[x-1,y-r+1],[x+1,y],[x-1,y+r-1]],d,1.7);break;
 case'teapot':case'steam':ellipse(g,x,y,r*.8,r*.56,c,ink);line(g,[[x-r*.8,y],[x-r*1.25,y-r*.5]],c,2.3);ellipse(g,x+r*.9,y,r*.5,r*.47,null,c,1.6);box(g,x-r*.4,y-r*.8,r*.8,r*.28,d);break;
 case'book':box(g,x-r,y-r*.65,r*2,r*1.3,c);line(g,[[x,y-r*.65],[x,y+r*.65]],d,2);break;
 case'clock':case'compass':case'magnify':a();line(g,[[x,y-r*.5],[x,y],[x+r*.6,y+r*.35]],d,2);if(t==='magnify')line(g,[[x+r*.65,y+r*.6],[x+r*1.4,y+r*1.4]],c,3);break;
 case'lantern':box(g,x-r*.57,y-r*.75,r*1.14,r*1.5,c);box(g,x-r*.72,y-r*.9,r*1.44,r*.22,d);box(g,x-r*.72,y+r*.65,r*1.44,r*.22,d);break;
 case'moon':ellipse(g,x,y,r,r,c,ink);ellipse(g,x+r*.42,y-r*.32,r*.7,r*.7,d,null);break;
 case'bat':case'wings':poly(g,[[x-r,y-r*.6],[x,y],[x+r,y-r*.6],[x+r*.7,y+r*.3],[x,y+r*.6],[x-r*.7,y+r*.3]],c,ink);break;
 case'leaf':case'leaves':case'bamboo':case'feather':case'crane':ellipse(g,x,y,r*.65,r,c,ink,1.2);line(g,[[x-r*.3,y+r],[x+r*.3,y-r]],d,1.4);break;
 case'envelope':box(g,x-r,y-r*.66,r*2,r*1.33,c);line(g,[[x-r,y-r*.66],[x,y],[x+r,y-r*.66]],d,1.6);break;
 case'lightning':poly(g,[[x,y-r],[x-r*.85,y+.4],[x-r*.13,y+.4],[x-r*.25,y+r],[x+r*.85,y-.5],[x+r*.13,y-.5]],c,ink,1.1);break;
 case'sun':ellipse(g,x,y,r*.5,r*.5,c,ink);for(let i=0;i<8;i++){let u=i*Math.PI/4;line(g,[[x+Math.cos(u)*r*.65,y+Math.sin(u)*r*.65],[x+Math.cos(u)*r,y+Math.sin(u)*r]],c,1.4)}break;
 case'bow':case'ribbon':case'knot':poly(g,[[x-r,y-r*.6],[x,y],[x-r,y+r*.6],[x-r,y-r*.6]],c,ink,1.2);poly(g,[[x+r,y-r*.6],[x,y],[x+r,y+r*.6],[x+r,y-r*.6]],c,ink,1.2);ellipse(g,x,y,2,2,d,ink);break;
 case'number':g.fillStyle=c;g.font='bold '+Math.round(r*1.7)+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('7',x,y);break;
 case'cross':case'utensils':line(g,[[x-r*.55,y-r],[x+r*.55,y+r]],c,2.5);line(g,[[x+r*.55,y-r],[x-r*.55,y+r]],c,2.5);break;
 case'cards':poly(g,[[x,y-r],[x+r*.8,y],[x,y+r],[x-r*.8,y]],c,ink);ellipse(g,x-r*.7,y-r*.55,2,2,d,ink);break;
 case'cracks':case'fireworks':for(let i=0;i<5;i++){const q=i*1.256;line(g,[[x,y],[x+Math.cos(q)*r*.5,y+Math.sin(q)*r*.5],[x+Math.cos(q+.27)*r,y+Math.sin(q+.27)*r]],c,1.7)}break;
 case'bones':line(g,[[x,y-r],[x,y+r]],c,3);for(let p of [-1,1]){ellipse(g,x-2,y+p*r,2.3,2.3,c,ink,1);ellipse(g,x+2,y+p*r,2.3,2.3,c,ink,1)}break;
 case'pearls':for(let i=-1;i<=1;i++)ellipse(g,x+i*r*.63,y+Math.abs(i)*1.4,2,2,c,ink,1);break;
 case'paint':ellipse(g,x-r*.4,y,r*.6,r*.55,c,ink);ellipse(g,x+r*.45,y-r*.4,r*.4,r*.4,d,ink);break;
 case'balloon':ellipse(g,x,y-r*.3,r*.7,r*.8,c,ink);box(g,x-r*.28,y+r*.65,r*.56,r*.28,d);break;
 case'gem':case'diamond':case'mirror':b();line(g,[[x,y-r+1],[x+r*.4,y],[x,y+r-1]],d,1.2);break;
 case'drops':ellipse(g,x,y+r*.2,r*.6,r*.7,c,ink);poly(g,[[x,y-r],[x-r*.5,y],[x+r*.5,y]],c,null);break;
 case'bell':poly(g,[[x-r*.6,y+r*.5],[x-r*.35,y-r*.7],[x+r*.35,y-r*.7],[x+r*.6,y+r*.5]],c,ink);ellipse(g,x,y+r*.68,2,2,d,ink);break;
 default:b();break
 }
}
function colorBase(data,C,ny,sex){const p=C.pal.map(rgb),A=data.data;for(let i=0;i<A.length;i+=4){if(A[i+3]<250||A[i+3]===254&&!['mascot'].includes(C.style))continue;
 const R=A[i],G=A[i+1],B=A[i+2],l=R*.299+G*.587+B*.114,m=Math.max(R,G,B),n=Math.min(R,G,B),sat=m-n,y=(i/4)>>8;
 if(l<28)continue;
 // Preserve the skin of the neck even for the padded outfits; the paw material takes over the hands.
 if(C.style==='mascot'&&A[i+3]===254&&y<ny+9)continue;
 if(C.style==='mascot'&&A[i+3]===254)A[i+3]=255;
 let k=0;if(C.style==='mascot')k=y>ny+88?0:0;else if((C.style==='apron'||C.style==='chef'||C.style==='sailor')&&l>165)k=1;
 else if(sat>43&&R>=G&&G>B*1.18&&G>R*.56&&l>100)k=2;
 else if(sat>22&&R>G*1.25&&R>B*1.18)k=1;
 else if(l>190)k=C.style==='armor'||C.style==='ice'?2:1;
 else if(y>ny+66&&['uniform','school','sailor','formal','sport','casual','work','coat','pirate','apron','chef','ninja'].includes(C.style))k=1;
 if(C.id===8)k=sat>60&&R>G*1.2?1:0;
 const q=p[k],u=clamp((l-31)/145,.08,1.12);for(let c=0;c<3;c++)A[i+c]=Math.round(u<=1?q[c]*(.31+.69*u):q[c]+(255-q[c])*(u-1)*.75)
 }}
// Each silhouette is authored as vector clothing pieces in local torso coordinates and rasterized in every motion frame.
// No existing job costume is used as a finished costume: the cloth silhouette and ornament layers are new.
function drawGarment(g,C,sex,phase,q){const [a,b,t,m]=C.pal,F=sex==='f',w=F?15:19,sw=(phase==='walk'?[0,4,-2,-4][q]:phase==='slash'?(q-1)*3:0),L=mix(a,1.26),S=mix(a,.67),B=mix(b,.74),T=mix(t,1.23),extra=x=>C.extras.includes(x);
 const coat=(len=80,open=true)=>{poly(g,[[-w-3,12],[-w+1,39],[-w-9+sw,len-2],[-5+sw,len+3],[0,48],[7+sw,len+3],[w+6+sw,len-4],[w-2,39],[w+1,12]],a,ink,2.1);
  poly(g,[[-w+2,43],[-w-5+sw,len-4],[-11+sw,len],[0,48]],S,null);poly(g,[[5,49],[6+sw,len],[w+2+sw,len-5],[w-1,41]],L,null);
  line(g,[[-w+1,40],[-w-7+sw,len-2],[-5+sw,len+1],[0,48]],t,2);line(g,[[0,48],[7+sw,len+1],[w+5+sw,len-4]],t,2);
  if(open){poly(g,[[-w+3,9],[-4,17],[-1,39],[-w+2,24]],b,ink,1.3);poly(g,[[w-3,9],[5,16],[0,39],[w-2,25]],b,ink,1.3);line(g,[[-w+4,10],[-3,23],[-1,39]],t,2);line(g,[[w-4,10],[4,22],[0,39]],t,2)}};
 const skirt=(len=83,spread=10,tier=false,col=a,trim=t)=>{const deep=mix(col,.68),light=mix(col,1.24);
  poly(g,[[-w+2,39],[w-1,39],[w+spread+sw,len-4],[w/3+sw,len+1],[-w/3+sw,len],[-w-spread+sw,len-4]],col,ink,2);
  poly(g,[[-w+3,43],[-w-spread+sw,len-5],[-w/2+sw,len-1],[-4,43]],deep,null);poly(g,[[5,43],[w/2+sw,len-1],[w+spread-1+sw,len-5],[w-2,43]],light,null);
  for(let i=-2;i<=2;i++){line(g,[[i*w*.31,46],[i*(w+spread)*.31+sw,len-5]],mix(col,.72),1.5);line(g,[[i*w*.31+2,51],[i*(w+spread)*.31+sw+2,len-8]],mix(col,1.13),1)}
  line(g,[[-w-spread+sw,len-5],[-w/3+sw,len-1],[w/3+sw,len],[w+spread+sw,len-5]],trim,2.5);
  if(tier){line(g,[[-w-spread*.65+sw,len-16],[0+sw,len-12],[w+spread*.65+sw,len-16]],b,3.6);line(g,[[-w-spread*.65+sw,len-18],[0+sw,len-14],[w+spread*.65+sw,len-18]],trim,1.5);
   for(let i=-2;i<=2;i++)diamond(g,i*(w+spread)*.28+sw,len-7,1.9,trim,deep)}
 };
 const bib=(len=72,col=b,narrow=false)=>{const deep=mix(col,.77),W=narrow?w-4:w+5,bw=narrow?8:11;
  poly(g,[[-bw,8],[bw,8],[bw+1,37],[W,43],[W+sw,len],[sw,len+3],[-W+sw,len],[-W,43],[-bw-1,37]],col,ink,1.8);
  poly(g,[[-bw+1,10],[-4,10],[-4,36],[-W+1,44],[-W+2+sw,len-4],[-W/2+sw,len]],deep,null);line(g,[[-bw,10],[-bw-1,38],[-W,45],[-W+sw,len-1],[sw,len+2],[W+sw,len-1]],t,1.8);
  box(g,-6,49,12,10,mix(col,.86),ink);line(g,[[-5,50],[5,50]],t,1.3);
 };
 const belt=(color=t)=>{poly(g,[[-w+1,36],[w-1,36],[w-1,43],[-w+1,43]],b,ink,1.4);box(g,-4,36,8,7,color,ink);box(g,-1,38,2,3,S,null)};
 const armor=()=>{poly(g,[[-w-2,9],[-4,5],[0,9],[5,5],[w+2,8],[w-2,28],[0,37],[-w+2,28]],a,ink,2);
 poly(g,[[-w,10],[-4,7],[-1,11],[-5,27],[-w+3,23]],L,null);poly(g,[[3,11],[w,10],[w-3,23],[0,35]],S,null);line(g,[[-w+1,25],[0,33],[w-1,25]],t,2);
 for(const v of [-1,1]){poly(g,[[v*(w-8),6],[v*(w+4),4],[v*(w+9),13],[v*(w+6),22],[v*(w-5),18]],b,ink,1.8);line(g,[[v*(w-7),9],[v*(w+4),8],[v*(w+6),14]],t,2);
 if(extra('spikes'))poly(g,[[v*(w-2),8],[v*(w+8),-4],[v*(w+6),11]],t,ink,1.5)}belt();};
 const wrap=()=>{poly(g,[[-w+1,7],[-7,5],[0,18],[7,5],[w-1,7],[w-2,36],[0,42],[-w+2,36]],a,ink,1.6);
 poly(g,[[-7,5],[8,35],[3,37],[-11,9]],b,ink,1.2);line(g,[[7,6],[-8,28]],t,2);line(g,[[-7,7],[7,35]],t,1.7);};
 switch(C.style){
 case'pirate':coat(F?79:89);belt();emblem(g,'anchor',4,20,5,t,a);break;
 case'gala':case'wedding':if(F){skirt(C.style==='wedding'?101:88,C.style==='wedding'?24:18,true);poly(g,[[-w+2,9],[-4,7],[0,14],[4,7],[w-2,9],[w-5,37],[0,41],[-w+5,37]],a,ink,1.5);line(g,[[-w+4,13],[0,18],[w-4,13]],t,2.5);for(let i=-1;i<=1;i++)emblem(g,C.motif,i*11+sw,70+Math.abs(i)*5,3.5,m,t)}else{coat(86);poly(g,[[-9,8],[9,8],[7,37],[-7,37]],b,ink);for(let i=15;i<=32;i+=7)box(g,0,i,2,2,t,null)}emblem(g,'bow',0,10,5,t,b);break;
 case'winter':coat(F?75:82,false);poly(g,[[-w-7,8],[-w,2],[-8,8],[0,12],[8,8],[w,2],[w+7,8],[w+3,22],[0,25],[-w-3,22]],b,ink,1.7);for(let i=-3;i<=3;i++)ellipse(g,i*w*.32,19+Math.abs(i)*.6,4,3,t,null);belt();break;
 case'chef':poly(g,[[-w+2,7],[w-2,7],[w-2,48],[-w+2,48]],a,ink);for(let i=15;i<39;i+=8){box(g,-8,i,2,2,b);box(g,7,i,2,2,b)}bib(F?78:82,a,true);emblem(g,'utensils',0,26,6,m,b);break;
 case'dark':coat(94);poly(g,[[-w-2,13],[-w-8,-8],[-7,9],[0,18],[7,9],[w+8,-8],[w+2,13],[0,30]],b,ink,1.6);line(g,[[-w-6,-6],[-7,10],[0,18],[7,10],[w+6,-6]],t,2);belt();break;
 case'dress':skirt(F?88:74,F?15:7,true);wrap();emblem(g,'flowers',0,23,6,m,b);break;
 case'mascot':ellipse(g,0,29,w+5,25,a,ink,2.3);ellipse(g,2,32,w*.68,19,b,ink,1.7);ellipse(g,6,26,w*.39,11,mix(b,1.13),null);
  if(extra('drop')){for(let i=-1;i<=1;i++)ellipse(g,i*10,53,7,5,a,ink,1.5)}if(C.motif==='stripes')for(let y=20;y<43;y+=8)line(g,[[-w+1,y],[w-1,y]],b,4);
  if(extra('scarf')||extra('bow')){poly(g,[[-w,4],[w,4],[w,13],[-w,13]],m,ink);emblem(g,'bow',3,11,7,m,t)}else emblem(g,C.motif,0,31,5,m,b);break;
 case'ice':if(C.id===20){if(F)skirt(98,18,true,a,t);else coat(92);wrap();for(let i=-1;i<=1;i++)emblem(g,'snow',i*11,13+Math.abs(i)*4,5,t,b);belt();break}
 case'armor':armor();if(F&&extra('skirt'))skirt(70,8,false,b,t);for(let i=-1;i<=1;i++)emblem(g,C.motif,i*10,26,3.4,t,S);break;
 case'robe':case'magic':case'mermaid':if(F&&C.style==='magic')skirt(78,13,true);else if(C.style==='mermaid')skirt(98,7,true);else coat(97,false);wrap();belt();for(let i=-1;i<=1;i++)emblem(g,C.motif,sw+i*10,72+Math.abs(i)*4,4,t,b);break;
 case'skeleton':poly(g,[[-w,8],[w,8],[w-3,40],[-w+3,40]],a,ink,1.6);line(g,[[0,10],[0,40]],t,3);for(let y=15;y<35;y+=5)line(g,[[-w+6,y-2],[0,y+2],[w-6,y-2]],m,2.6);belt();break;
 case'apron':if(F)skirt(79,10,true,a,t);if(C.id===56||C.id===80){poly(g,[[-w,7],[w,7],[w-2,36],[-w+2,36]],b,ink);emblem(g,'bow',0,8,4,t,m);bib(F?77:84,a,true)}else{wrap();bib(F?77:84,b,true);if(F)emblem(g,'bow',-w+3,39,6,m,a)}emblem(g,C.motif,1,25,5,m,a);break;
 case'formal':case'school':case'uniform':if(F&&['school','uniform'].includes(C.style)&&extra('skirt')){skirt(66,7,false,C.style==='school'?b:a,t);if(C.style==='school'){for(let j=-2;j<=2;j++)line(g,[[j*5,45],[j*8+sw,64]],t,.9);for(let j=50;j<64;j+=7)line(g,[[-w-3+sw,j],[w+3+sw,j]],mix(b,.68),1.1)}}else if(extra('tailcoat'))coat(82);poly(g,[[-w,6],[-7,5],[0,19],[7,5],[w,6],[w-3,38],[-w+3,38]],a,ink,1.8);
  poly(g,[[-7,6],[0,19],[7,6],[8,35],[-8,35]],b,ink,1.2);line(g,[[-w+1,9],[-6,20],[-9,36]],t,1.5);line(g,[[w-1,9],[6,20],[9,36]],t,1.5);
  if(extra('tie'))poly(g,[[0,9],[-3,16],[-2,27],[0,32],[2,27],[3,16]],m,ink);else emblem(g,'bow',0,11,5,t,b);for(let y=22;y<36;y+=6)box(g,1,y,2,2,t,null);
  if(extra('badge'))box(g,9,18,6,5,t,ink);break;
 case'kimono':skirt(extra('hakama')?96:99,extra('sleeves')?16:9,false,C.id===30?b:a,t);if(!F)line(g,[[0,48],[0+sw,96]],mix(C.id===30?b:a,.6),2.8);if(extra('sleeves')){for(let h of [-1,1])poly(g,[[h*w,5],[h*(w+9),13],[h*(w+12),37],[h*(w+3),36],[h*(w-2),16]],a,ink,1.8)}wrap();box(g,-w-2,35,(w+2)*2,10,t,ink);box(g,-4,37,8,6,b,ink);if(extra('obi'))emblem(g,'bow',-w*.78,43,9,m,t);
  for(let i=-1;i<=1;i++)emblem(g,C.motif,i*10+sw,64+Math.abs(i)*12,4,m,t);break;
 case'samurai':armor();for(let y=44;y<=68;y+=8){poly(g,[[-w-5,y],[w+5,y],[w+7,y+6],[-w-7,y+6]],a,ink,1.5);line(g,[[-w-4,y+3],[w+4,y+3]],t,1.6)}break;
 case'ninja':case'martial':wrap();belt();if(extra('scarf')){poly(g,[[-w,5],[w,5],[w,13],[-w,13]],b,ink);poly(g,[[-w,10],[-w-28+sw,5],[-w-20+sw,16],[-w+2,17]],b,ink)}break;
 case'cat':if(F)skirt(67,12,true);wrap();belt();emblem(g,'bell',0,12,6,t,m);break;
 case'sailor':if(F&&extra('skirt'))skirt(66,9,false,b,a);poly(g,[[-w-2,7],[-7,4],[0,23],[7,4],[w+2,7],[w-3,18],[0,27],[-w+3,18]],b,ink,1.6);line(g,[[-w,8],[0,24],[w,8]],t,2);emblem(g,'ribbon',0,28,5,m,a);break;
 case'work':case'diver':if(extra('apron'))bib(80);else{poly(g,[[-w+3,11],[w-3,11],[w-3,48],[-w+3,48]],a,ink);if(extra('overalls')){poly(g,[[-12,7],[-8,7],[-5,26],[5,26],[8,7],[12,7],[12,39],[-12,39]],b,ink);box(g,-7,29,14,8,t,ink)}}belt();break;
 case'sport':case'beach':poly(g,[[-w+2,7],[-7,5],[0,12],[7,5],[w-2,7],[w-3,40],[-w+3,40]],a,ink);line(g,[[-w+4,8],[-w+4,38]],t,3);line(g,[[w-4,8],[w-4,38]],b,3);line(g,[[-7,6],[0,12],[7,6]],t,2);emblem(g,C.motif,0,26,8,m,b);break;
 case'coat':case'rain':case'casual':coat(C.style==='casual'?57:86,C.style!=='rain');if(C.style==='rain'){line(g,[[0,6],[0,45]],t,2.5);for(let i=18;i<44;i+=8)box(g,1,i,2,2,m,null)}if(extra('collar'))poly(g,[[-w-1,6],[-7,2],[0,14],[7,2],[w+1,6],[w-4,19],[0,21],[-w+4,19]],b,ink);if(extra('scarf')){box(g,-w,4,2*w,8,b,ink);poly(g,[[-w+2,9],[-w-24+sw,2],[-w-20+sw,16],[-w+3,16]],b,ink)}break;
 case'gladiator':armor();skirt(64,6,false);break;
 }
 if(!['mascot','skeleton','sport','beach'].includes(C.style)){
  // A deliberately different emblem and colour placement for each costume, not merely a palette swap.
  emblem(g,C.motif,phase==='down'?3:4,22,4.7,m,t);
  if(extra('pockets')||extra('tools')||extra('utility')){box(g,-w+4,43,7,9,b,ink);line(g,[[-w+5,44],[-w+10,44]],t,1.5);if(extra('tools'))line(g,[[-w+4,42],[-w+1,34]],m,2.5)}
  if(extra('split')){poly(g,[[0,15],[w-2,12],[w-4,38],[0,43]],b,ink,1.8);line(g,[[0,15],[0,43]],t,2);emblem(g,C.motif,8,25,3,m,t)}
  if(extra('chains')){line(g,[[-w+1,31],[-5,37],[5,37],[w-1,30]],t,2);for(let i=-1;i<=1;i++)ellipse(g,i*6,36+Math.abs(i),2.4,1.8,null,mix(t,.8),1)}
  if(extra('epaulettes'))for(const h of [-1,1]){box(g,h*w-5,6,10,5,t,ink);for(let i=-2;i<=2;i++)line(g,[[h*w+i*2,11],[h*w+i*2,15]],m,1.2)}
 }
}
function back(g,C,sex,phase,q){const [a,b,t,m]=C.pal,F=sex==='f',w=F?15:19,sw=phase==='walk'?[0,4,0,-4][q]:0,ex=x=>C.extras.includes(x);

 if(ex('cape')||ex('veil')||ex('stole')||ex('tailcoat')||ex('long')){
   let col=ex('veil')?mix(a,1.3):b,ln=ex('veil')?92:90;
   poly(g,[[-w-3,6],[-w-5,24],[-w-22+sw,ln-2],[-w-7+sw,ln-7],[3+sw,ln+1],[8,36],[w+2,9]],col,ink,2);
   poly(g,[[-w-3,12],[-w-18+sw,ln-4],[-w-8+sw,ln-8],[-w+3,28]],mix(col,.62),null);line(g,[[-w-4,24],[-w-21+sw,ln-2],[-w-7+sw,ln-7],[2+sw,ln]],t,2);
 }
 if(ex('foxtail')){poly(g,[[-w,42],[-w-15,30],[-w-32,29],[-w-42,18],[-w-56,25],[-w-59,40],[-w-46,52],[-w-24,57],[-w,49]],a,ink,2);poly(g,[[-w-42,18],[-w-56,25],[-w-59,40],[-w-46,52],[-w-40,43],[-w-48,37],[-w-36,32]],b,ink,1.5);line(g,[[-w-51,32],[-w-44,44]],mix(b,1.15),2)}
 if(ex('cat tail')){line(g,[[-w,45],[-w-12,51],[-w-27,38],[-w-30,22],[-w-24,19]],ink,8);line(g,[[-w,45],[-w-12,51],[-w-27,38],[-w-30,22],[-w-24,19]],a,5);line(g,[[-w-29,22],[-w-24,19]],t,2)}
 if(ex('pufftail')){ellipse(g,-w-6,46,9,8,b,ink,2);ellipse(g,-w-8,43,5,4,mix(b,1.2),null)}
 if(ex('fin'))poly(g,[[-w-4,28],[-w-25,14],[-w-18,48],[-w-4,54]],a,ink,2);
 if(ex('wings'))for(let j=0;j<2;j++){let k=j*9;ellipse(g,-w-9-k,20+j*10,13,8,mix(b,1.2),ink,1.7);line(g,[[-w-15-k,17+j*10],[-w-5-k,20+j*10]],t,1.6)}
 if(ex('basket')||ex('satchel')||ex('tank')){let col=ex('tank')?t:b;poly(g,[[-w-13,11],[-w+3,11],[-w+5,45],[-w-21,48],[-w-25,19]],col,ink,2);box(g,-w-17,18,10,23,mix(col,.8));emblem(g,ex('tank')?'bolts':ex('basket')?'weave':'envelope',-w-11,30,5,m,t)}
 if(ex('ring')){ellipse(g,-4,43,w+10,9,a,ink,2);ellipse(g,-4,43,w+2,4,b,ink,1.5)}
}
function body(data,C,sex,phase,q,nx,ny,hipx,hipy,hands,makeCanvas){const original=new Uint8ClampedArray(data.data);colorBase(data,C,ny,sex);
 const ox=nx-7,oy=ny+3,dy=hipy-oy,dx=hipx+6-ox,rot=phase==='down'?Math.atan2(-dx,Math.max(5,dy)):clamp(Math.atan2(-dx,Math.max(24,dy)),-.48,.48),scale=sex==='f'?1:1.035;
 function layer(fn){const c=makeCanvas(),g=c.getContext('2d',{willReadFrequently:true});g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,256,256);g.translate(ox,oy);g.rotate(rot);g.scale(scale,scale);fn(g,C,sex,phase,q);return g.getImageData(0,0,256,256).data}
 const B=layer(back),D=layer(drawGarment),A=data.data;
 // Mascot padding is a new silhouette around the cloth and paws, not the old bare arms.
 if(C.style==='mascot'){const base=new Uint8ClampedArray(A),col=rgb(mix(C.pal[0],.69));for(let y=Math.max(0,ny+11);y<217;y++)for(let x=5;x<251;x++){const i=(y*256+x)*4;if(base[i+3])continue;let near=false;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)if(base[i+(dy*256+dx)*4+3]>200){near=true;break}if(near){A[i]=col[0];A[i+1]=col[1];A[i+2]=col[2];A[i+3]=255}}}
 for(let i=0;i<A.length;i+=4){if(!A[i+3]&&B[i+3]>125){A[i]=B[i];A[i+1]=B[i+1];A[i+2]=B[i+2];A[i+3]=255}}
 for(let i=0;i<A.length;i+=4){if(D[i+3]<136)continue;const x=i/4&255,y=(i/4)>>8;
  // The baked pose anchors keep the gloves/skin and held gear aligned; never paint over moving hands.
  const close=(px,py,r)=>(x-px)**2+(y-py)**2<r*r;
  if(close(nx,ny,8)||hands.some(([hx,hy])=>close(hx,hy,9.5))&&(A[i+3]===254||A[i+3]===255&&A[i]+A[i+1]+A[i+2]<100))continue;
  if(A[i+3]===254&&C.style!=='mascot'&&(y<ny+35||hands.some(([hx,hy])=>close(hx,hy,14))))continue;
  // Preserve distant limb silhouettes, add physically new cloth panels and hems only within local torso.
  const l=D[i]*.299+D[i+1]*.587+D[i+2]*.114,old=original[i]*.299+original[i+1]*.587+original[i+2]*.114,grain=(((x>>1)+(y>>1)*3)%11===0?-.055:0),fold=original[i+3]>245&&old>34?clamp((old-115)/340,-.14,.14):0,shade=l>46?1+grain+fold:1;for(let j=0;j<3;j++)A[i+j]=Math.round(clamp(D[i+j]*shade,0,255));A[i+3]=255;
 }
 return data
}
function drawHat(g,C){const [a,b,t,m]=C.pal,k=C.hat,hi=mix(a,1.22),sh=mix(a,.65);
 const brim=(w=26,h=6,col=a)=>{ellipse(g,0,0,w,h,col,ink,2);line(g,[[-w+4,1],[0,4],[w-4,0]],t,1.8)};
 const cap=(w=20,h=20,col=a)=>{poly(g,[[-w,0],[-w+3,-h+4],[-w*.5,-h],[w*.5,-h],[w-3,-h+4],[w,0]],col,ink,2);poly(g,[[-w+5,-h+4],[-w*.5,-h],[0,-h],[0,0],[-w+2,0]],hi,null);box(g,-w, -5,w*2,5,b,ink);brim(w+4,4,b)};
 const hood=(ear,animal)=>{ // hollow face opening beneath the hat
  poly(g,[[-31,17],[-32,-3],[-25,-17],[-12,-24],[12,-24],[26,-17],[32,-4],[31,17],[23,18],[22,0],[12,-4],[-12,-4],[-23,0],[-23,18]],a,ink,2);
  if(ear==='round')for(let s of [-1,1]){ellipse(g,s*23,-21,8,8,a,ink);ellipse(g,s*23,-21,4,4,b,ink,1)}
  if(ear==='point')for(let s of [-1,1]){poly(g,[[s*14,-20],[s*28,-40],[s*31,-12]],a,ink,2);poly(g,[[s*18,-21],[s*27,-32],[s*27,-16]],b,ink,1)}
  if(ear==='long')for(let s of [-1,1]){ellipse(g,s*15,-38,7,21,a,ink,2);ellipse(g,s*15,-38,3.5,14,b,ink,1)}
  if(ear==='horn')for(let s of [-1,1]){ellipse(g,s*27,-18,7,8,t,ink);line(g,[[s*29,-22],[s*24,-14]],b,2)}
  if(animal==='frog'){ellipse(g,-17,-23,9,10,a,ink);ellipse(g,17,-23,9,10,a,ink);ellipse(g,-17,-23,4,5,t,ink);ellipse(g,17,-23,4,5,t,ink)}
  if(animal==='slime'){poly(g,[[-14,-22],[0,-39],[12,-22]],a,ink,2);ellipse(g,0,-23,10,5,hi,null)}
  if(animal==='shark')poly(g,[[-10,-23],[4,-42],[10,-23]],b,ink);if(animal==='chick')poly(g,[[-7,-22],[0,-34],[6,-21]],m,ink);
  if(animal==='panda'){ellipse(g,-12,-13,5,6,ink,null);ellipse(g,12,-13,5,6,ink,null)}
  else {ellipse(g,-11,-13,2.8,3.4,ink,null);ellipse(g,11,-13,2.8,3.4,ink,null)}
  ellipse(g,0,-9,4,2.6,animal==='chick'||animal==='penguin'?t:b,ink,1);
  line(g,[[-26,-3],[-16,-18],[-6,-21]],hi,2);
 };
 switch(k){
 case'tricorn':case'ghosttricorn':poly(g,[[-32,3],[-27,-12],[-16,-21],[-8,-14],[0,-22],[11,-14],[24,-18],[33,2],[0,8]],a,ink,2);line(g,[[-32,3],[0,6],[32,2]],t,3);emblem(g,C.motif,0,-6,6,m,t);poly(g,[[18,-17],[22,-40],[27,-47],[28,-34],[23,-18]],m,ink,1.5);break;
 case'tophat':cap(19,32,a);emblem(g,C.motif,13,-9,5,t,b);break;
 case'toque':poly(g,[[-21,0],[-21,-15],[-29,-26],[-21,-38],[-10,-35],[-3,-43],[9,-38],[18,-40],[29,-31],[25,-17],[20,-13],[20,0]],a,ink,2);line(g,[[-15,-35],[-13,-12],[-11,-3]],mix(a,.75),2);line(g,[[4,-38],[2,-12],[4,-3]],mix(a,.75),2);box(g,-21,-6,42,9,t,ink);break;
 case'maid':poly(g,[[-29,3],[-26,-8],[-17,-14],[-7,-13],[1,-17],[10,-13],[19,-14],[27,-7],[30,3],[22,-2],[0,-6],[-22,-2]],b,ink,2);for(let i=-2;i<=2;i++)ellipse(g,i*9,-8-Math.abs(i),5,5,mix(b,1.15),t,1);emblem(g,'bow',17,-5,5,m,t);break;
 case'beret':ellipse(g,-4,-10,30,12,a,ink,2);box(g,-24,-2,47,5,b,ink);emblem(g,C.motif,12,-8,4,t,m);break;
 case'cap':case'baseball':case'visor':case'lampcap':case'firehelmet':cap(k==='firehelmet'?26:24,k==='visor'?12:18,a);poly(g,[[8,0],[35,1],[42,7],[9,7]],b,ink,1.7);emblem(g,k==='lampcap'?'lantern':C.motif,4,-10,5,t,m);break;
 case'sailor':poly(g,[[-25,0],[-24,-17],[-10,-21],[10,-21],[24,-17],[25,0]],a,ink,2);box(g,-25,-3,50,5,b,ink);emblem(g,'anchor',5,-11,4,t,m);break;
 case'straw':case'cowboy':case'rainhat':brim(37,7,b);cap(20,18,a);if(k==='straw'){line(g,[[-18,-11],[18,-11]],t,2);line(g,[[-14,-15],[14,-15]],t,1.2)}if(k==='cowboy'){line(g,[[-34,0],[-27,4],[-15,4]],t,2.3);star(g,5,-8,5,t)}break;
 case'witch':poly(g,[[-34,2],[-17,-6],[-13,-17],[-4,-36],[17,-28],[12,-15],[25,-4],[35,4]],a,ink,2);poly(g,[[-13,-17],[-4,-36],[3,-31],[-3,-12]],hi,null);line(g,[[-18,-6],[12,-3],[25,-5]],t,3);star(g,16,-26,6,m);break;
 case'crown':case'icecrown':case'coral':case'crownhelm':case'mirrorcrown':case'pharaoh':case'kagura':{const h=k==='icecrown'?24:k==='coral'?21:17;poly(g,[[-26,3],[-26,-h],[-15,-8],[-8,-h-4],[0,-8],[8,-h-4],[16,-8],[26,-h],[26,3]],t,ink,2);line(g,[[-24,-1],[24,-1]],a,3);diamond(g,0,-10,6,m,ink);for(let q of [-1,1])diamond(g,q*17,-7,3,b,ink);if(k==='kagura')for(let q of [-1,1])line(g,[[q*24,3],[q*27,16]],m,2);break}
 case'dragonhelm':case'cresthelm':case'plumehelm':case'helmet':case'bonehelm':case'thornhelm':case'bellhelm':case'samurai':case'lionhelm':case'diving':case'aviator':case'goggles':case'beekeeper':{cap(26,22,a);poly(g,[[-27,1],[-30,17],[-23,22],[-21,6],[-13,3]],b,ink,1.7);poly(g,[[27,1],[30,16],[23,20],[21,6],[13,3]],b,ink,1.7);
   if(['dragonhelm','thornhelm','bonehelm','samurai'].includes(k))for(let q of [-1,1])poly(g,[[q*18,-13],[q*33,-34],[q*29,-9],[q*15,-8]],t,ink,1.8);
   if(k==='plumehelm'||k==='cresthelm'){poly(g,[[-7,-20],[-8,-44],[1,-49],[11,-37],[7,-20]],b,ink,2);line(g,[[-3,-42],[3,-34],[2,-21]],m,2)}
   if(k==='goggles'||k==='aviator'||k==='diving'||k==='beekeeper'){for(let q of [-1,1]){ellipse(g,q*11,-5,9,7,t,ink,1.7);ellipse(g,q*11,-5,6,4,m,ink,1);line(g,[[q*11-3,-7],[q*11+1,-9]],'#f0f1ea',1.5)}}
   emblem(g,C.motif,0,-17,5,t,m);break}
 case'slime':hood('none','slime');break;case'bear':hood('round','bear');break;case'rabbit':hood('long','rabbit');break;case'fox':hood('point','fox');break;case'panda':hood('round','panda');break;case'chick':hood('none','chick');break;case'penguin':hood('none','penguin');break;case'frog':hood('none','frog');break;case'sheep':hood('horn','sheep');break;case'shark':hood('none','shark');break;case'fur':cap(25,22,a);poly(g,[[-26,0],[-29,17],[-21,20],[-17,2]],b,ink,1.7);poly(g,[[26,0],[29,17],[21,20],[17,2]],b,ink,1.7);line(g,[[-24,0],[-15,-5],[0,-7],[15,-5],[24,0]],t,6);break;case'wolf':hood('point','normal');line(g,[[-25,-4],[-12,-19],[12,-19],[25,-4]],b,5);break;
 case'cat':line(g,[[-28,2],[-19,-4],[0,-5],[19,-4],[28,2]],a,5);for(let q of [-1,1]){poly(g,[[q*9,-4],[q*23,-29],[q*29,0]],a,ink,2);poly(g,[[q*15,-6],[q*23,-22],[q*25,-3]],t,ink,1)}emblem(g,'bell',19,0,3,m,t);break;
 case'flower':case'flowercrown':case'rose':case'hana':line(g,[[-26,-1],[-15,-10],[0,-12],[15,-10],[26,-1]],b,3);for(let i=-2;i<=2;i++){if(k==='hana'&&i<1||k==='rose'&&Math.abs(i)>1)continue;rose(g,i*10,-9+Math.abs(i)*2,6,i%2?m:t,ink)}if(k==='hana')for(let y=0;y<16;y+=5)diamond(g,24,y,3,m);break;
 case'halo':case'brokenhalo':if(k==='halo')ellipse(g,0,-26,26,6,null,t,3);else{g.beginPath();g.ellipse(0,-26,26,6,0,Math.PI*.2,Math.PI*1.77);g.strokeStyle=m;g.lineWidth=3;g.stroke()}if(k==='brokenhalo'){for(const q of [-1,1])poly(g,[[q*17,-9],[q*24,-23],[q*26,-8]],a,ink,1.8)}break;
 case'headband':case'ninja':poly(g,[[-27,-3],[-20,-13],[20,-13],[27,-3],[25,3],[-25,3]],a,ink,2);box(g,-11,-10,22,10,t,ink);emblem(g,C.motif,0,-5,4,m,b);break;
 case'hood':case'skull':case'beak':case'foxmask':case'mask':case'nurse':case'turban':case'antlers':{if(k==='nurse'){poly(g,[[-21,1],[-18,-12],[18,-12],[21,1]],a,ink,2);emblem(g,'heart',0,-6,5,m,b)}else if(k==='antlers'){line(g,[[-22,1],[-23,-14],[-34,-29],[-34,-40]],t,4);line(g,[[22,1],[23,-14],[34,-29],[34,-40]],t,4);for(let q of [-1,1])line(g,[[q*27,-24],[q*41,-27]],t,3);brim(28,5,b)}else if(k==='turban'){ellipse(g,0,-10,29,17,a,ink);line(g,[[-25,-5],[6,-21],[23,-10]],t,3);diamond(g,0,-11,7,m)}else if(k==='mask'||k==='foxmask'){poly(g,[[8,-13],[27,-16],[30,-2],[24,10],[16,4],[8,-1]],a,ink);ellipse(g,19,-3,4,2,b,ink,1);emblem(g,C.motif,24,-8,3,t,m)}else{hood('none','normal');if(k==='beak')poly(g,[[18,-3],[35,3],[18,9]],t,ink,1.4);if(k==='skull')emblem(g,'bones',0,-17,6,t,b)}break}
 case'pumpkin':case'mushroom':ellipse(g,0,-11,32,19,a,ink,2);if(k==='pumpkin'){for(let q of [-1,1])line(g,[[q*12,-27],[q*18,-12],[q*10,5]],sh,2.5);box(g,-4,-34,8,8,b,ink);for(let q of [-1,1])poly(g,[[q*10,-14],[q*5,-5],[q*15,-5]],ink,null)}else{brim(30,5,b);for(let q of [-1,0,1])ellipse(g,q*15,-14+Math.abs(q)*3,6,4,m,ink,1)}break;
 case'bee':hood('none','normal');for(let q of [-1,1]){line(g,[[q*12,-23],[q*20,-35]],a,3);ellipse(g,q*20,-37,4,4,t,ink)}break;
 default:cap();emblem(g,C.motif,0,-8,5,t,m);
 }
}
function hat(g,C,cX,cY,headTop,phase,small){g.save();g.translate(cX-8,cY-headTop+5);const s=clamp(headTop/47,.72,1.37)*(small?.96:1);g.scale(s,s);if(phase==='down')g.rotate(-.4);drawHat(g,C);g.restore()}
function tintWing(data,id){const A=data.data;for(let i=0;i<A.length;i+=4){if(!A[i+3])continue;const l=A[i]*.299+A[i+1]*.587+A[i+2]*.114,f=clamp(l/255,0,1),pal=id===61?[19+f*58,15+f*42,30+f*78]:[54+f*164,44+f*128,68+f*70];for(let j=0;j<3;j++)A[i+j]=Math.round(pal[j]);A[i+3]=A[i+3]>122?255:0}return data}
return {list,body,hat,drawHat,drawGarment,back,source,tintWing};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=CrownCostumeArt;
