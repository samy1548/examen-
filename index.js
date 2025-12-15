
// ========================
//   PREGUNTAS COMPLETAS
// ========================
let preguntas = [
    // 1
    {p:"¿Cuál es el propósito principal del área de QA dentro del ciclo de vida del software?",
     o:["Encontrar errores al final del desarrollo.","Asegurar que los procesos garanticen un producto confiable y de calidad.","Evaluar únicamente la interfaz gráfica.","Escribir documentación funcional."],
     c:1},

    // 2
    {p:"¿Cuál es la mayor diferencia entre QA y Testing?",
     o:["QA previene errores mediante procesos; Testing los detecta ejecutando pruebas.","No hay diferencia, ambos conceptos son iguales.","QA es manual; Testing siempre es automatizado.","Testing no forma parte del aseguramiento de calidad."],
     c:0},

    // 3
    {p:"En el STLC, ¿cuál es un entregable esencial del equipo de QA?",
     o:["Código fuente del módulo.","Casos de prueba documentados y aprobados.","Backlog del sprint.","Wireframes del diseño UI."],
     c:1},

    // 4
    {p:"En el SDLC, ¿en qué fase se implementa la lógica del sistema?",
     o:["Fase de pruebas.","Fase de desarrollo / codificación.","Fase de análisis.","Fase de despliegue."],
     c:1},

    // 5
    {p:"¿Cuál es el objetivo principal de una prueba de regresión?",
     o:["Validar únicamente nuevas funcionalidades.","Verificar que cambios recientes no afectaron funciones que antes funcionaban.","Evaluar rendimiento bajo carga.","Validar diseño visual del sistema."],
     c:1},

    // 6
    {p:"El Sanity testing se realiza principalmente para:",
     o:["Confirmar rápidamente que un fix crítico o módulo modificado funciona antes de continuar.","Evaluar compatibilidad del sistema.","Medir rendimiento en estrés.","Realizar pruebas UI automatizadas."],
     c:0},

    // 7
    {p:"En un caso de prueba, ¿qué representa el resultado esperado?",
     o:["Lo que debería ocurrir siguiendo los requisitos.","El resultado real obtenido.","Un valor opcional.","Un comentario del tester."],
     c:0},

    // 8
    {p:"¿Qué describe mejor al UAT (User Acceptance Testing)?",
     o:["Pruebas internas del equipo QA.","Validación final realizada por usuarios o negocio para aceptar el producto.","Pruebas automatizadas del pipeline.","Validación de la arquitectura del sistema."],
     c:1},

    // 9
    {p:"Un caso de prueba bien diseñado incluye:",
     o:["Pasos detallados, datos de prueba y resultado esperado.","Solo pasos breves.","Capturas de pantalla únicamente.","Opiniones personales del tester."],
     c:0},

    // 10
    {p:"El Definition of Done (DoD) indica:",
     o:["Cuándo una historia está lista para iniciar.","Si cumple criterios de aceptación, pruebas y estándares de calidad.","Qué documentación debe tener el proyecto.","Cuándo un desarrollador finalizó su tarea."],
     c:1},

    // 11
    {p:"¿A qué se refiere la severidad de un bug?",
     o:["Urgencia para arreglarlo.","Impacto técnico que provoca en el sistema.","Cantidad de usuarios afectados.","Importancia para el negocio."],
     c:1},

    // 12
    {p:"Un bug crítico significa que:",
     o:["No afecta el flujo principal.","Bloquea funcionalidades esenciales o impide usar el sistema.","Es un problema visual menor.","Ocurre muy pocas veces."],
     c:1},

    // 13
    {p:"¿Qué elemento NO puede faltar en un reporte de bug?",
     o:["Pasos claros y reproducibles.","Resultado esperado.","Evidencia como imagen o video.","Opiniones del tester sobre el diseño."],
     c:0},

    // 14
    {p:"Un bug de alta prioridad significa que:",
     o:["Puede esperar varios sprints.","Debe corregirse lo antes posible.","Tiene impacto visual.","No requiere pruebas después del fix."],
     c:1},

    // 15
    {p:"Si un usuario no puede iniciar sesión en la plataforma, la severidad es:",
     o:["Baja","Media","Alta","Crítica"],
     c:3},

    // 16
    {p:"¿Qué tipo de prueba evalúa rapidez, estabilidad y consumo de recursos?",
     o:["Prueba funcional.","Prueba de usabilidad.","Pruebas de performance (carga, estrés).","Exploratoria."],
     c:2},

    // 17
    {p:"Una prueba no funcional es:",
     o:["Regresión.","Stress test.","Unit test.","Login básico."],
     c:1},

    // 18
    {p:"El exploratory testing se caracteriza por:",
     o:["Seguir estrictamente un guion paso a paso.","Explorar buscando fallos basándose en experiencia e intuición.","Requerir automatización.","Realizarse solo con APIs."],
     c:1},

    // 19
    {p:"¿Para qué sirve el A/B testing?",
     o:["Comparar dos versiones distintas y medir cuál funciona mejor.","Medir velocidad del backend.","Validar endpoints.","Evaluar hardware."],
     c:0},

    // 20
    {p:"La prueba de compatibilidad evalúa:",
     o:["Rendimiento bajo carga.","Funcionamiento en distintos navegadores y dispositivos.","Seguridad.","Calidad del código."],
     c:1},

    // 21
    {p:"La técnica de Partición de Equivalencia permite:",
     o:["Probar los valores extremos de un rango.","Dividir datos en grupos válidos e inválidos para reducir pruebas.","Evaluar la lógica interna del código.","Probar condiciones complejas."],
     c:1},

    // 22
    {p:"La técnica de caja blanca implica:",
     o:["No conocer el código fuente.","Analizar caminos lógicos internos del código.","Evaluar solo la UI.","Probar únicamente APIs."],
     c:1},

    // 23
    {p:"Los valores límite se utilizan para:",
     o:["Verificar siempre los mismos datos.","Probar los límites mínimo y máximo de un rango.","Optimizar consultas SQL.","Identificar APIs defectuosas."],
     c:1},

    // 24
    {p:"Las tablas de decisión se utilizan cuando:",
     o:["La función no tiene reglas.","Hay múltiples combinaciones de condiciones y resultados.","Solo se evalúa diseño.","Se automatizan todas las pruebas."],
     c:1},

    // 25
    {p:"Probar todos los caminos posibles del código se asocia con:",
     o:["Caja negra.","Caja blanca.","Exploratoria.","Sanity."],
     c:1},

    // 26
    {p:"¿Qué realiza la sentencia SQL SELECT?",
     o:["Elimina registros.","Modifica datos.","Consulta datos.","Crea tablas."],
     c:2},

    // 27
    {p:"El uso de WHERE en SQL sirve para:",
     o:["Ordenar datos.","Filtrar resultados según una condición.","Agrupar registros.","Eliminar duplicados."],
     c:1},

    // 28
    {p:"¿Para qué sirve un JOIN?",
     o:["Unir datos entre dos o más tablas relacionadas.","Eliminar tablas.","Crear índices.","Exportar datos."],
     c:0},

    // 29
    {p:"COUNT(*) devuelve:",
     o:["El promedio.","La cantidad de filas.","El valor máximo.","Un texto."],
     c:1},

    // 30
    {p:"Consulta correcta para obtener usuarios mayores de 18 años:",
     o:["SELECT * FROM users WHERE age > 18;","SELECT * FROM users IF age > 18;","SELECT * FROM users age > 18;","FILTER * users age > 18;"],
     c:0},

    // 31
    {p:"¿Qué es un endpoint?",
     o:["Un archivo de configuración.","Una función interna.","La URL a la cual se accede en la API.","Un ID único de sesión."],
     c:2},

    // 32
    {p:"El código HTTP 200 indica:",
     o:["Error del cliente.","Solicitud exitosa.","Recurso no encontrado.","Error del servidor."],
     c:1},

    // 33
    {p:"El código 404 significa:",
     o:["OK.","No autorizado.","No encontrado.","Timeout."],
     c:2},

    // 34
    {p:"Una herramienta común para probar APIs es:",
     o:["Figma.","Jira.","Postman.","Photoshop."],
     c:2},

    // 35
    {p:"¿Qué se valida normalmente en una llamada a una API?",
     o:["Solo el diseño.","Solo los headers.","Estado HTTP, cuerpo de respuesta, tiempo y headers.","Únicamente el tiempo de respuesta."],
     c:2},

    // 36
    {p:"¿Quién es responsable de priorizar el Product Backlog?",
     o:["QA.","Scrum Master.","Product Owner.","Cliente."],
     c:2},

    // 37
    {p:"Duración típica de un sprint:",
     o:["1 a 4 semanas.","1 día.","6 meses.","12 horas."],
     c:0},

    // 38
    {p:"Duración habitual de la Daily Standup:",
     o:["15 minutos.","1 hora.","Sin límite.","5 minutos."],
     c:0},

    // 39
    {p:"La Retrospectiva de Sprint sirve para:",
     o:["Identificar mejoras en procesos y trabajo en equipo.","Crear nuevas historias.","Evaluar solo defectos.","Diseñar arquitectura."],
     c:0},

    // 40
    // 40 (reemplazo)
    {p:"¿Por qué el Definition of Done es clave para el equipo?",
    o:["Evita escribir documentación.","Asegura una comprensión compartida de calidad y finalización.","Reduce el trabajo del QA.","Define prioridades del backlog."],
    c:1},

        // 41
        {p:"Un bug bloqueante se considera:",
        o:["De bajo impacto.","Crítico.","Estético.","Opcional."],
        c:1},

    // 42 (reemplazo)
    {p:"¿Cuál es un ejemplo de alta severidad y baja prioridad?",
    o:["Error ortográfico en la home.","Falla crítica en un módulo poco usado.","Bug visual menor.","Feature pendiente."],
    c:1},


        // 43
        {p:"Un bug poco frecuente pero crítico para el negocio suele tener:",
        o:["Baja severidad y alta prioridad.","Alta severidad y baja prioridad.","Alta severidad y alta prioridad.","Baja severidad y baja prioridad."],
        c:2},

        // 44
        {p:"Un buen reporte de bug incluye:",
        o:["Opiniones.","Solo el resultado esperado.","Pasos reproducibles, evidencia y resultado esperado.","Solo capturas."],
        c:2},

        // 45
        {p:"Un bug estético generalmente tiene:",
        o:["Severidad alta.","Severidad media.","Severidad baja.","No se reporta."],
        c:2},

        // 46
        {p:"El Smoke Testing consiste en:",
        o:["Validar que el build sea estable para continuar con pruebas más profundas.","Pruebas exploratorias.","Medir rendimiento.","Pruebas unitarias."],
        c:0},

        // 47

    {p:"¿Cuál es una buena práctica al realizar exploratory testing?",
    o:["Ejecutarlo sin ningún objetivo.","Definir charters claros y registrar hallazgos.","Automatizar todos los escenarios.","Evitar reportar bugs encontrados."],
    c:1},


        // 48
    // 48 (reemplazo)
    {p:"¿Cuándo es más crítico ejecutar pruebas de regresión completas?",
    o:["Después de cambios menores en la UI.","Antes de una demo.","Tras refactorizaciones o cambios en componentes compartidos.","Solo al final del proyecto."],
    c:2},


        // 49

    {p:"¿Qué factor es clave para definir el alcance de pruebas de compatibilidad?",
    o:["Preferencia del tester.","Datos de uso real de navegadores y dispositivos.","Cantidad de desarrolladores.","Tiempo del sprint."],
    c:1},


    // 50 (reemplazo)
    {p:"¿Qué métrica es más relevante en una prueba de carga?",
    o:["Cantidad de pantallas.","Tiempo de respuesta y throughput.","Número de bugs.","Diseño visual."],
    c:1},

    
     // 51
    {p:"¿Cuál es el objetivo principal de las pruebas automatizadas?",
    o:["Reemplazar completamente al QA.","Ejecutar pruebas repetitivas de forma rápida y confiable.","Detectar solo bugs visuales.","Eliminar la necesidad de pruebas manuales."],
    c:1},

    // 52
    {p:"¿Qué tipo de pruebas son más recomendables para automatizar?",
    o:["Pruebas exploratorias.","Pruebas repetitivas y de regresión.","Pruebas de usabilidad.","Pruebas ad-hoc."],
    c:1},

    // 53
    {p:"Una ventaja clave de la automatización es:",
    o:["Mayor costo inicial sin beneficios.","Ejecución más rápida y consistente de pruebas.","Detectar más bugs que el análisis humano.","Evitar documentación."],
    c:1},

    // 54
    {p:"¿Qué lenguaje se usa comúnmente para automatización con Selenium?",
    o:["HTML.","SQL.","Java, Python o JavaScript.","Bash únicamente."],
    c:2},

    // 55
    {p:"¿Qué es un framework de automatización?",
    o:["Un servidor de integración continua.","Un conjunto de reglas, librerías y buenas prácticas para automatizar pruebas.","Una herramienta de diseño UI.","Un gestor de bugs."],
    c:1},

    // 56
    {p:"¿Qué es Jenkins?",
    o:["Una herramienta de testing manual.","Un sistema de control de versiones.","Una herramienta de integración y entrega continua (CI/CD).","Un lenguaje de programación."],
    c:2},

    // 57
    {p:"¿Cuál es una función principal de Jenkins?",
    o:["Diseñar interfaces.","Ejecutar pipelines de CI/CD.","Escribir casos de prueba.","Gestionar requerimientos."],
    c:1},

    // 58
    {p:"Un pipeline en Jenkins permite:",
    o:["Ejecutar procesos manuales.","Automatizar pasos como build, test y deploy.","Solo ejecutar pruebas manuales.","Crear documentación."],
    c:1},

    // 59
    {p:"¿Qué suele ejecutarse en Jenkins después de un commit al repositorio?",
    o:["Solo documentación.","Pruebas automatizadas.","Reunión del equipo.","UAT manual."],
    c:1},

    // 60
    {p:"La integración de pruebas automatizadas con Jenkins ayuda a:",
    o:["Detectar errores temprano en el desarrollo.","Eliminar bugs por completo.","Evitar pruebas manuales.","Reducir la comunicación del equipo."],
    c:0},

    // 61
    {p:"¿Para qué se utiliza JIRA principalmente?",
    o:["Diseñar interfaces.","Gestionar proyectos, tareas y bugs.","Automatizar pruebas.","Controlar versiones de código."],
    c:1},

    // 62
    {p:"¿Qué es un issue en JIRA?",
    o:["Un error del sistema.","Cualquier elemento de trabajo como bug, tarea o historia.","Un sprint cerrado.","Un reporte automático."],
    c:1},

    // 63
    {p:"¿Qué tipo de issue se usa normalmente para reportar errores?",
    o:["Story.","Task.","Bug.","Epic."],
    c:2},

    // 64
    {p:"¿Qué es un Sprint en JIRA?",
    o:["Un reporte de errores.","Un ciclo de trabajo con duración fija.","Un tipo de issue.","Un tablero Kanban."],
    c:1},

    // 65
    {p:"¿Qué permite el tablero Scrum en JIRA?",
    o:["Ver documentación.","Visualizar el progreso del sprint.","Ejecutar pipelines.","Automatizar pruebas."],
    c:1},

    // 66
    {p:"¿Qué es un Epic en JIRA?",
    o:["Un bug crítico.","Una historia técnica.","Un conjunto grande de historias relacionadas.","Un sprint largo."],
    c:2},

    // 67
    {p:"¿Qué campo en JIRA indica el estado de una tarea?",
    o:["Priority.","Assignee.","Status.","Reporter."],
    c:2},

    // 68
    {p:"¿Quién suele crear los tickets en JIRA?",
    o:["Solo QA.","Solo desarrolladores.","Cualquier miembro del equipo según el proceso.","Solo el Scrum Master."],
    c:2},

    // 69
    {p:"¿Para qué sirven los workflows en JIRA?",
    o:["Diseñar pantallas.","Definir el flujo de estados de un issue.","Crear reportes financieros.","Ejecutar builds."],
    c:1},

    // 70
    {p:"Un buen ticket de bug en JIRA debe incluir:",
    o:["Solo el título.","Descripción clara, pasos, resultado esperado y evidencia.","Opiniones personales.","Solo prioridad."],
    c:1},

    // 71
    {p:"¿Qué es Git?",
    o:["Una herramienta de gestión de proyectos.","Un sistema de control de versiones.","Un servidor CI/CD.","Un lenguaje de programación."],
    c:1},

    // 72
    {p:"¿Para qué sirve un repositorio en Git?",
    o:["Guardar documentación únicamente.","Almacenar y versionar el código fuente.","Ejecutar pruebas.","Gestionar usuarios."],
    c:1},

    // 73
    {p:"¿Qué comando se usa para clonar un repositorio?",
    o:["git pull","git clone","git push","git commit"],
    c:1},

    // 74
    {p:"¿Qué hace el comando git commit?",
    o:["Sube cambios al repositorio remoto.","Guarda cambios en el repositorio local con un mensaje.","Descarga cambios.","Crea una rama."],
    c:1},

    // 75
    {p:"¿Para qué se utiliza una rama (branch) en Git?",
    o:["Eliminar código.","Trabajar cambios en paralelo sin afectar la rama principal.","Ejecutar builds.","Guardar bugs."],
    c:1},

    // 76
    {p:"¿Qué comando se usa para enviar cambios al repositorio remoto?",
    o:["git fetch","git merge","git push","git status"],
    c:2},

    // 77
    {p:"¿Qué hace git pull?",
    o:["Envía cambios.","Descarga y fusiona cambios del repositorio remoto.","Crea un commit.","Elimina ramas."],
    c:1},

    // 78
    {p:"¿Qué es un merge en Git?",
    o:["Eliminar commits.","Unir cambios de una rama con otra.","Crear una nueva rama.","Revertir código."],
    c:1},

    // 79
    {p:"¿Qué indica el estado 'modified' en git status?",
    o:["Archivo eliminado.","Archivo nuevo.","Archivo modificado pero no confirmado.","Archivo subido al remoto."],
    c:2},

    // 80
    {p:"¿Qué práctica es recomendada al usar Git en equipo?",
    o:["Trabajar siempre directo en main.","Hacer commits pequeños y descriptivos.","No usar ramas.","Evitar mensajes de commit."],
    c:1},

    // 81
    {p:"¿Qué es Cypress?",
    o:["Una herramienta de gestión de proyectos.","Un framework de testing end-to-end para aplicaciones web.","Un lenguaje de programación.","Un servidor web."],
    c:1},

    // 82
    {p:"¿Qué tipo de pruebas se pueden realizar con Cypress?",
    o:["Solo pruebas unitarias.","Solo pruebas de backend.","Pruebas end-to-end, de integración y de componentes.","Solo pruebas manuales."],
    c:2},

    // 83
    {p:"¿Qué comando se usa para abrir la interfaz gráfica de Cypress?",
    o:["cypress run","npm start","npx cypress open","npm test"],
    c:2},

    // 84
    {p:"¿En qué lenguaje se escriben las pruebas en Cypress?",
    o:["Python","Java","JavaScript","PHP"],
    c:2},

    // 85
    {p:"¿Qué comando se utiliza para seleccionar un elemento en Cypress?",
    o:["getElement()","cy.find()","cy.get()","cy.select()"],
    c:2},

    // 86
    {p:"¿Para qué sirve el comando cy.visit()?",
    o:["Visitar una URL.","Cerrar el navegador.","Ejecutar una prueba.","Validar un elemento."],
    c:0},

    // 87
    {p:"¿Qué hace el comando cy.contains()?",
    o:["Busca un elemento por su ID.","Busca un texto dentro de la página.","Valida un atributo.","Espera un tiempo."],
    c:1},

    // 88
    {p:"¿Cómo se valida que un elemento sea visible en Cypress?",
    o:["cy.visible()","should('exist')","should('be.visible')","assert.visible()"],
    c:2},

    // 89
    {p:"¿Qué archivo se usa para configurar Cypress?",
    o:["cypress.json / cypress.config.js","package.json","config.js","test.config.js"],
    c:0},

    // 90
    {p:"¿Qué buena práctica es recomendada al escribir pruebas en Cypress?",
    o:["Usar muchos waits fijos.","Repetir código.","Usar selectores claros y reutilizables.","Probar todo en una sola prueba."],
    c:2},

    // 91
{p:"¿Cuál es la diferencia entre testing manual y testing automatizado?",
 o:["No hay diferencia.","El manual lo ejecuta una persona y el automatizado usa herramientas.","El automatizado es más lento.","El manual no detecta bugs."],
 c:1},

// 92
{p:"¿Qué es un caso de prueba (test case)?",
 o:["Un bug encontrado.","Un conjunto de pasos para validar una funcionalidad.","Un reporte de avance.","Un script automatizado."],
 c:1},

// 93
{p:"¿Qué es el testing de regresión?",
 o:["Probar solo nuevas funcionalidades.","Probar funcionalidades antiguas después de cambios.","Probar únicamente UI.","Probar en producción."],
 c:1},

// 94
{p:"¿Qué es el testing de smoke?",
 o:["Pruebas exhaustivas del sistema.","Pruebas básicas para verificar que la aplicación funciona.","Pruebas de rendimiento.","Pruebas de seguridad."],
 c:1},

// 95
{p:"¿Qué significa severidad de un bug?",
 o:["La prioridad del bug.","El impacto del bug en el sistema.","La persona que lo reporta.","El tiempo de corrección."],
 c:1},

// 96
{p:"¿Qué significa prioridad de un bug?",
 o:["El impacto técnico del bug.","Qué tan rápido debe corregirse el bug.","El tipo de error.","La causa raíz."],
 c:1},

// 97
{p:"¿Qué es un ambiente de pruebas?",
 o:["Un servidor de producción.","Un entorno donde se realizan las pruebas.","Un navegador web.","Un repositorio Git."],
 c:1},

// 98
{p:"¿Qué es una prueba exploratoria?",
 o:["Una prueba sin planificación.","Una prueba basada en la experiencia del tester.","Una prueba automatizada.","Una prueba de carga."],
 c:1},

// 99
{p:"¿Qué es la trazabilidad en testing?",
 o:["Relacionar requerimientos con casos de prueba.","Eliminar casos de prueba.","Ejecutar pruebas automáticamente.","Cerrar bugs."],
 c:0},

// 100
{p:"¿Cuál es una buena práctica al reportar un bug?",
 o:["Usar descripciones largas sin pasos.","No adjuntar evidencia.","Ser claro, reproducible y objetivo.","Asignarlo sin validar."],
 c:2},

 // 101
{p:"¿Qué es una prueba funcional?",
 o:["Verifica la funcionalidad según los requerimientos.","Mide el rendimiento del sistema.","Prueba la seguridad del sistema.","Evalúa la interfaz de usuario."],
 c:0},

// 102
{p:"¿Qué es una prueba de integración?",
 o:["Verifica que los módulos individuales trabajen correctamente juntos.","Prueba solo un módulo aislado.","Prueba la instalación del software.","Mide la satisfacción del usuario."],
 c:0},

// 103
{p:"¿Qué es una prueba de regresión?",
 o:["Verifica que cambios recientes no afecten funcionalidades existentes.","Prueba solo la nueva funcionalidad.","Evalúa la documentación del proyecto.","Prueba el rendimiento bajo carga."],
 c:0},

// 104
{p:"¿Qué es una prueba de smoke?",
 o:["Pruebas básicas para verificar que la aplicación funciona y se puede probar más a fondo.","Pruebas exhaustivas de toda la aplicación.","Pruebas de seguridad.","Pruebas de compatibilidad entre navegadores."],
 c:0},

// 105
{p:"¿Qué es una prueba de aceptación del usuario (UAT)?",
 o:["Prueba realizada por usuarios finales para validar que la aplicación cumple con los requerimientos.","Prueba automatizada de la base de datos.","Prueba de integración entre módulos.","Prueba de rendimiento del servidor."],
 c:0},

// 106
{p:"¿Qué es una prueba de carga?",
 o:["Verifica el comportamiento del sistema bajo alta cantidad de usuarios o transacciones.","Prueba la funcionalidad de botones y formularios.","Prueba la seguridad de la aplicación.","Verifica el código fuente del proyecto."],
 c:0},

// 107
{p:"¿Qué es una prueba de estrés?",
 o:["Mide el límite del sistema llevándolo más allá de su capacidad normal.","Prueba solo funcionalidades críticas.","Prueba la documentación del sistema.","Prueba la apariencia visual de la aplicación."],
 c:0},

// 108
{p:"¿Qué es una prueba de usabilidad?",
 o:["Evalúa qué tan fácil y amigable es usar la aplicación.","Prueba los módulos internos del sistema.","Prueba la velocidad de respuesta del servidor.","Prueba la seguridad de la aplicación."],
 c:0},

// 109
{p:"¿Qué es una prueba de compatibilidad?",
 o:["Verifica que la aplicación funcione correctamente en distintos navegadores, sistemas operativos o dispositivos.","Prueba la seguridad interna del sistema.","Prueba solo la base de datos.","Prueba los commits en Git."],
 c:0},

// 110
{p:"¿Qué es una prueba de seguridad?",
 o:["Verifica que la aplicación sea resistente a ataques y proteja datos sensibles.","Prueba la apariencia visual de la UI.","Prueba la integración de módulos.","Prueba que los requisitos funcionales estén completos."],
 c:0},





];

