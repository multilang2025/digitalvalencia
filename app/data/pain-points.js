// Customer pain points in prose (ES), one entry per service slug plus the home page. Rendered by components/PainPoints.js.
// Rules (docs/12-editorial-style.md): second person, 2-4 sentences per paragraph, no figures without a source, nothing invented:
// these are recognisable situations, never client stories. Promises must match "includes"/"deliverables" in services.js.
// Inline links: [text](/path/). Shape: { h2, blocks: [[h3, paragraph, paragraph...], ...] }

export const PAIN_ES = {
  home: {
    h2: 'Lo que frena a muchas pymes de Valencia cuando buscan clientes',
    blocks: [
      [
        'Haces bien tu trabajo y aun así te encuentran poco',
        'Durante años bastó con el boca a boca. Un cliente contento traía al siguiente y el teléfono sonaba solo. Hoy, incluso quien llega recomendado busca tu nombre en Google antes de llamar, y quien no te conoce busca el servicio y elige entre lo que ve.',
        'Si en ese momento aparece una web antigua, una ficha con el horario mal o directamente otra empresa, la consulta se pierde sin que te enteres. Ahí es donde el [SEO local](/servicios/seo-local-valencia/) y una [web clara en el móvil](/servicios/diseno-web-valencia/) cambian lo que ocurre después de la búsqueda.',
      ],
      [
        'Pagas marketing y nadie sabe decirte qué ha traído',
        'Un poco en anuncios, otro poco en redes, la cuota de la web y quizá una factura mensual que ya nadie recuerda por qué empezó. Cada gasto parece razonable por separado. El problema llega cuando preguntas cuántos clientes ha traído cada uno y la respuesta es un gráfico de visitas.',
        'Con la [medición de consultas](/servicios/analitica-web-valencia/) en su sitio puedes comparar un canal con otro. A partir de ahí decides con calma qué mantener, qué subir y qué cortar.',
      ],
      [
        'El día se va en tareas que se repiten',
        'Copiar un pedido del correo a la hoja de cálculo, rehacer el mismo presupuesto, buscar quién tenía la última versión. Son diez minutos aquí y allá que acaban ocupando la tarde, justo la que ibas a dedicar a vender o a irte a casa.',
        'Muchas de esas tareas tienen reglas fijas y se pueden [automatizar una a una](/servicios/automatizacion-de-procesos/), sin cambiar de golpe todos tus programas. En la [auditoría gratuita](/presupuesto/) cuentas cuál de estas tres situaciones te pesa más y sales con un primer paso concreto.',
      ],
    ],
  },

  'seo-valencia': {
    h2: 'Por qué una buena empresa de Valencia pasa desapercibida en Google',
    blocks: [
      [
        'Dependes de las recomendaciones, hasta que llega un mes flojo',
        'Tus clientes repiten y hablan bien de ti. Pero fuera de ese círculo casi nadie sabe que existes: quien busca tu servicio en Google ve a otras empresas, les pide precio a ellas y nunca llega a compararte.',
        'Es un problema difícil de ver porque no deja rastro. Nadie te avisa de la consulta que se fue a otra web, así que un mes tranquilo se achaca a la época del año o al mercado.',
      ],
      [
        'Tu web habla de la empresa y tu cliente pregunta otra cosa',
        'Muchas webs de pymes se hicieron para presentarse: la historia, el equipo, una foto de la nave o del despacho. Tu cliente escribe en el buscador un servicio, una avería, un precio o un barrio. Si ninguna página contesta a eso, Google tiene poco que enseñarle.',
        'También ocurre con las webs que resumen seis servicios en una sola página, a tres líneas cada uno. Para quien busca solo uno de ellos, resulta más útil la página de otra empresa que lo explica entero. Por eso el plan parte de un mapa: qué busca tu cliente y qué página le responde.',
      ],
      [
        'Ya pagaste por SEO y te quedaste sin saber qué se hizo',
        'Puede que ya tengas esa experiencia: informes con muchas gráficas, palabras que nadie te explicó y, al cabo de los meses, la sensación de haber pagado por algo invisible. Es normal que cualquier propuesta nueva te suene igual.',
        'Aquí recibes primero un documento que puedes leer y discutir, con las páginas que se tocan, el orden y quién hace cada cosa. Cada mes ves lo hecho junto a las consultas recibidas y, como el trabajo es mes a mes, sigues porque te compensa. Para saber qué está frenando tu web, [pide la auditoría SEO gratuita](/presupuesto/?servicio=seo): son 20 minutos.',
      ],
    ],
  },

  'seo-tecnico': {
    h2: 'Cuando lo que frena tu web está donde nadie lo ve',
    blocks: [
      [
        'Publicas páginas nuevas y es como si no existieran',
        'Has invertido en textos, en fotos y en una web que se ve bien. Aun así, buscas tu propio servicio y no sales, o sale una página vieja que creías borrada. Desde fuera todo parece correcto y nadie sabe decirte qué pasa.',
        'La causa suele estar debajo: una etiqueta que pide a Google que ignore la página, tres direcciones distintas para el mismo contenido, un sitemap desactualizado o una carga tan lenta que el visitante se marcha antes de leer. Cada fallo es pequeño, y juntos dejan sin efecto todo lo que publicas encima.',
      ],
      [
        'Quien hizo la web ya no contesta y tocarla da miedo',
        'La montó un conocido, después pasó por otra empresa y hoy tiene complementos que nadie se atreve a actualizar. Un cambio sencillo se convierte en un riesgo, así que se deja para más adelante. Mientras tanto se acumulan los errores.',
        'Una auditoría escrita pone orden: qué está mal, qué consecuencias tiene y qué conviene arreglar primero. Las correcciones se aplican y se comprueban una vez publicadas, o se entregan explicadas a tu equipo de desarrollo si prefieres que lo haga él.',
      ],
      [
        'Estrenas web y al mes siguiente llaman menos',
        'Cambiar de plataforma o de dominio es el momento más delicado. Las direcciones antiguas acumulan enlaces, visitas y posiciones; si desaparecen sin avisar a Google, ese valor se pierde justo cuando más ilusión había puesta en la web nueva.',
        'Si tienes un cambio previsto, el mejor momento para hablar es antes de firmar el diseño, cuando preparar el mapa de redirecciones todavía es sencillo. Si ya ha ocurrido, la revisión busca qué direcciones se quedaron sin destino. En ambos casos puedes [pedir una auditoría técnica gratuita](/presupuesto/?servicio=seo).',
      ],
    ],
  },

  'seo-para-ia-geo': {
    h2: 'Tu cliente ya pregunta a la IA y la respuesta nombra a otros',
    blocks: [
      [
        'La comparación ocurre antes de que nadie visite tu web',
        'Alguien necesita un abogado, una inmobiliaria o un proveedor y, en lugar de abrir diez resultados, se lo pregunta a ChatGPT. Recibe tres o cuatro nombres con una razón al lado de cada uno. Si el tuyo falta, quedas fuera de una lista que ni siquiera sabías que existía.',
        'Haz la prueba con la pregunta que haría tu cliente, sin escribir tu marca. Es una comprobación rápida y a veces incómoda: aparecen empresas con menos experiencia que la tuya, pero que se explican mejor.',
      ],
      [
        'La IA cuenta de ti algo antiguo o confuso',
        'Un asistente arma su respuesta con lo que encuentra: tu web, tus perfiles, artículos y listados de hace años. Si en cada sitio tu empresa se llama de una forma y los servicios se describen con palabras distintas, el resultado es una descripción vaga, o el servicio que dejaste de ofrecer hace tiempo.',
        'Ordenar esos nombres y esas afirmaciones es trabajo poco vistoso y muy necesario. A partir de ahí, cada página importante dice con claridad qué haces, para quién, en qué zona y quién lo firma, que es justo lo que se puede citar.',
      ],
      [
        'Todo el mundo habla de esto y cuesta saber qué es humo',
        'Alrededor de la IA hay muchas promesas y pocos datos. Conviene decirlo claro: aparecer en una respuesta concreta es algo que nadie puede garantizar, y las respuestas cambian de un día a otro.',
        'Lo que sí puedes tener es una medición constante. Se eligen las preguntas que importan a tu negocio, se mira cada mes quién sale citado y se relaciona con las consultas que recibes. La [auditoría GEO gratuita](/presupuesto/?servicio=seo) te da la primera foto, y si la base de tu web necesita trabajo previo, lo sabrás desde el principio.',
      ],
    ],
  },

  'seo-internacional': {
    h2: 'Tienes la web en varios idiomas y solo responde el mercado español',
    blocks: [
      [
        'Pagaste la traducción y las consultas nunca llegaron',
        'La web se tradujo al inglés, quizá también al francés y al alemán, y se dio el asunto por cerrado. Meses después esas versiones apenas reciben visitas. El texto es correcto, pero usa palabras que un comprador de allí no escribiría en el buscador.',
        'Un mismo producto se busca de maneras distintas en cada país, y a veces con un término que ningún diccionario sugiere. Cuando la investigación se hace por idioma, el texto parte de lo que busca ese comprador y la traducción deja de ser el punto de partida.',
      ],
      [
        'El cliente extranjero llega a la versión equivocada',
        'Un comprador belga abre la página en español. Uno mexicano ve precios y condiciones pensados para España. Se van sin preguntar y en tus datos solo queda una visita corta.',
        'Suele ser un problema de estructura: idiomas mezclados, etiquetas que se contradicen, una versión que se añadió deprisa encima de otra. Cuanto más crece la web, más cuesta deshacerlo, y por eso la decisión sobre dominios e idiomas va al principio del plan.',
      ],
      [
        'Dependes de ferias, distribuidores y contactos de siempre',
        'En Valencia hay muchas empresas que exportan bien y venden fuera gracias a una feria anual, un agente o un distribuidor que controla la relación con el cliente. Funciona, hasta que el agente cambia de cartera o el distribuidor aprieta el margen.',
        'Que un comprador te encuentre directamente te da otra vía, y conviene abrirla por orden. Primero se puntúan los mercados candidatos, después se entra en tres o cuatro y el resto espera a ver los resultados. En la [auditoría gratuita](/presupuesto/?servicio=seo) se revisa tu web en cada idioma que ya tienes.',
      ],
    ],
  },

  'google-ads-valencia': {
    h2: 'Pagas clics cada día y sigues sin saber qué cliente trajeron',
    blocks: [
      [
        'El presupuesto se acaba y el teléfono suena igual',
        'La campaña está activa, Google cobra puntualmente y el panel enseña miles de impresiones. Sin embargo, cuando preguntas en recepción cuánta gente ha llamado por el anuncio, nadie lo sabe. A final de mes toca decidir si se renueva y la decisión se toma por intuición.',
        'Sin saber cuánto cuesta cada consulta, cualquier cifra parece cara o barata según el día. El seguimiento cambia la conversación: esta campaña trajo estas consultas, tantas encajaban con lo que vendes y cada una salió por este importe.',
      ],
      [
        'Te llaman personas que buscaban otra cosa',
        'Vendes a empresas y te escriben particulares. Reparas calderas y te preguntan por un curso. Cada una de esas llamadas te cuesta dos veces, primero el clic y después el rato que alguien dedica a atenderla.',
        'Ocurre cuando los anuncios salen para búsquedas demasiado amplias y nadie revisa la lista. Mirar los términos reales cada mes, excluir los que sobran y escribir anuncios que digan claramente para quién son evita buena parte de ese gasto.',
      ],
      [
        'El anuncio promete algo que la página no enseña',
        'Alguien busca un servicio concreto, pulsa tu anuncio y aterriza en la portada. Tiene que buscar otra vez, desde el móvil y con prisa. Vuelve atrás y abre el siguiente resultado, cuando el clic ya lo has pagado tú.',
        'Por eso el alcance incluye las páginas de destino junto con las campañas. Si ya tienes una cuenta en marcha, [pide la auditoría de tus anuncios](/presupuesto/?servicio=ads) y verás en qué búsquedas se está yendo el dinero. Si todavía no has empezado, sabrás si te conviene hacerlo ahora o trabajar antes el SEO.',
      ],
    ],
  },

  'analitica-web-valencia': {
    h2: 'Tienes muchos datos y ninguna respuesta para decidir',
    blocks: [
      [
        'Cada herramienta te da una cifra distinta',
        'Google Ads dice una cosa, Analytics otra y tu hoja de clientes una tercera. En la reunión se discute cuál es la buena en lugar de decidir qué hacer. Al final gana la opinión de quien habla con más seguridad.',
        'Casi siempre hay una explicación sencilla: cada sistema cuenta algo diferente. Uno suma cualquier clic en el botón, otro solo los formularios enviados y ninguno descarta el spam ni las candidaturas de empleo. La solución empieza por acordar contigo y con ventas qué es una consulta de verdad.',
      ],
      [
        'Recortas a ciegas y a veces cortas lo que funcionaba',
        'Cuando toca ajustar gastos, cae lo que menos se entiende. Puede ser el canal que traía a tus mejores clientes, porque quien descubrió la empresa allí acabó llamando por teléfono una semana después y nadie ató los cabos.',
        'Medir llamadas y formularios, y devolver a la analítica las ventas que se cierran fuera de la web, permite ver el recorrido con más detalle. Así el presupuesto se mueve hacia lo que vende, aunque no sea lo que más visitas trae.',
      ],
      [
        'Alguien instaló GA4 y desde entonces nadie lo abre',
        'El cambio a GA4 dejó a muchas empresas con un panel nuevo, nombres que nadie reconoce y la duda de si está midiendo bien. A eso se suma el aviso de cookies, que cambia lo que se puede registrar. Es lógico acabar cerrando la pestaña.',
        'Lo que recibes es un informe mensual que se lee en unos minutos y contesta a preguntas de negocio: de dónde vienen las consultas, qué mercados convierten y dónde conviene poner el siguiente euro. Para saber si puedes fiarte de tus datos actuales, [pide una revisión gratuita](/presupuesto/?servicio=analitica).',
      ],
    ],
  },

  'consultoria-ia-valencia': {
    h2: 'Todos te dicen que uses la IA y nadie te dice para qué',
    blocks: [
      [
        'Tu equipo ya la usa, cada persona a su manera',
        'Alguien redacta correos con ChatGPT, otra persona resume contratos y una tercera prefiere no tocarlo. Nadie ha hablado de qué datos se pueden pegar ahí ni de quién revisa lo que sale. El día que un cliente recibe un texto con un error evidente, el problema ya lleva tu nombre.',
        'Poner unas reglas sencillas es la parte menos llamativa de la consultoría y la que antes se agradece. Queda claro para qué se usa, con qué herramienta y en qué momento interviene una persona.',
      ],
      [
        'Probaste una herramienta y se quedó en el cajón',
        'Una demostración impecable, una suscripción anual y, a las pocas semanas, todo el mundo trabajando como antes. Pasa cuando se compra la herramienta primero y se busca el problema después.',
        'El orden que funciona es el contrario. Se repasa una semana normal de trabajo, se señala la tarea que más horas consume y que tiene reglas claras, y solo entonces se elige con qué resolverla. A veces la respuesta es un programa que ya estás pagando.',
      ],
      [
        'Temes quedarte atrás y también equivocarte delante del cliente',
        'Las dos preocupaciones son razonables. Un asistente que contesta mal en inglés o en francés daña la confianza en ese mercado, y es posible que tardes en enterarte porque nadie en la oficina lee ese idioma con soltura.',
        'Por eso el plan indica qué puede hacer la máquina sola, qué revisa una persona que lee el idioma y cómo se comprueba la precisión sobre una muestra. Puedes empezar con una sola tarea y ampliar cuando los números te convenzan. La [auditoría de IA gratuita](/presupuesto/?servicio=ia) sirve para elegirla.',
      ],
    ],
  },

  'automatizacion-de-procesos': {
    h2: 'Las horas que tu equipo pierde copiando y persiguiendo datos',
    blocks: [
      [
        'Un pedido se escribe tres veces antes de salir',
        'Llega por correo, alguien lo pasa a una hoja de cálculo, otra persona lo mete en el programa de facturación y una tercera avisa al transportista. Cada paso es corto y nadie lo cuenta como trabajo. Sumados, ocupan a una persona buena parte de la semana.',
        'Lo caro llega con el error: una cifra bailada, una dirección antigua, un cliente que recibe lo que no pidió. Entonces hay que pedir disculpas, rehacer el envío y averiguar en cuál de las tres copias empezó el fallo.',
      ],
      [
        'Todo pasa por una persona que sabe cómo se hace',
        'En casi todas las pymes hay alguien que conoce el truco de la hoja, el orden de los pasos y a quién llamar cuando algo se atasca. Si coge vacaciones o una baja, el proceso se para o se hace a medias.',
        'Convertir ese conocimiento en un flujo documentado protege a la empresa. También libera a esa persona de lo rutinario, para que se dedique a lo que de verdad domina.',
      ],
      [
        'Las aprobaciones se pierden entre correos',
        'Un presupuesto espera el visto bueno, el correo se hunde en la bandeja de entrada y el cliente firma con quien contestó antes. Nadie ha hecho nada mal; simplemente faltaba un aviso y un sitio donde ver qué está pendiente.',
      ],
      [
        'Crecer significa contratar para teclear más',
        'Cuando sube el volumen, el trabajo manual sube con él. La ventaja de automatizar un proceso con reglas claras es que el doble de pedidos deja de significar el doble de copias, y las personas revisan solo los casos raros.',
        'Lo sensato es empezar por un único proceso, con alcance, precio y fecha por escrito, y comprobar el resultado antes de seguir con el siguiente. Describe el que más te desespera y [pide una propuesta de automatización](/presupuesto/?servicio=ia).',
      ],
    ],
  },

  'desarrollo-software-a-medida-valencia': {
    h2: 'Señales de que tu empresa ha crecido más que sus herramientas',
    blocks: [
      [
        'La hoja de cálculo que sostiene el negocio',
        'Empezó como una lista y hoy tiene veinte pestañas, fórmulas que nadie quiere tocar y un nombre que termina en "definitiva_2". Se abre despacio, se bloquea cuando entran dos personas y un borrado accidental puede costar una mañana.',
        'Esa hoja contiene algo valioso: la forma en que tu empresa trabaja de verdad. Es un punto de partida excelente para una herramienta propia, porque las reglas ya están probadas y solo necesitan un sitio más seguro donde vivir.',
      ],
      [
        'El programa estándar te obliga a trabajar a su manera',
        'Pagas por usuario, utilizas una parte pequeña de lo que ofrece y lo que de verdad necesitas aparece como "próximamente". El equipo acaba haciendo apaños por fuera, y con ellos vuelven las copias, los correos y las dudas sobre qué dato es el bueno.',
        'A veces basta con conectar dos programas y conviene saberlo antes de construir nada. Cuando el estándar cubre tu caso, encargar software propio es un gasto evitable; tiene sentido para esa parte del trabajo que te diferencia y que nadie vende hecha.',
      ],
      [
        'Has oído demasiadas historias de proyectos que no acaban',
        'Presupuestos que se duplican, entregas que se retrasan y un proveedor que guarda el código. Si dudas antes de encargar un desarrollo, tienes motivos.',
        'Cada una de esas dudas tiene una respuesta por escrito en el alcance: precio cerrado, fecha de entrega, versiones que funcionan durante el proyecto y el código en tu propio repositorio. Si más adelante quieres seguir con otro equipo, puedes hacerlo. Explica qué cuello de botella quieres quitar y [pide un presupuesto cerrado](/presupuesto/?servicio=software).',
      ],
    ],
  },

  'seo-local-valencia': {
    h2: 'El cliente está a tres calles y acaba entrando en otro negocio',
    blocks: [
      [
        'Buscan cerca, con el móvil en la mano y con prisa',
        'Una persona en Ruzafa necesita un fisio esta tarde. Una familia de Paterna busca quien le arregle el aire acondicionado antes del fin de semana. Miran el mapa, comparan estrellas y fotos y llaman a uno de los primeros. La decisión dura lo que un semáforo.',
        'Quien trabaja mejor puede quedarse fuera de esa elección por detalles muy simples: una categoría mal puesta, un horario de verano que nunca se cambió, una foto de hace ocho años. Desde el mostrador nada de eso se nota. Solo entra menos gente.',
      ],
      [
        'Tus clientes contentos se callan y el enfadado escribe',
        'Es ley de vida: quien queda satisfecho sigue con su día, y quien tuvo un problema lo cuenta. Así, un negocio con cientos de clientes agradecidos puede enseñar once reseñas y que la primera sea una queja sin contestar.',
        'Pedir la reseña en el momento adecuado, de forma amable y siempre igual, corrige esa imagen con el tiempo. Responder a las críticas con calma también cuenta, porque el siguiente cliente lee tu respuesta con más atención que la queja.',
      ],
      [
        'Te has mudado o has cambiado de teléfono y la red sigue en el pasado',
        'La dirección antigua continúa en directorios que nadie recuerda haber rellenado. Alguien conduce hasta un local cerrado, o llama a un número que ya no existe, y da por hecho que has echado el cierre.',
        'Según explica [Google](https://support.google.com/business/answer/7091), los resultados locales dependen sobre todo de la relevancia, la distancia y la prominencia. La distancia viene dada. Las otras dos se trabajan con una ficha completa, datos coherentes y páginas que hablen de verdad de cada zona que atiendes.',
        'La [auditoría local gratuita](/presupuesto/?servicio=seo) compara tu posición en el mapa con la de los negocios que tienes más cerca. Sales sabiendo qué arreglar primero.',
      ],
    ],
  },

  'diseno-web-valencia': {
    h2: 'Tu web está publicada, pero hace tiempo que dejó de vender',
    blocks: [
      [
        'Das tu tarjeta y cruzas los dedos para que no miren la web',
        'Es una sensación conocida: el negocio ha mejorado, los trabajos son mejores que nunca y la web sigue anclada en el año en que se hizo. Quien te recomiendan entra a echar un vistazo, encuentra fotos viejas y servicios que ya no ofreces, y rebaja sus expectativas antes de hablar contigo.',
        'Ese cliente rara vez te lo dirá. Pedirá otro presupuesto "para comparar", y la primera impresión ya habrá hecho su trabajo.',
      ],
      [
        'En el móvil hay que ampliar la pantalla para encontrar el teléfono',
        'Una web pensada para el ordenador obliga a pellizcar, desplazarse y adivinar. El formulario pide diez datos, el botón queda escondido y la página tarda en abrirse con la cobertura del autobús. Cada obstáculo resta alguna consulta.',
        'Un buen diseño aquí se nota poco. En unos segundos se entiende qué vendes, para quién y cómo contactar, y el siguiente paso siempre queda al alcance del pulgar.',
      ],
      [
        'Para cambiar un precio tienes que pedir un favor',
        'Si actualizar un horario exige escribir a alguien y esperar, la web se queda quieta. También pasa cuando nadie sabe dónde están las claves, o el dominio aparece a nombre de quien la montó.',
        'Al terminar recibes los accesos y las instrucciones para gestionar tu web, y las direcciones antiguas quedan redirigidas para conservar lo que ya te traía visitas. Puedes orientarte con los [precios de una página web](/precios/precio-pagina-web-valencia/) y, cuando quieras una cifra para tu caso, [pedir presupuesto](/presupuesto/?servicio=web).',
      ],
    ],
  },

  'odoo-valencia': {
    h2: 'Cuando nadie sabe con seguridad qué hay en stock ni qué se debe',
    blocks: [
      [
        'La misma pregunta tiene tres respuestas',
        'Un cliente llama para saber si hay existencias. El comercial mira su hoja, el almacén tiene otra y administración una tercera. Alguien se levanta a contarlo mientras el cliente espera, y a veces se vende algo que ya no queda.',
        'Con las facturas ocurre algo parecido. Un cobro pendiente se descubre tarde porque el aviso estaba en la cabeza de una persona, y ese dinero hace falta para pagar a proveedores.',
      ],
      [
        'Tienes programas para todo y ninguno se habla',
        'Uno para facturar, otro para los clientes, otro para la tienda. Cada uno resolvió algo en su momento, pero juntos obligan a escribir los mismos datos varias veces y a cuadrarlos a final de mes.',
        'Reunirlos en Odoo tiene sentido cuando se hace por partes. Primero el proceso que más duele, con tus datos ya limpios; después el siguiente. Activar todos los módulos a la vez es la forma más rápida de que el equipo vuelva a sus hojas.',
      ],
      [
        'Ya tienes Odoo y se ha convertido en otro problema',
        'Quien lo instaló ya no está. Hay una versión antigua, personalizaciones sin documentar y pantallas que cada usuario esquiva a su manera. Actualizar asusta y quedarse quieto también, porque nadie sabe si las copias de seguridad funcionan.',
        'En ese caso el trabajo empieza por una revisión: versión, módulos, personalizaciones y copias, con un documento que indica qué corregir y en qué orden. Tanto si partes de cero como si heredas una instalación, puedes [pedir presupuesto de Odoo](/presupuesto/?servicio=odoo) contando cómo trabajas hoy.',
      ],
    ],
  },

  'consultoria-marketing-digital-valencia': {
    h2: 'Haces de todo en marketing y ninguna acción termina de cuajar',
    blocks: [
      [
        'Cada proveedor te recomienda justo lo que vende',
        'Quien hace anuncios te propone más anuncios. Quien lleva redes, más publicaciones. Quien vende webs, una web nueva. Puede que todos tengan parte de razón, pero nadie mira el conjunto y la decisión recae en ti, que ya tienes una empresa que dirigir.',
        'Un diagnóstico empieza por otro sitio: cómo te compran hoy tus clientes, cuánto vale cada uno y en qué punto se pierden los que no llegan. Con eso sobre la mesa, elegir canal resulta bastante más sencillo.',
      ],
      [
        'Empiezas con ganas y a los tres meses se apaga',
        'Un blog con cuatro artículos, una campaña que se probó en Navidad, un boletín que salió dos veces. Había intención, faltaba un orden que cupiera en la semana real de tu equipo.',
        'Por eso las prioridades se eligen según el esfuerzo además del valor. Un plan con tres acciones que se cumplen da más información, y más clientes, que uno con quince que se abandonan en primavera.',
      ],
      [
        'Las cifras que te enseñan no se parecen a tu cuenta corriente',
        'Seguidores, alcance, impresiones: todo sube y la facturación sigue plana. Cuando los indicadores no se relacionan con consultas y ventas, es imposible saber si vas bien o solo vas ocupado.',
        'Sales con un informe, un plan con prioridades y presupuesto, y unos pocos indicadores que puedes revisar sin ayuda. Lo puede ejecutar tu equipo, tu proveedor actual o quedar incluido en el alcance. El primer paso es [contar tu caso](/presupuesto/?servicio=otro).',
      ],
    ],
  },

  'consultoria-transformacion-digital': {
    h2: 'Tu empresa funciona, pero cada año cuesta más esfuerzo',
    blocks: [
      [
        'La información vive en papeles, correos y memorias',
        'El albarán está en una carpeta, el acuerdo con el cliente en un WhatsApp y el precio especial en la cabeza de quien lo negoció. Mientras sois pocos, se resuelve con una pregunta de mesa a mesa. Cuando el equipo crece o alguien se jubila, empiezan los huecos.',
        'El coste rara vez aparece en la contabilidad. Son llamadas para confirmar lo ya confirmado, trabajos que se repiten y clientes que tienen que explicar su caso dos veces.',
      ],
      [
        'Compraste un programa y ahora hay dos formas de trabajar',
        'La nueva, que usa media plantilla, y la de siempre, que nadie ha abandonado del todo. Suele ocurrir cuando la herramienta llega antes de haber hablado de cómo se trabaja, o cuando quienes la van a usar se enteran el día de la formación.',
        'Dibujar primero el recorrido de un cliente, desde que pregunta hasta que paga, enseña dónde se atasca todo. Muchas veces el arreglo pasa por conectar lo que ya tienes, y el programa que ibas a comprar puede esperar.',
      ],
      [
        'Te da vértigo parar el negocio para cambiarlo',
        'Nadie puede cerrar un mes para digitalizarse. Por eso la hoja de ruta va por fases: cada una con un objetivo, un esfuerzo estimado y una forma de comprobar si ha servido antes de pasar a la siguiente.',
        'Se empieza por la mejora que ahorra más tiempo con menos trastorno, y el equipo participa desde el primer día. Si estás pensando en financiar el cambio, consulta el estado de las [ayudas y subvenciones](/ecosistema/ayudas-subvenciones/). Para ordenar tu caso, [pide una primera revisión](/presupuesto/?servicio=ia).',
      ],
    ],
  },

  'agencia-publicidad-valencia': {
    h2: 'Anunciarse sale caro cuando nadie apunta de dónde viene el cliente',
    blocks: [
      [
        'Repites la campaña del año pasado por costumbre',
        'La cuña, el anuncio en la revista, el cartel, unos euros en internet. Se contrata porque siempre se ha hecho, o porque lo hace la competencia. Si alguien pregunta qué devolvió, la respuesta honesta es que nadie lo sabe.',
        'La publicidad online permite apuntar algo más: qué anuncio vio la persona, qué página abrió y si llamó o rellenó el formulario. Con ese registro, la próxima campaña se decide con datos propios.',
      ],
      [
        'El anuncio gusta a todos y no provoca ninguna llamada',
        'Una imagen bonita y un lema ingenioso pueden dejar sin contestar lo básico: qué ofreces, en qué zona, qué gana quien te elige y qué tiene que hacer ahora. Se comenta en la oficina, se comparte entre conocidos y el teléfono sigue callado.',
        'Un anuncio útil se dirige a alguien concreto en un momento concreto. El mensaje cambia si esa persona ya está buscando el servicio o si todavía no sabe que lo necesita, y por eso la búsqueda, el display y YouTube reciben piezas distintas.',
      ],
      [
        'La campaña acaba y te quedas sin nada',
        'Cuando la cuenta está a nombre de otro, al cambiar de proveedor se pierde el historial: qué se probó, qué funcionó y qué públicos respondieron. Toca pagar otra vez por aprender lo mismo.',
        'Aquí las campañas se configuran en tu propia cuenta y el presupuesto de anuncios lo pagas directamente a la plataforma. Antes de activar nada tienes por escrito el objetivo, el público, la zona y la inversión. Cuenta qué quieres vender y [pide una propuesta de campaña](/presupuesto/?servicio=ads).',
      ],
    ],
  },

  'tienda-online-valencia': {
    h2: 'Vendes por mensajes y cada pedido te cuesta media conversación',
    blocks: [
      [
        'Contestas "¿sigue disponible?" a las once de la noche',
        'El producto gusta y la gente pregunta por Instagram, por WhatsApp o por teléfono. Precio, talla, plazo, gastos de envío, número de cuenta. Cuando por fin contestas a todo, parte de esos compradores ya ha pagado en otra tienda.',
        'Una tienda online responde a esas preguntas por ti a cualquier hora. La ficha enseña lo que hay, el envío se calcula solo y el pago queda hecho mientras tú atiendes el mostrador o descansas.',
      ],
      [
        'Llenan el carrito y desaparecen en el último paso',
        'Si ya tienes tienda, quizá conozcas esta otra frustración. Las visitas entran, eligen y se marchan al ver un gasto de envío inesperado, un registro obligatorio o una forma de pago que no usan. Es la venta más cercana y la que más duele perder.',
        'Registrar en qué paso abandonan permite corregirlo con criterio. A menudo se avanza más arreglando ese tramo final que trayendo más visitas a una tienda que las deja escapar.',
      ],
      [
        'Cada cambio en el catálogo se convierte en una tarde perdida',
        'Subir una referencia obliga a rellenar veinte campos, el stock del local va por un lado y el de la web por otro, y termina vendiéndose algo que ya no está. Una tienda difícil de mantener se abandona pronto.',
        'Por eso la tienda se comprueba con pedidos de prueba antes de abrir y recibes una guía para gestionar productos y pedidos sin ayuda. Si trabajas con un programa de gestión, la conexión se estudia al definir el alcance. Explica qué vendes y cómo lo envías hoy, y [pide presupuesto para tu tienda](/presupuesto/?servicio=web).',
      ],
    ],
  },

  'redes-sociales-valencia': {
    h2: 'Las redes de tu negocio se quedan siempre para cuando haya tiempo',
    blocks: [
      [
        'La última publicación felicita unas Fallas de hace dos años',
        'Se abrió el perfil con ilusión, hubo semanas buenas y luego llegó el trabajo de verdad. Ahora, quien busca tu negocio encuentra una cuenta parada y duda de si sigues abierto. Un perfil abandonado transmite más de lo que parece.',
        'Mantenerlo vivo exige constancia más que inspiración. Un calendario preparado con antelación, con temas que salen de tu día a día, evita el susto de pensar qué publicar un domingo por la noche.',
      ],
      [
        'Publicas a menudo y solo reaccionan tus conocidos',
        'Fotos correctas, frases amables, días mundiales de algo. Los mismos veinte me gusta y ninguna pregunta sobre lo que vendes. Es fácil concluir que las redes no sirven para tu sector.',
        'Suele faltar una razón para cada publicación: enseñar cómo trabajas, resolver la duda que todos preguntan, mostrar un antes y un después. Cuando el contenido parte de lo que tu cliente quiere saber antes de comprar, las conversaciones cambian de tono.',
      ],
      [
        'Un mensaje sin contestar es un cliente que espera',
        'Hay quien ya no llama ni rellena formularios: escribe por privado. Si la respuesta llega tres días después, esa persona ya ha resuelto su problema con otro.',
        'Unos criterios claros de respuesta indican qué se contesta, en qué tono y qué casos pasan directamente a ti. Tú apruebas las piezas antes de que salgan y cada mes ves qué funcionó. Para saber qué redes merecen tu tiempo, [pide una propuesta](/presupuesto/?servicio=redes).',
      ],
    ],
  },

  'generacion-leads-valencia': {
    h2: 'Tu equipo comercial persigue contactos que nunca iban a comprar',
    blocks: [
      [
        'Preparas presupuestos que nadie contesta',
        'Una visita, una tarde de cálculos, un documento cuidado y después silencio. Cuando ocurre una vez, forma parte del oficio. Cuando es lo habitual, el problema viene de más atrás: ese contacto solo quería una referencia de precio, o quedaba lejos de lo que haces.',
        'Preguntar lo justo en el primer formulario ahorra buena parte de ese trabajo. Qué necesita, para cuándo, en qué zona y quién decide son datos que un interesado de verdad da sin problema.',
      ],
      [
        'Unos meses sobra trabajo y otros no entra nada',
        'Mientras hay obra o proyectos, nadie busca clientes. Cuando se terminan, toca salir deprisa, bajar precios y aceptar encargos que en otro momento habrías rechazado. Es un ciclo agotador, y muy común en empresas que viven de la recomendación.',
        'Un sistema de captación suaviza esos altibajos porque sigue trabajando cuando tú estás ocupado. Tarda en asentarse y necesita ajustes, así que el mejor momento para montarlo es justo cuando parece que no hace falta.',
      ],
      [
        'El contacto llegó, pero se quedó en una libreta',
        'Alguien llamó, se apuntó el nombre y la semana se complicó. En ventas entre empresas la decisión puede tardar meses, y quien se acuerda de volver a llamar parte con ventaja.',
        'Registrar cada contacto, su origen y en qué quedó sirve para dos cosas: evitar que se enfríe y saber qué canal trae a quienes acaban firmando. Con esa información el plan se corrige cada mes. Cuenta a qué tipo de empresa quieres llegar y [pide un plan de captación](/presupuesto/?servicio=otro).',
      ],
    ],
  },

  'branding-valencia': {
    h2: 'Tu empresa ha cambiado y tu marca sigue contando la de antes',
    blocks: [
      [
        'Te comparan por precio porque pareces igual que el resto',
        'Mismos adjetivos, mismas fotos de archivo, la misma promesa de calidad y confianza. Si un cliente pone tu propuesta junto a otras dos y las tres suenan igual, lo único que le queda por mirar es la cifra de abajo.',
        'Lo que te distingue existe, y tus clientes habituales suelen explicarlo mejor que tu web. El trabajo consiste en encontrarlo, decirlo en una frase que cualquiera entienda y sostenerlo en todas partes.',
      ],
      [
        'Cada persona de tu equipo describe la empresa a su manera',
        'El comercial cuenta una cosa, la web dice otra y el presupuesto lleva un logotipo estirado que alguien rescató de un correo antiguo. Por separado son descuidos; juntos hacen dudar a quien está a punto de confiarte dinero.',
        'Una guía corta, que quepa en una lectura y que la gente use de verdad, resuelve más que un manual de cien páginas. Colores, tipografías, tono y frases base, con ejemplos de tus propios documentos.',
      ],
      [
        'Te preocupa perder lo que tus clientes ya reconocen',
        'Llevas años con ese nombre en la fachada y es lógico que un cambio de imagen dé respeto. En muchos casos conviene conservar el logotipo y ordenar lo que lo rodea, para que el cliente de siempre te reconozca y el nuevo te entienda.',
        'Se parte de lo que usas hoy y de lo que quieres que recuerden de ti. Reúne tu tarjeta, un presupuesto y una captura de tus redes, míralos juntos un momento y, si parecen de tres empresas distintas, [pide presupuesto de marca](/presupuesto/?servicio=otro).',
      ],
    ],
  },

  'marketing-contenidos-valencia': {
    h2: 'Explicas lo mismo a cada cliente y tu web se lo sigue callando',
    blocks: [
      [
        'Media reunión se va en resolver dudas básicas',
        'Qué incluye, cuánto tarda, qué diferencia hay entre una opción y otra, qué pasa si algo sale mal. Lo has contado cientos de veces y te sale de memoria. Mientras tanto, quien todavía no te conoce busca esas mismas respuestas y las encuentra firmadas por otra empresa.',
        'Cada una de esas preguntas puede ser una página. Trabaja a tu favor antes de la primera llamada, y quien llega a hablar contigo viene con las ideas más claras.',
      ],
      [
        'El blog se abrió, se llenó de noticias y se paró',
        'La inauguración, la feria, una felicitación navideña. Son textos que interesan a quien los escribe y que nadie teclea en un buscador. Como no traían visitas, dejaron de publicarse, y la conclusión fue que el blog no servía.',
        'Elegir los temas por lo que busca tu cliente cambia el punto de partida. Cada pieza tiene una pregunta detrás, un lugar en la web y un enlace hacia el servicio que la resuelve, de modo que la lectura lleva a alguna parte.',
      ],
      [
        'Encargaste textos y podrían ser de cualquiera',
        'Párrafos correctos que valdrían igual para una clínica de Valencia o una ferretería de Burgos. Un comprador lo nota enseguida, y quien conoce el oficio lo nota todavía antes.',
        'Lo que hace útil un texto es lo que solo sabes tú: el error que ves cada semana, el caso en el que aconsejas esperar, el detalle que encarece un trabajo. Con conversaciones cortas se recoge ese conocimiento, y tú apruebas cada texto antes de publicarlo. Si quieres saber por qué preguntas empezar, [pide un plan de contenidos](/presupuesto/?servicio=otro).',
      ],
    ],
  },

  'email-marketing-valencia': {
    h2: 'Tienes cientos de clientes guardados y casi nunca les escribes',
    blocks: [
      [
        'Buscas clientes nuevos mientras los antiguos te olvidan',
        'Compraron, quedaron contentos y desde entonces no han vuelto a saber de ti. Cuando necesiten lo mismo buscarán en Google, y puede que elijan a otra empresa sin ninguna mala intención: sencillamente no se acordaron de tu nombre.',
        'Esos contactos ya confiaron en ti una vez. Un correo oportuno, con un motivo real para escribir, recupera esa relación sin tener que pagar de nuevo por darte a conocer.',
      ],
      [
        'Te frena la idea de molestar',
        'Todos borramos cada mañana correos que nadie pidió, y es lógico que no quieras ser uno de ellos. La molestia aparece cuando se escribe a todo el mundo lo mismo y sin nada que contar.',
        'Un recordatorio de revisión, el aviso de que ha llegado lo que alguien esperaba o una guía para aprovechar mejor lo comprado se leen de otra manera. Separar la lista por intereses permite escribir menos y acertar más.',
      ],
      [
        'Dudas de si puedes usar esa lista',
        'Tarjetas de una feria, direcciones de facturas antiguas, un archivo que alguien exportó hace años. Antes de enviar nada conviene saber de dónde salió cada contacto y qué aceptó, porque el correo comercial exige consentimiento previo, salvo para ofrecer a tus clientes productos o servicios similares a los que ya contrataron, y una baja sencilla y gratuita en cada envío.',
        'La revisión de la lista es el primer trabajo, y a veces la deja más corta y bastante más útil. Después se preparan los correos automáticos que hoy se te olvidan: la bienvenida, el seguimiento, el recordatorio. Cuenta qué contactos tienes y [pide una propuesta de email](/presupuesto/?servicio=otro).',
      ],
    ],
  },
}
