// 2.2: The old procedural artwork baker has been retired.
// Use the game's actual raster layers and native renderer instead.
const {spawnSync}=require('node:child_process'),path=require('node:path');
const args=process.argv.slice(2).filter(x=>/^\d+$/.test(x));
const r=spawnSync(process.execPath,[path.join(__dirname,'../test_redraw_native.cjs'),...args],{stdio:'inherit'});
process.exit(r.status??1);
