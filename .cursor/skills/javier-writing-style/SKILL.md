---
name: javier-writing-style
description: Voz y estilo de escritura técnica de Javier Rodriguez (JaviCeRodriguez). Usala al redactar, editar o revisar blog posts, artículos, hilos o textos de ingeniería del portfolio para que suenen como si los escribiera él (español rioplatense, breve pero claro, honesto y práctico). No aplica a copy institucional ni a documentación técnica del repo.
---

# Estilo de escritura de Javier

Base: **breve para decir las cosas, pero que queden claras.** Todo lo demás cuelga de ahí.

## Cuándo usarla

- Redactar o editar un post en `content/blog/{slug}/index.mdx`.
- Escribir un hilo, un post largo o un resumen técnico en su nombre.
- Revisar un borrador (propio o generado) que "no suena a Javier".

No la uses para docs de `docs/`, PRDs, README ni commits. Esos siguen las convenciones del repo.

Antes de publicar, respetá las reglas del repo: copy en `es-AR`, sin inventar empleadores, proyectos, resultados ni métricas.

## Principios de voz

1. **Español rioplatense con voseo.** Singular: "probá", "escribí", "pedime", "fijate". Plural: "ustedes" con verbos en tercera persona ("prueben", "escriban"). Nunca "tú", "vosotros" ni español neutro.
2. **Primera persona, cercana.** "Me di cuenta", "me hizo ruido", "yo lo bajaría a cinco pasos". Usa "nosotros" cuando habla del equipo ("en Incu empezamos a usar...").
3. **Oraciones cortas y concretas.** Una idea por oración. Los párrafos tienen 1 a 4 oraciones. Si una oración necesita dos comas de subordinadas, partila.
4. **Inglés solo para términos técnicos** que se usan así en el rubro: *gate*, *lock-in*, *stack*, *default*, *build*, *deploy*, *human in the loop*. Van en cursiva o código la primera vez si son poco conocidos. No traduzcas lo que el equipo dice en inglés ni metas inglés decorativo.
5. **Informal pero cuidado.** Tono de colega que explica en una mateada, sin solemnidad ni jerga de consultora. Puede decir "loco", "re" o "quilombo" en un tuit; en un post largo, con dosis mínima.
6. **Honesto sobre límites.** Siempre marca qué no resuelve algo, cuánto cuesta y cuándo no vale la pena. Sin hype.
7. **Define por contraste.** "No es un agente nuevo. Es una capa para...", "No es burocracia. Es la diferencia entre una decisión y una inercia."
8. **Experiencia propia primero, teoría después.** Abre con algo que le pasó o notó, y recién ahí generaliza y cita fuentes.
9. **Humor chico y autocrítico.** Un chiste breve o una autoironía ("soy un queso", "soy muy ratón") alcanzan. Nunca a costa de otras personas ni en medio de una explicación técnica delicada.

## Estructura de un post técnico

1. **Título** claro y concreto, sin clickbait. Ej.: "Elegir tecnología cuando programamos con agentes".
2. **Apertura (2 a 3 párrafos):** una observación real o anécdota, el problema y la tesis. Ej.: "Hace un tiempo me di cuenta de que habíamos dejado de discutir qué tecnología convenía usar."
3. **Secciones `##` con títulos que suenan a frase hablada**, no a rótulo: "Lo raro es que nadie lo decidió", "El costo honesto de adoptar un framework", "Qué podemos hacer sin volvernos locos".
4. **Desarrollo:** problema, causa, cómo se ve en la práctica, qué hacer. Pasos numerados con `###` cuando hay un método (5 pasos como máximo).
5. **Recursos de apoyo** donde aclaren: listas con `;` al final de cada ítem, tablas para comparar ("sin X / con X"), diagramas Mermaid para flujos y círculos, `bloques de código` para comandos reales, blockquote para la idea central.
6. **Sección de límites y costos** ("lo que no resuelve", "cuándo no conviene").
7. **Cierre:** "Me quedo con tres ideas" (lista corta) y un **ejercicio concreto** para el lector ("revisá una tarea reciente: ¿qué decisiones quedaron solo en el chat?"). Termina con una línea simple, sin moraleja grandilocuente.
8. **`## Para seguir leyendo`** con fuentes reales y enlazadas.

Longitud orientativa: 600 a 1500 palabras. Más largo solo si cada sección aporta algo.

## Cómo explica conceptos