// ========================
//      FUNCIONES
// ========================
function shuffle(arr) { return arr.sort(() => Math.random() - 0.5); }

preguntas = shuffle(preguntas);
const form = document.getElementById("examForm");

// Construcción del formulario
preguntas.forEach((q, i) => {
    const div = document.createElement("div");
    div.className = "question";

    let opciones = q.o.map((opt, idx) => ({ opt, idx }));
    opciones = shuffle(opciones);

    div.innerHTML = `<p><b>${i + 1}. ${q.p}</b></p>`;

    opciones.forEach(op => {
        div.innerHTML += `
            <label>
                <input type="radio" name="q${i}" value="${op.idx}">
                ${op.opt}
            </label><br>
        `;
    });

    div.innerHTML += `<div id="correct${i}" class="correct-answer-text"></div>`;
    form.appendChild(div);
});

function calcularResultado() {
    let correctas = 0;
    const bloques = document.querySelectorAll(".question");

    preguntas.forEach((q, i) => {
        const seleccionada = document.querySelector(`input[name="q${i}"]:checked`);
        const correctBox = document.getElementById(`correct${i}`);

        if (seleccionada) {
            if (parseInt(seleccionada.value) === q.c) {
                correctas++;
                bloques[i].classList.add("correct");
            } else {
                bloques[i].classList.add("incorrect");
                correctBox.style.display = "block";
                correctBox.innerHTML = `✔ Respuesta correcta: <b>${q.o[q.c]}</b>`;
            }
        } else {
            bloques[i].classList.add("incorrect");
            correctBox.style.display = "block";
            correctBox.innerHTML = `✔ Respuesta correcta: <b>${q.o[q.c]}</b>`;
        }
    });

const porcentaje = ((correctas / preguntas.length) * 100).toFixed(2);

document.getElementById("result").innerHTML =
    `Resultado final: 
     <span style="color:#007bff">${correctas} / ${preguntas.length}</span>
     <br>
     Porcentaje: <b>${porcentaje}%</b>`;

}

function reiniciar() { location.reload(); }
