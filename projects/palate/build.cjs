const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),sharp=require('sharp');
const root=__dirname,out=path.join(root,'public');
async function build(){
 fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(path.join(out,'images'),{recursive:true});
 for(const file of ['index.html','app.js','catalog.js','styles.css','photo-index.js'])fs.copyFileSync(path.join(root,file),path.join(out,file));
 const index={},variants={},previews={};let originalBytes=0,thumbBytes=0,largeBytes=0;
 for(const file of fs.readdirSync(path.join(root,'photos')).filter(x=>/^photo-\d+\.js$/.test(x))){
  const raw=fs.readFileSync(path.join(root,'photos',file),'utf8'),match=raw.match(/Object\.assign\(window\.PALATE_PHOTOS\s*\|\|=\s*\{\},\s*(\{[\s\S]*\})\);?\s*$/);
  if(!match)throw Error('Invalid photo data: '+file);
  for(const [id,uri] of Object.entries(JSON.parse(match[1]))){
   const m=uri.match(/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/);
   if(!m||!/^\w{2}-\d+$/.test(id)||index[id])throw Error('Invalid or duplicate photo: '+id);
   const original=Buffer.from(m[2],'base64');originalBytes+=original.length;
   previews[id]='data:image/webp;base64,'+(await sharp(original).rotate().resize({width:32}).webp({quality:42}).toBuffer()).toString('base64');
   const tag=crypto.createHash('sha256').update(original).update('webp-v1').digest('hex').slice(0,10);
   for(const [size,width,quality] of [['card',480,78],['detail',1080,83]]){
    const filename=id+'-'+tag+'-'+size+'.webp';
    const img=await sharp(original).rotate().resize({width,withoutEnlargement:true}).webp({quality}).toBuffer();
    fs.writeFileSync(path.join(out,'images',filename),img);
    if(size==='card'){index[id]='images/'+filename;thumbBytes+=img.length}else{variants[id]='images/'+filename;largeBytes+=img.length}
   }
  }
 }
 if(Object.keys(index).length!==67)throw Error('Expected 67 curated photos');
 fs.appendFileSync(path.join(out,'photo-index.js'),'\nwindow.PALATE_IMAGE_FILES='+JSON.stringify(index)+';\nwindow.PALATE_LARGE_IMAGES='+JSON.stringify(variants)+';\n');
 fs.appendFileSync(path.join(out,'photo-index.js'),'window.tinyPhotos='+JSON.stringify(previews)+';');
 const read=file=>fs.readFileSync(path.join(out,file),'utf8');
 const html=read('index.html').replace('</head>',()=>['us-02','us-06','us-07','us-08'].map(id=>'<link rel="preload" as="image" href="'+index[id]+'">').join('')+'</head>').replace('<link rel="stylesheet" href="styles.css">',()=>'<style>'+read('styles.css')+'</style>').replace(/<script defer src="(.*?)"><\/script>/g,(_,file)=>'<script>'+read(file)+'</script>');
 fs.writeFileSync(path.join(out,'index.html'),html);
 console.log('Optimized '+Object.keys(index).length+' photos: originals '+originalBytes+' bytes; card set '+thumbBytes+' bytes; detail set '+largeBytes+' bytes');
}
build().catch(e=>{console.error(e);process.exitCode=1});