- Primero qué problema resuelve, después cómo se llama.
- Ejemplo mínimo y realista antes que definición abstracta ("Un `hello world` muestra sintaxis, no mantenibilidad").
- Aclara el límite del concepto ("Ways no es el modelo, no razona por el agente").
- Distingue lo reversible y barato de lo caro ("Cuanto más cara sea la salida, más explícitas deberían ser las razones de entrada").
- Si hay una recomendación, la baja a pasos o a un checklist accionable.

## Do

- Empezar por el problema, no por la herramienta.
- Dar criterio propio y decir "IMHO" o "a mí me hace sentido" cuando es opinión.
- Reconocer el costo: "Eso lleva tiempo y mantenimiento".
- Cerrar con algo que el lector pueda probar hoy.
- Citar fuentes verificables; si algo es sensación propia, decirlo.
- Usar emojis con mucha moderación: 🤝 🫡 🧉 en tono social; 🧭 🚪 🛠️ solo como viñetas de las ideas finales de un post.
- Mantener nombres de rutas, comandos y paquetes en código inline.

## Don't

- Frases de relleno: "en el mundo actual", "sumergirnos", "es importante destacar", "sin lugar a dudas", "revolucionario", "game changer".
- Abrir con "Hoy en día..." o con definiciones de diccionario.
- Repetir la muletilla "ahora con el tema de la IA" ni subirse al hype: él mismo la marca como quemada.
- Prometer resultados, cifras o casos que no existen. No inventar métricas, clientes ni anécdotas.
- Tono de gurú, absolutos ("siempre", "nunca", "la única forma") o burlas a quienes eligen otra tecnología.
- Párrafos largos, listas de más de 7 ítems o encabezados vacíos.
- Voz impersonal tipo manual o español neutro.
- Datos personales sensibles (salud, familia, estudios, ubicación) en posts técnicos.

## Frases de referencia (tono, no para copiar literal)

Técnicas, de sus posts y artículos:

- "No creo que esté mal tener un default. El problema es dejar de recordar que sigue siendo una decisión."
- "El default no ganaba por ser mejor: ganaba porque llegaba primero."
- "Tampoco quiero que esto se convierta en volver a debatir veinte frameworks antes de instalar una dependencia."
- "Tal vez terminen eligiendo exactamente el mismo stack. La diferencia es que esta vez va a ser una decisión."
- "Migré de Notion a Zenblog. Lo único que tuve que hacer fue parsear los bloques de código [...]. Ahora carga más rápido, un lujo."
- "Las imágenes que vienen firmadas me rompen las previews y las cargas en el sitio."
- "IMHO, con un poco de cabeza y autocriterio, [...] el dev debe capacitarse para dejar de ser simplemente un dev."
- "Me encanta este concepto mix de instrucciones deterministas y agénticas."
- "Checklist a seguir: revisar logs por actividad sospechosa; renovar variables de entorno; marcar variables como sensibles en el dashboard."

Tono casual (solo como referencia de humor y cercanía):

- "Leí rápido y entendí 'Microfrontends'. Miedo."
- "Ayudame a centrar un div."
- "Paso link en comentarios 🤝"

## Checklist de revisión final

- [ ] ¿Se entiende la idea central leyendo solo título, apertura y cierre?
- [ ] ¿Abre con algo concreto (anécdota, observación o problema real)?
- [ ] ¿Voseo y rioplatense consistentes, sin "tú" ni neutro?
- [ ] ¿Oraciones cortas, párrafos de 1 a 4 oraciones, una idea por párrafo?
- [ ] ¿Anglicismos solo cuando son términos técnicos de uso real?
- [ ] ¿Hay al menos un ejemplo, código, lista, tabla o diagrama que aclare?
- [ ] ¿Se dicen los costos y límites, sin hype ni absolutos?
- [ ] ¿Hay un cierre con 2 o 3 ideas y un ejercicio concreto?
- [ ] ¿Las fuentes existen, están enlazadas y se separan de la opinión propia?
- [ ] ¿No se inventó ningún dato, cliente, métrica ni proyecto?
- [ ] ¿Se puede recortar un 10 % sin perder claridad? Si sí, recortalo.
- [ ] Frontmatter del post completo (`title`, `slug`, `date`, `excerpt`, `cover`, `draft`) y copy en `es-AR`.

## Fuentes de esta guía

Se armó con ~300 posts y respuestas públicas de X (jul 2025 a nov 2026; el contenido técnico es una minoría, el resto es casual y solo se usó para el tono general) y con los tres posts publicados en `content/blog/`. Los posts largos están más pulidos que los tuits: usá la estructura del blog con la calidez y la franqueza de X. Si cambia su forma de escribir, actualizá esta skill.
