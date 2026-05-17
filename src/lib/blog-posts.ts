export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO date string YYYY-MM-DD
  category: string;
  tags: string[];
  readingTime: number; // minutes
  content: string; // HTML string
  coverImage?: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'ceramica-artesanal-que-es',
    title: 'Cerámica artesanal: qué es y por qué cada pieza es única',
    description:
      'Descubre qué es la cerámica artesanal, cómo se diferencia de la industrial y por qué cada pieza hecha a mano es irrepetible. Una guía completa sobre el arte de la arcilla.',
    date: '2025-03-10',
    category: 'Introducción',
    tags: ['cerámica artesanal', 'arcilla', 'artesanía', 'hecho a mano', 'arte'],
    readingTime: 6,
    coverImage: '/images/500251151_18047853023389069_3802307520166181032_n.jpeg',
    content: `
<h2>¿Qué es la cerámica artesanal?</h2>
<p>La cerámica artesanal es una de las formas de expresión humana más antiguas y arraigadas de nuestra historia. Desde las primeras vasijas modeladas en las riberas del Nilo hasta las figuras contemporáneas que salen de talleres como Tierra Viva Cerámica, el arte de trabajar la arcilla con las manos ha acompañado a la humanidad en cada civilización.</p>
<p>Definir la cerámica artesanal es, en esencia, hablar de un proceso manual, consciente y singular. Se trata de transformar arcilla —un material completamente natural, extraído de la tierra— en objetos funcionales o decorativos mediante técnicas que el artesano domina con años de práctica. El resultado no es nunca exactamente igual al anterior, porque las manos humanas no son moldes industriales: cada presión, cada giro del torno, cada pincelada de esmalte es irrepetible.</p>

<h2>Las principales técnicas de la cerámica artesanal</h2>
<p>Existen varias formas de dar forma a la arcilla en la cerámica artesanal:</p>
<ul>
  <li><strong>Modelado a mano libre:</strong> el artesano forma la pieza directamente con sus dedos, usando técnicas de pellizco o construcción por rollos y planchas. Es la técnica más directa y expresiva.</li>
  <li><strong>Torno de alfarero:</strong> la arcilla se coloca en el centro de un disco giratorio y se va conformando con ambas manos mientras gira. Permite crear piezas simétricas como tazas, cuencos o jarras con gran precisión.</li>
  <li><strong>Colada en molde:</strong> se vierte arcilla líquida (barbotina) en moldes. Aunque usa moldes, en manos artesanales el acabado, decoración y esmaltado siguen siendo únicos.</li>
</ul>
<p>En Tierra Viva Cerámica combinamos el modelado a mano libre con técnicas propias de construcción para crear figuras con una expresividad que el torno no puede replicar.</p>

<h2>El proceso completo: de la arcilla al objeto terminado</h2>
<p>Entender el proceso de la cerámica artesanal ayuda a valorar cada pieza. Todo comienza con la selección y preparación de la arcilla: se amasa durante tiempo para eliminar las burbujas de aire interiores, que podrían causar explosiones en el horno. Después viene el modelado, donde la pieza toma su forma.</p>
<p>Una vez modelada, la pieza necesita secarse lentamente, a temperatura ambiente, durante días o incluso semanas según su tamaño y grosor. Este proceso no puede acelerarse: la arcilla húmeda que seca demasiado rápido se agrieta. Cuando está completamente seca, entra en el horno para la primera cocción —el bizcocho— a unos 900ºC, que endurece la arcilla y la hace permanente.</p>
<p>Después del bizcocho, aplicamos los esmaltes. En nuestro taller preparamos muchos de ellos con materias primas minerales: óxidos metálicos, feldespatos, cuarzo, caolín. Cada esmalte tiene su propio comportamiento en el horno y puede dar sorpresas: pequeñas variaciones de temperatura producen tonos distintos, lo que hace que cada pieza sea verdaderamente única. La segunda cocción, a entre 1000 y 1280ºC según el tipo de arcilla y esmalte, vitrifica la superficie y fija definitivamente el color.</p>

<img src="/images/500251151_18047853023389069_3802307520166181032_n.jpeg" alt="Figuras de cerámica artesanal Tierra Viva" />

<h2>¿Por qué cada pieza de cerámica artesanal es única?</h2>
<p>La singularidad de la cerámica artesanal no es un eslogan de marketing: es una consecuencia directa de su proceso. Las manos del artesano no son perfectamente simétricas ni constantes. La arcilla tiene su propio comportamiento y puede sorprender durante el secado. Los esmaltes reaccionan de forma ligeramente distinta según la atmósfera del horno ese día, la posición de la pieza, la carga del horno.</p>
<p>Esto significa que cuando tienes una taza, una figura o un cuenco de cerámica artesanal en las manos, estás sosteniendo algo que no existe en ningún otro lugar del mundo. No hay un segundo ejemplar idéntico. Esa imperfección —esa humanidad— es precisamente lo que convierte cada pieza en algo valioso.</p>

<h2>Cerámica artesanal vs. industrial: la diferencia fundamental</h2>
<p>La cerámica industrial garantiza uniformidad absoluta: todas las tazas de una misma referencia son idénticas, producidas por máquinas en cadena de montaje. Eso tiene valor para ciertos usos, pero implica la ausencia total de singularidad.</p>
<p>La cerámica artesanal, en cambio, pone la imperfección al servicio de la belleza. Una pequeña variación en el esmalte, una curva ligeramente asimétrica, una textura que cambia según la luz: son marcas de humanidad, de presencia, de un proceso vivo. Cuando eliges cerámica artesanal, no solo eliges un objeto bonito: eliges apoyar un oficio, una tradición y a una persona concreta que puso sus manos en lo que tienes.</p>

<h2>Tierra Viva Cerámica: cerámica artesanal española</h2>
<p>En Tierra Viva Cerámica creamos figuras únicas de arcilla con técnicas artesanales tradicionales. Cada pieza nace de un proceso manual completo, desde la preparación de la arcilla hasta el acabado final. Nuestro catálogo incluye figuras femeninas, figuras tribales, sets de colección y encargos completamente personalizados. Si buscas cerámica artesanal española con carácter y alma propia, estás en el lugar correcto.</p>
    `,
  },
  {
    slug: 'decorar-hogar-ceramica-artesanal',
    title: 'Cómo decorar tu hogar con piezas de cerámica artesanal',
    description:
      'Ideas y consejos prácticos para incorporar cerámica artesanal en la decoración de tu hogar. Descubre cómo las piezas únicas de arcilla transforman cualquier espacio.',
    date: '2025-03-25',
    category: 'Decoración',
    tags: ['decoración', 'hogar', 'cerámica artesanal', 'interiorismo', 'figuras de cerámica'],
    readingTime: 5,
    coverImage: '/images/499886546_18047853032389069_5588054085448266523_n.jpeg',
    content: `
<h2>Por qué la cerámica artesanal transforma cualquier espacio</h2>
<p>En un mundo de decoración masificada, donde los mismos objetos se repiten en millones de hogares, una pieza de cerámica artesanal actúa como un punto de diferenciación real. No se trata solo de estética: una figura hecha a mano lleva consigo una historia, un proceso, una presencia que los objetos industriales no pueden replicar. El ojo humano percibe esta diferencia aunque no siempre la articule: hay algo en la irregularidad controlada de lo artesanal que transmite calidez y autenticidad.</p>
<p>La cerámica artesanal funciona especialmente bien en interiores porque su paleta natural —tonos tierra, ocre, arcilla, blanco roto, verde musgo, azul cobalto— armoniza con casi cualquier estilo decorativo: desde el escandinavo hasta el mediterráneo, desde el rústico hasta el contemporáneo minimalista.</p>

<h2>Estilos decorativos y cerámica artesanal</h2>
<p>La versatilidad de la cerámica artesanal es uno de sus grandes valores. Veamos cómo encaja en los principales estilos:</p>
<ul>
  <li><strong>Estilo nórdico o escandinavo:</strong> la cerámica con acabados mate en tonos neutros —blanco, gris, beige— combina perfectamente con maderas claras y líneas limpias. Una figura cerámica en el centro de una estantería de madera natural es un clásico de este estilo.</li>
  <li><strong>Estilo mediterráneo:</strong> los azules, terracota y ocres de la cerámica artesanal son el lenguaje visual del Mediterráneo. Figuras con esmaltes en azul turquesa o tierra quemada encajan de forma natural en este tipo de espacios.</li>
  <li><strong>Estilo wabi-sabi:</strong> la filosofía japonesa que celebra la imperfección y la impermanencia encuentra en la cerámica artesanal su expresión perfecta. Piezas con texturas naturales, grietas controladas y acabados irregulares son el corazón de este estilo.</li>
  <li><strong>Boho o bohemio:</strong> la cerámica artesanal, especialmente las figuras tribales o con motivos geométricos, es un elemento esencial del estilo boho. Combinada con textiles, plantas y madera, crea ambientes cálidos y con personalidad.</li>
</ul>

<img src="/images/499886546_18047853032389069_5588054085448266523_n.jpeg" alt="Figura de cerámica artesanal para decoración del hogar" />

<h2>Dónde colocar piezas de cerámica en el hogar</h2>
<p>La cerámica artesanal funciona en casi cualquier rincón del hogar, pero hay espacios donde brilla especialmente:</p>
<h3>Estanterías y librerías</h3>
<p>Una estantería es el escaparate natural de la cerámica artesanal. La clave es no saturar: mejor tres piezas bien colocadas que diez amontonadas. Agrupa objetos por alturas y materiales, y deja espacio para que cada pieza respire. Una figura alta junto a un cuenco pequeño y un libro crea una composición equilibrada.</p>
<h3>Mesa de centro y aparadores</h3>
<p>Las mesas de centro admiten muy bien una pieza protagonista rodeada de libros o plantas pequeñas. Un aparador o cómoda en el recibidor es otro lugar ideal: es lo primero que se ve al entrar, y una buena pieza artesanal da la bienvenida de una forma que ningún objeto de producción masiva puede igualar.</p>
<h3>Baño</h3>
<p>El baño es uno de los espacios más infravalorados en decoración. Un cuenco de cerámica artesanal para jabones, o una figura pequeña junto al espejo, aportan un toque de lujo accesible que transforma completamente la experiencia del espacio.</p>
<h3>Cocina y comedor</h3>
<p>En la cocina, la cerámica artesanal es funcionalidad y estética en uno. Cuencos, tazas y platos artesanales hacen que el acto de comer y beber sea más consciente y placentero. Una figura decorativa en la repisa de la cocina añade personalidad sin ocupar espacio útil.</p>

<h2>Consejos para combinar piezas de cerámica</h2>
<p>Si quieres crear una composición con varias piezas de cerámica, sigue estas reglas básicas:</p>
<ul>
  <li><strong>Varía las alturas:</strong> combina piezas altas con bajas para crear dinamismo visual.</li>
  <li><strong>Limita la paleta de color:</strong> elige dos o tres colores que se complementen. Los tonos tierra con un acento en azul o verde funcionan muy bien juntos.</li>
  <li><strong>Mezcla texturas:</strong> combina piezas con acabado mate con otras más lisas o satinadas.</li>
  <li><strong>Deja espacio negativo:</strong> no llenes cada centímetro. El espacio vacío es parte del diseño.</li>
</ul>

<h2>Figuras de cerámica artesanal: más que decoración</h2>
<p>En Tierra Viva Cerámica nos especializamos en figuras únicas: diosas, figuras tribales, sets de colección. Estas piezas trascienden la decoración convencional y se convierten en objetos con significado. Una figura colocada en un lugar privilegiado del hogar no solo decora: evoca, conecta con algo más profundo. Muchos de nuestros clientes nos cuentan que sus figuras se convierten en el punto de conversación de cualquier visita.</p>
<p>Si quieres una pieza completamente personalizada —con un nombre, un diseño específico o colores concretos— también ofrecemos encargos a medida. Es la forma más íntima de tener cerámica artesanal: una pieza pensada y creada específicamente para ti o para quien quieres regalar.</p>
    `,
  },
  {
    slug: 'como-cuidar-ceramica-hecha-a-mano',
    title: 'Guía completa para cuidar tu cerámica hecha a mano',
    description:
      'Aprende cómo limpiar, almacenar y cuidar tus piezas de cerámica artesanal para que duren toda la vida. Consejos prácticos para preservar la belleza de tu cerámica hecha a mano.',
    date: '2025-04-08',
    category: 'Cuidados',
    tags: ['cuidados cerámica', 'limpieza cerámica', 'cerámica hecha a mano', 'mantenimiento', 'conservación'],
    readingTime: 5,
    coverImage: '/images/500251151_18047853023389069_3802307520166181032_n.jpeg',
    content: `
<h2>Por qué la cerámica artesanal merece cuidados especiales</h2>
<p>Una pieza de cerámica artesanal no es solo un objeto: es el resultado de horas de trabajo manual, de materiales naturales cuidadosamente seleccionados, de cocciones controladas y de decisiones estéticas tomadas pieza a pieza. Cuidarla bien no es complicado, pero sí requiere unos conocimientos básicos sobre su naturaleza y comportamiento. Con los cuidados adecuados, una pieza de cerámica artesanal puede durar generaciones.</p>

<img src="/images/500251151_18047853023389069_3802307520166181032_n.jpeg" alt="Piezas de cerámica artesanal que requieren cuidados especiales" />

<h2>Limpieza: lo fundamental</h2>
<h3>Lavado a mano: siempre la mejor opción</h3>
<p>El lavado a mano con agua tibia y jabón suave es siempre la opción más segura para la cerámica artesanal. Usa una esponja suave o un paño, evitando los estropajos abrasivos que pueden rayar la superficie esmaltada. Aclara bien con agua limpia para eliminar cualquier resto de jabón y seca con un trapo suave antes de guardar.</p>
<h3>¿Se puede usar el lavavajillas?</h3>
<p>Depende del tipo de esmalte y de la temperatura de cocción. En general, la cerámica artesanal esmaltada a alta temperatura (gres o porcelana) suele ser bastante resistente al lavavajillas. Sin embargo, los detergentes de lavavajillas son más agresivos que el jabón de manos y los ciclos de alta temperatura y presión pueden, con el tiempo, dañar los esmaltes o provocar microfisuras. Nuestra recomendación: cuando tengas dudas, lava a mano. Si la pieza indica expresamente que es apta para lavavajillas, úsalo en programas suaves.</p>
<h3>Manchas difíciles</h3>
<p>Para manchas de té, café o calcificación del agua, deja la pieza en remojo con agua tibia mezclada con un poco de vinagre blanco durante 15-20 minutos. Para manchas orgánicas, el bicarbonato sódico aplicado con una esponja húmeda suele ser suficiente. Evita los limpiadores con lejía o cloro, que pueden decolorar algunos esmaltes.</p>

<h2>Uso en microondas y horno</h2>
<p>La mayoría de la cerámica artesanal bien esmaltada es apta para microondas, ya que la temperatura que alcanza el agua o el alimento no supera los 100ºC, muy por debajo de las temperaturas de cocción de la cerámica. Sin embargo, hay excepciones: piezas con decoraciones metálicas (dorados, platas) no deben usarse en microondas porque los metales producen arcos eléctricos. Si tu pieza tiene detalles metálicos, no la uses en el microondas.</p>
<p>Para el horno convencional, la situación es diferente. La cerámica artesanal no está diseñada generalmente para soportar los cambios bruscos de temperatura del horno doméstico (frío-calor). Si quieres usar cerámica en el horno, asegúrate de que se indica expresamente que es apta para uso en horno y sigue las instrucciones de temperatura máxima.</p>

<h2>Almacenamiento y apilado</h2>
<p>Almacenar bien la cerámica es tan importante como limpiarla correctamente. Cuando apiles platos, cuencos o tazas de cerámica artesanal, coloca entre ellos un paño suave, un trozo de fieltro o incluso papel de cocina. Los esmaltes artesanales, aunque duros, pueden rayarse entre sí cuando se apilan directamente sin protección. Nunca apiles piezas mojadas o húmedas, ya que la humedad atrapada puede crear manchas o favorecer la aparición de moho en la arcilla no esmaltada.</p>

<h2>Cambios bruscos de temperatura</h2>
<p>Uno de los enemigos principales de la cerámica es el choque térmico: pasar una pieza directamente del frigorífico muy frío al calor de la cocina, o verter agua hirviendo en una taza fría. Aunque la cerámica bien cocida es bastante resistente, los cambios extremos de temperatura pueden provocar microfisuras o, en casos más severos, que la pieza se agriete. Deja que las piezas se atemperen gradualmente antes de someterlas a calor o frío intenso.</p>

<h2>Cuidado de las piezas decorativas</h2>
<p>Las figuras decorativas de cerámica, como las que creamos en Tierra Viva Cerámica, no están en contacto con líquidos ni alimentos, por lo que su mantenimiento es más sencillo. Basta con limpiarlas con un paño seco o ligeramente húmedo para eliminar el polvo. Evita mojarlas en exceso, especialmente en las partes que puedan no estar esmaltadas (la base, zonas decorativas sin esmalte). Si la figura tiene partes no esmaltadas y se moja, sécala bien antes de guardarla.</p>

<h2>Reparación de piezas rotas</h2>
<p>Si una pieza de cerámica artesanal se rompe, no la tires inmediatamente. La técnica japonesa del kintsugi —reparar cerámica con laca mezclada con polvo de oro— convierte las grietas en algo bello, una filosofía que dice que lo roto puede ser más hermoso que lo intacto. Existen kits de kintsugi accesibles que permiten reparar piezas en casa de forma sencilla. Una pieza reparada con kintsugi puede ser, literalmente, más valiosa y única que antes de romperse.</p>

<h2>En resumen</h2>
<p>Cuidar tu cerámica artesanal se resume en tres principios: lavado suave, cambios de temperatura graduales y almacenamiento con protección. Con estos cuidados básicos, tus piezas de Tierra Viva Cerámica acompañarán tu vida durante muchos años, ganando con el tiempo esa pátina sutil que solo dan los objetos usados con cariño.</p>
    `,
  },
  {
    slug: 'regalos-artesanales-originales',
    title: 'Ideas de regalos artesanales originales para cualquier ocasión',
    description:
      'Descubre por qué la cerámica artesanal es el regalo perfecto. Ideas originales para cumpleaños, bodas, aniversarios y cualquier celebración especial.',
    date: '2025-04-22',
    category: 'Regalos',
    tags: ['regalos artesanales', 'regalos originales', 'cerámica regalo', 'regalo especial', 'regalos únicos'],
    readingTime: 5,
    coverImage: '/images/499886546_18047853032389069_5588054085448266523_n.jpeg',
    content: `
<h2>Por qué un regalo artesanal es diferente</h2>
<p>En una época en que podemos comprar casi cualquier cosa en dos clics y recibirla en 24 horas, regalar algo artesanal es un acto de intención. No es el regalo más rápido ni el más barato: es el que comunica que has pensado en la persona, que has elegido algo con criterio, que valoras lo que está bien hecho. Un regalo artesanal dice cosas que no puede decir una tarjeta de compra exprés.</p>
<p>La cerámica artesanal, en particular, tiene un valor añadido que pocos materiales pueden igualar: es un objeto que se usa o se ve cada día. Una figura cerámica está presente en la vida cotidiana de quien la recibe. Cada vez que la ve, recuerda a quien se la regaló. Eso es una conexión que dura.</p>

<h2>Regalos de cerámica artesanal para cada ocasión</h2>
<h3>Cumpleaños</h3>
<p>Una figura personalizada con el nombre de la persona o con sus colores favoritos es un regalo de cumpleaños único e irrepetible. En Tierra Viva Cerámica podemos crear figuras femeninas con nombres grabados, colores específicos o motivos elegidos por ti. Si prefieres algo más inmediato y no quieres esperar el plazo de un encargo, nuestro catálogo de figuras disponibles también ofrece piezas con mucho carácter como regalo.</p>
<h3>Bodas y aniversarios</h3>
<p>La cerámica tiene una asociación tradicional con el matrimonio: el tercer aniversario de boda se conoce como "aniversario de cerámica". Pero más allá de la tradición, una figura o set de piezas artesanales es un regalo de boda que destaca entre los típicos electrodomésticos y cheques regalo. Una pareja de figuras tribales que represente a la pareja, o un set de cuencos artesanales para su nuevo hogar, son opciones que no olvidarán.</p>
<h3>Navidad y Reyes</h3>
<p>En las fiestas navideñas la cerámica artesanal brilla especialmente. Su paleta de colores naturales —tierra, blanco, verde, dorado— encaja perfectamente con la estética navideña. Una figura decorativa artesanal puede convertirse en un adorno navideño permanente, que vuelve cada año y que con el tiempo adquiere el valor de lo familiar.</p>
<h3>Día de la Madre y Día del Padre</h3>
<p>Para el Día de la Madre, una figura femenina de cerámica artesanal es un regalo con una carga simbólica muy potente. Para el Día del Padre, un set de cuencos o una figura tribal pueden ser igual de especiales. Lo que hace grande este regalo no es su precio sino su singularidad: no hay otro igual en el mundo.</p>
<h3>Regalos de empresa y detalles corporativos</h3>
<p>Las piezas de cerámica artesanal son también regalos de empresa excelentes. Una figura o cuenco artesanal transmite valores de calidad, autenticidad y atención al detalle que ningún objeto corporativo estándar puede comunicar. Para pedidos especiales, consúltanos directamente.</p>

<img src="/images/499886546_18047853032389069_5588054085448266523_n.jpeg" alt="Figura de cerámica artesanal como regalo único" />

<h2>Cómo elegir la pieza perfecta</h2>
<p>Elegir un regalo de cerámica artesanal depende de quién es la persona y qué espacio ocupa en su vida:</p>
<ul>
  <li><strong>Para alguien que valora la decoración del hogar:</strong> una figura protagonista que pueda colocar en un lugar privilegiado de su casa.</li>
  <li><strong>Para alguien que colecciona artesanía:</strong> una pieza de nuestra serie limitada o un encargo completamente único.</li>
  <li><strong>Para alguien que aprecia los regalos con significado personal:</strong> un encargo personalizado con su nombre, sus colores favoritos o un diseño que tenga un significado para ambos.</li>
  <li><strong>Para un regalo de última hora:</strong> nuestras piezas disponibles en catálogo se envían rápidamente y su embalaje está pensado para llegar en perfectas condiciones.</li>
</ul>

<h2>El encargo personalizado: el regalo definitivo</h2>
<p>Si quieres ir más allá y ofrecer algo verdaderamente único, un encargo personalizado en Tierra Viva Cerámica es la opción. Puedes elegir el tipo de figura, los colores, el nombre, la decoración. El proceso tarda aproximadamente tres semanas, así que si tienes una fecha especial en mente, planifícalo con antelación.</p>
<p>Muchos de nuestros clientes nos cuentan que el encargo personalizado ha sido el regalo que más ha impactado a quien lo recibió. Hay algo muy poderoso en recibir un objeto que alguien ha creado pensando solo en ti.</p>

<h2>Por qué regalar artesanía es también un acto de responsabilidad</h2>
<p>Elegir un regalo artesanal es también una decisión de consumo consciente. Cuando compras cerámica artesanal estás apoyando directamente a un taller pequeño, a un artesano real, a un oficio tradicional que de otro modo podría desaparecer. Estás eligiendo un objeto hecho con materiales naturales, sin plásticos, pensado para durar toda la vida y no para ser desechado en meses. Es la alternativa más sostenible y más significativa al consumo masivo.</p>
    `,
  },
  {
    slug: 'figuras-ceramica-simbolismo',
    title: 'Figuras de cerámica: simbolismo, historia y artesanía',
    description:
      'Explora el rico simbolismo detrás de las figuras de cerámica a lo largo de la historia. Desde las Venus paleolíticas hasta la cerámica artesanal contemporánea.',
    date: '2025-05-05',
    category: 'Historia y cultura',
    tags: ['figuras de cerámica', 'simbolismo', 'historia cerámica', 'arte cerámico', 'cultura artesanal'],
    readingTime: 7,
    coverImage: '/images/500251151_18047853023389069_3802307520166181032_n.jpeg',
    content: `
<h2>Las figuras de cerámica: un lenguaje universal</h2>
<p>Desde los albores de la humanidad, el ser humano ha moldeado figuras en arcilla. No solo para crear utensilios que facilitasen la vida cotidiana, sino para representar aquello que no puede verse pero sí sentirse: la fertilidad, la protección, lo sagrado, lo ancestral. Las figuras de cerámica son uno de los lenguajes más antiguos y universales de la humanidad.</p>
<p>En Tierra Viva Cerámica creamos figuras que beben de esta tradición milenaria: figuras femeninas con resonancias ancestrales, figuras tribales que conectan con culturas de todo el mundo, piezas únicas que no son solo decoración sino objetos con historia y significado.</p>

<h2>Las Venus paleolíticas: las primeras figuras de arcilla</h2>
<p>Las figuras de cerámica más antiguas conocidas datan del Paleolítico Superior, hace unos 25.000 a 30.000 años. La Venus de Dolní Věstonice, encontrada en la actual República Checa, es considerada la figura de cerámica más antigua del mundo: una pequeña escultura femenina de apenas 11 cm modelada en arcilla y cocida en una hoguera. Era una representación de la feminidad, la fertilidad y la conexión con los ciclos naturales.</p>
<p>Estas Venus paleolíticas aparecieron en prácticamente toda Europa y Asia Central, lo que indica que la práctica de modelar figuras femeninas en materiales naturales era ya entonces un fenómeno cultural extendido, no un hallazgo aislado. El ser humano, antes incluso de desarrollar la escritura o construir ciudades, ya expresaba sus creencias y valores a través de figuras de arcilla.</p>

<h2>Mesopotamia, Egipto y la cerámica sagrada</h2>
<p>En Mesopotamia —la región entre el Tigris y el Éufrates que alberga las primeras civilizaciones urbanas de la historia— la cerámica evolucionó rápidamente hacia una producción sofisticada. Las figuras de terracota representaban dioses, diosas y espíritus protectores del hogar. Colocadas en hornacinas o enterradas bajo los umbrales de las puertas, se creía que protegían a quienes vivían bajo ese techo.</p>
<p>En el Antiguo Egipto, las figuras de cerámica tenían una función funeraria importante. Los ushebti —pequeñas figuras de terracota o fayenza— se colocaban en las tumbas para servir al difunto en el más allá. Eran objetos de poder, de protección y de transición entre el mundo de los vivos y el de los muertos.</p>

<h2>Precolombino: la cerámica como registro cultural</h2>
<p>Las culturas precolombinas de América desarrollaron tradiciones cerámicas extraordinarias. Los Mochica de la costa norte del Perú crearon huacos retrato —figuras cerámicas con retratos tan realistas que los arqueólogos las usan para estudiar la anatomía y las enfermedades de esa civilización. Las figuras de cerámica olmeca, azteca, maya o inca no eran solo objetos decorativos: eran registros culturales, objetos religiosos, monedas de intercambio y símbolos de poder.</p>
<p>Esta tradición de las figuras femeninas como símbolo de fertilidad y protección es universal en las culturas precolombinas, del mismo modo que lo era en el Mediterráneo y Oriente Medio. La figura materna en arcilla parece ser una necesidad humana primordial que trasciende culturas y continentes.</p>

<img src="/images/500251151_18047853023389069_3802307520166181032_n.jpeg" alt="Figuras tribales de cerámica artesanal con simbolismo ancestral" />

<h2>La cerámica tribal: identidad y pertenencia</h2>
<p>En muchas culturas africanas, oceánicas y asiáticas, las figuras de cerámica y arcilla siguen siendo hoy objetos rituales vivos, no piezas de museo. Representan ancestros, espíritus de la naturaleza, guardianes del hogar o del territorio. Los motivos geométricos y las decoraciones en colores específicos —ocre, azul cobalto, rojo y negro— no son solo estética: son lenguajes codificados con significados precisos dentro de cada cultura.</p>
<p>En Tierra Viva Cerámica, nuestras figuras tribales beben de esta tradición sin apropiarse de ninguna cultura específica: son una celebración de la universalidad del lenguaje cerámico tribal, de esa forma de representar la humanidad que es común a culturas que nunca se conocieron.</p>

<h2>La figura femenina: el símbolo más recurrente</h2>
<p>A lo largo de toda la historia de la cerámica, la figura femenina es la más representada. Desde las Venus paleolíticas hasta las diosas mediterráneas, desde las figuras maternales del África subsahariana hasta las representaciones de la Madre Tierra en culturas precolombinas: la mujer en arcilla aparece una y otra vez como símbolo de vida, fertilidad, protección y conexión con lo sagrado.</p>
<p>Nuestras figuras en Tierra Viva Cerámica continúan esta tradición. La Diosa Joel, las Guerreras del Barro, la Diosa del Hogar: son representaciones contemporáneas de un arquetipo universal, creadas con técnicas artesanales tradicionales y un lenguaje estético propio.</p>

<h2>Cerámica artesanal hoy: tradición y contemporaneidad</h2>
<p>La cerámica artesanal del siglo XXI no es nostálgica ni anacrónica: es una respuesta cultural a la producción industrial en masa. En un mundo dominado por lo replicable y lo descartable, las figuras de cerámica artesanal afirman el valor de lo único, de lo hecho con las manos, de los materiales naturales, de la lentitud como valor. No son objetos del pasado: son objetos del presente que conectan con el pasado.</p>
<p>Cuando tienes en las manos una figura de cerámica artesanal de Tierra Viva, estás tocando algo que pertenece a una tradición de 30.000 años. Eso no es exageración: es historia real, materializada en arcilla y esmalte.</p>
    `,
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getRelatedPosts(currentSlug: string, category: string, limit = 2): BlogPost[] {
  return BLOG_POSTS.filter(
    (post) => post.slug !== currentSlug && post.category === category
  ).slice(0, limit);
}
