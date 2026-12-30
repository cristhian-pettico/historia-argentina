# Ferrocarriles · 1868

Abrir ferrocarriles_1868.html junto a sus carpetas de avisos e impresos. El archivo anual reúne 49 ediciones de La Nación Argentina. De ellas, 48 contienen horarios regulares. El mapa histórico suma esas 48 al conjunto anterior y conserva 221 ediciones. El 29 de marzo se documentan solo los extremos del servicio de la Boca. Los 136 avisos recortados corresponden a 464 cuadros regulares de Etapa 18. El cotejo visual fue selectivo. Las imágenes reducidas de Etapa 15 y las transcripciones conservan sus identificadores, sin sustituir al original.

| Línea | Fechas | Cuadros | Recorridos graficados |
|---|---:|---:|---:|
| Boca | 40 | 80 | 977 |
| Norte | 15 | 60 | 367 |
| Oeste | 40 | 160 | 852 |
| Sud | 41 | 164 | 1175 |

Los 3371 recorridos se cuentan por columna y edición. Un tren habilitado en ambos filtros se cuenta una vez. El diagrama representa tramos recuperados de horarios anunciados. No mide los trenes que efectivamente circularon. De las 3620 columnas, 65 están vacías y otras 184 no proporcionan un recorrido compatible de al menos dos estaciones. Consultar viajes.csv y control_mapa_1868.csv. La suma de referencias en los dos filtros es 5503.

## Criterios históricos

- Primer cuadro recuperado con Puente de Barracas el 12 de julio, con vigencia del 9. Lanús se incorpora desde la edición del 18 de octubre. Son primeras apariciones documentadas en esta muestra. Puente de Barracas se representa esquemáticamente a 7,2 km del origen y Lanús se interpola a 9 km. No se han verificado las ubicaciones ni kilometrajes exactos. Se mantienen las aproximaciones del catálogo anterior.
- Se asignan las estaciones por posición en cada diseño y sentido, preservando el texto de cada fila. En el Oeste se conserva la doble fila de Mercedes y se separan kilómetros y marcas de cruce. En el Norte se conserva X sin adjudicarle un significado. Las dos horas incompletas del segundo regreso laboral se dejan sin completar en once ediciones. No extrapolar la falta de horarios regulares del Norte después de septiembre a un cierre de la línea.
- El Sud anuncia un regreso de Chascomús a las 02:30 en diez ediciones. Dos columnas de la tarde por edición contienen la leyenda de domingos y fiestas. Las 52 celdas de leyenda no se interpretan como horas. Las visitas a boletería quedan fuera del mapa. La columna física y el turno permiten identificar trenes sin numeración impresa.
- Una mancha cubre parte del aviso de la Boca del 21 de junio. No se completaron los huecos con otra edición. Las fechas de vigencia dudosas permanecen como figuran o se marcan sin identificar. El aviso del Sud del 29 de noviembre lleva fecha de 1858. No se aplicó automáticamente a las tablas de diciembre. El archivo separa el anuncio del 29 de marzo y los horarios para Recoleta del 20 de septiembre y Palermo del 11 de noviembre, publicados el 8. Los cuadros de eventos no se suman a los regulares.

## Control documental

Las 41805 celdas cotejadas por código con la transcripción contienen 23010 propuestas de hora, 17600 signos, 501 blancos, 52 menciones de restricción y 642 pendientes. Se conservan 311 dudosas, 285 alertas de secuencia, 24 de franja y 22 horas incompletas. La conversión usa el turno y la posición de columna. Se apartan repeticiones, retrocesos e intervalos mayores de 90 minutos. En el mapa se exige secuencia creciente y sentido compatible, con un máximo de 75 km/h sobre distancias aproximadas. El recorrido compatible más largo conserva 21506 puntos horarios. Quedan fuera 1303 lecturas sin estación cartográfica, 171 sin tramo suficiente y 30 por orden o velocidad. Los controles detectan anomalías pero no certifican la exactitud de cada lectura. Las diferencias entre ediciones son textuales. No equivalen por sí solas a cambios de servicio.

## Ahorro de lectura

El texto de las 464 tablas pasa de 200620 a 33188 tokens o200k_base en compacto.jsonl, con recuperación literal comprobada. Cada línea contiene fecha, inicial, identificador, referencia y contenido. El valor 0 identifica un texto íntegro. Las otras referencias numeran líneas desde 1 y sustituyen campos separados por barra vertical desde el índice 0. El 83,5 % corresponde al texto de las tablas. Excluye imágenes, razonamiento y respuestas.
