
const carpetas={'mecanismos':'mecanismos','infraestructura':'infraestructura','comercio exterior':'comercio-exterior','investigación':'investigacion','videos':'videos'}
function mostrar(ruta,titulo,descripcion='',portada,subs){
 const carpeta=ruta.split('/')[0]
 if(!Object.hasOwn(carpetas,carpeta)||carpetas[carpeta]!==document.querySelector("main section").id)return
 const url=ruta.split('/').map(encodeURIComponent).join('/')
 const item=document.createElement('article')
 const enlace=document.createElement('a')
 enlace.href=url
 enlace.textContent=titulo
 if(/\.(mp4|webm|mov|ogv)$/i.test(ruta)){
  const video=document.createElement('video')
  video.src=url;video.controls=true;video.playsInline=true;video.preload=portada?'none':'metadata'
  if(portada)video.poster='medios/'+portada
  if(subs)for(const lang of ['es','en']){
   const t=document.createElement('track')
   t.kind='subtitles';t.srclang=lang;t.label=lang==='es'?'Español':'English'
   t.src='medios/'+ruta.split('/').pop().replace(/\.mp4$/,'-'+lang+'.vtt');video.append(t)
  }
  item.append(video)
 }else if(/\.(png|jpe?g|webp|gif|svg|avif)$/i.test(ruta)){
  const img=document.createElement('img')
  img.src=url;img.alt=titulo;img.loading='lazy'
  const link=enlace.cloneNode(false);link.append(img);item.append(link)
 }
 const h=document.createElement('h3')
 if(descripcion)h.textContent=titulo
 else h.append(enlace)
 item.append(h)
 if(descripcion){const p=document.createElement('p');p.textContent=descripcion;item.append(p)}
 document.querySelector('#'+carpetas[carpeta]+' .grid').append(item)
}
const conocidos=new Set()
for(const [tipo,titulo,archivo,descripcion,portada,subs] of publicaciones){
 const ruta=tipo+'/'+archivo
 conocidos.add(ruta);mostrar(ruta,titulo,descripcion,portada,subs)
}
for(const ruta of window.archivos||[]){
 if(/^infraestructura\/archivo186[789]\//.test(ruta))continue
 if(conocidos.has(ruta)||/\.vtt$/i.test(ruta))continue
 const nombre=ruta.split('/').pop()
 if(!nombre.startsWith('.'))mostrar(ruta,nombre.replace(/\.[^.]+$/,'').replace(/[_-]+/g,' '))
}

