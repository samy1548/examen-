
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

// CYPRESS (Nivel intermedio)

// 111
{p:"¿Para qué sirve el comando cy.intercept() en Cypress?",
 o:["Para interceptar y controlar peticiones HTTP.","Para simular eventos del teclado.","Para manejar cookies del navegador.","Para ejecutar pruebas en paralelo."],
 c:0},

// 112
{p:"¿Qué ventaja principal ofrece Cypress frente a Selenium?",
 o:["Se ejecuta en el mismo ciclo del navegador.","No necesita JavaScript.","Funciona solo en backend.","No requiere configuración."],
 c:0},

// 113
{p:"¿Qué hace el comando cy.fixture()?",
 o:["Carga datos estáticos desde archivos.","Ejecuta pruebas condicionales.","Intercepta APIs.","Limpia el estado del navegador."],
 c:0},

// 114
{p:"¿Cuál es el propósito de los custom commands en Cypress?",
 o:["Reutilizar lógica común en las pruebas.","Ejecutar pruebas más rápido.","Reducir el tamaño del proyecto.","Evitar el uso de assertions."],
 c:0},

// 115
{p:"¿Cómo maneja Cypress las esperas (waits)?",
 o:["Automáticamente hasta que el elemento esté disponible.","Solo con waits manuales.","Mediante timers del sistema.","No soporta esperas."],
 c:0},

// 116
{p:"¿Qué comando se usa para manejar variables de entorno en Cypress?",
 o:["Cypress.env()","cy.config()","process.env()","cy.variable()"],
 c:0},

// 117
{p:"¿Qué permite hacer cy.stub()?",
 o:["Simular funciones y controlar su comportamiento.","Interceptar peticiones HTTP.","Crear datos fake.","Ejecutar pruebas asincrónicas."],
 c:0},

// 118
{p:"¿Qué tipo de pruebas se realizan principalmente con Cypress?",
 o:["Pruebas end-to-end.","Pruebas unitarias puras.","Pruebas de carga.","Pruebas de estrés."],
 c:0},

// 119
{p:"¿Qué significa que Cypress tenga time-travel debugging?",
 o:["Permite ver cada paso ejecutado en la prueba.","Ejecuta pruebas en el pasado.","Repite pruebas automáticamente.","Guarda pruebas fallidas."],
 c:0},

// 120
{p:"¿Qué comando se utiliza para manejar múltiples pestañas en Cypress?",
 o:["Cypress no soporta múltiples pestañas de forma nativa.","cy.tab()","cy.window()","cy.switchTab()"],
 c:0},


/* POSTMAN (Nivel intermedio) */

// 121
{p:"¿Para qué se utilizan las variables de entorno en Postman?",
 o:["Para reutilizar valores según el entorno.","Para crear pruebas visuales.","Para controlar versiones del API.","Para ejecutar colecciones en paralelo."],
 c:0},

// 122
{p:"¿Qué permite hacer el Collection Runner en Postman?",
 o:["Ejecutar múltiples requests de forma automatizada.","Diseñar interfaces gráficas.","Mockear servicios.","Monitorear servidores."],
 c:0},

// 123
{p:"¿Qué lenguaje se usa para escribir tests en Postman?",
 o:["JavaScript","Python","Java","TypeScript"],
 c:0},

// 124
{p:"¿Qué es un Pre-request Script en Postman?",
 o:["Código que se ejecuta antes de enviar la petición.","Código que valida la respuesta.","Un script para seguridad.","Un script para limpiar variables."],
 c:0},

// 125
{p:"¿Qué función cumple pm.response.to.have.status(200)?",
 o:["Verifica el código de estado de la respuesta.","Envía una petición GET.","Guarda datos en variables.","Mide el tiempo de respuesta."],
 c:0},

// 126
{p:"¿Para qué sirve Newman?",
 o:["Ejecutar colecciones de Postman desde la línea de comandos.","Crear mocks.","Diseñar APIs.","Depurar respuestas."],
 c:0},

// 127
{p:"¿Qué es un Mock Server en Postman?",
 o:["Un servidor simulado que devuelve respuestas predefinidas.","Un servidor real de producción.","Un sistema de autenticación.","Un validador de esquemas."],
 c:0},

// 128
{p:"¿Qué permite hacer pm.environment.set()?",
 o:["Guardar variables en el entorno actual.","Eliminar colecciones.","Cambiar el método HTTP.","Validar headers."],
 c:0},

// 129
{p:"¿Qué se puede validar en la pestaña Tests de Postman?",
 o:["Cuerpo de la respuesta, headers y tiempos.","Solo el status code.","Solo la seguridad.","Solo la base de datos."],
 c:0},

// 130
{p:"¿Cuál es una ventaja clave de Postman en pruebas de APIs?",
 o:["Facilita la automatización y validación de servicios REST.","Reemplaza el backend.","Diseña bases de datos.","Genera UI automáticamente."],
 c:0},

 // 131
{p:"¿Para qué utiliza un QA principalmente Jira?",
 o:["Gestionar y dar seguimiento a bugs, tareas y casos de prueba.","Escribir código backend.","Diseñar interfaces gráficas.","Ejecutar pruebas automatizadas."],
 c:0},

// 132
{p:"¿Qué información clave debe incluir un bug reportado en Jira?",
 o:["Pasos para reproducir, resultado esperado y resultado actual.","Solo el título.","Únicamente el nombre del tester.","Solo el entorno."],
 c:0},

// 133
{p:"¿Qué es un Issue en Jira?",
 o:["Cualquier tipo de trabajo como bug, tarea o historia.","Solo un error crítico.","Un archivo adjunto.","Un comentario del usuario."],
 c:0},

// 134
{p:"¿Qué tipo de Issue usa un QA para reportar un error?",
 o:["Bug.","Epic.","Story.","Task."],
 c:0},

// 135
{p:"¿Para qué sirve el campo Priority en Jira?",
 o:["Indicar la urgencia del issue.","Asignar el desarrollador.","Definir el sprint.","Cambiar el estado."],
 c:0},

// 136
{p:"¿Qué significa que un bug esté en estado 'In Progress'?",
 o:["Está siendo trabajado por el responsable.","Ya fue cerrado.","Está pendiente de revisión.","Aún no fue asignado."],
 c:0},

// 137
{p:"¿Qué es un Sprint en Jira?",
 o:["Un periodo de tiempo para completar trabajo planificado.","Un tipo de bug.","Un reporte automático.","Un entorno de pruebas."],
 c:0},

// 138
{p:"¿Por qué es importante adjuntar evidencias (screenshots o videos) en Jira?",
 o:["Facilitan la comprensión y reproducción del bug.","Solo por estética.","Para aumentar la prioridad.","No es importante."],
 c:0},

// 139
{p:"¿Qué es un Workflow en Jira?",
 o:["El flujo de estados por los que pasa un issue.","Un tipo de reporte.","Un plugin de automatización.","Un tablero."],
 c:0},

// 140
{p:"¿Qué acción suele realizar un QA cuando un bug reaparece?",
 o:["Reabrir el bug.","Crear un Epic.","Cerrar el ticket.","Cambiar el sprint."],
 c:0},
// 141
{p:"¿Qué harías si no tienes tiempo para probar todas las funcionalidades?",
 o:["No probar nada.","Probar solo lo que me gusta.","Priorizar funcionalidades críticas según riesgo e impacto.","Esperar a la siguiente versión."],
 c:2},

// 142
{p:"¿Qué es el retesting?",
 o:["Probar nuevas funcionalidades.","Volver a ejecutar pruebas sobre un bug corregido.","Ejecutar pruebas automáticas.","Probar en producción."],
 c:1},

// 143
{p:"¿Qué harías si un desarrollador rechaza un bug diciendo que no es válido?",
 o:["Cerrar el bug.","Discutir sin evidencia.","Mostrar pasos claros y evidencia para justificarlo.","Ignorar el problema."],
 c:2},

// 144
{p:"¿Qué información es clave antes de empezar a probar una historia?",
 o:["Solo el diseño.","Requerimientos, criterios de aceptación y alcance.","El nombre del desarrollador.","El sprint anterior."],
 c:1},

// 145
{p:"¿Cómo confirmas que un bug fue solucionado correctamente?",
 o:["Cerrándolo automáticamente.","Ejecutando nuevamente los pasos y validando el resultado esperado.","Preguntando al desarrollador.","Esperando feedback del usuario."],
 c:1},

// 146
{p:"¿Cuál es la diferencia entre prioridad y severidad?",
 o:["No hay diferencia.","Severidad es impacto técnico, prioridad es urgencia de corrección.","Prioridad es impacto técnico.","Severidad depende del negocio."],
 c:1},

// 147
{p:"¿Qué harías si encuentras un bug crítico antes de una release?",
 o:["Ignorarlo.","Reportarlo inmediatamente y comunicar el riesgo al equipo.","Esperar al siguiente sprint.","Solo documentarlo."],
 c:1},

// 148
{p:"¿Qué tipo de prueba se enfoca en la experiencia del usuario?",
 o:["Funcional.","Usabilidad.","Carga.","Integración."],
 c:1},

// 149
{p:"¿Qué es una matriz de trazabilidad?",
 o:["Una lista de bugs.","Un documento que relaciona requerimientos con casos de prueba.","Un backlog.","Un pipeline CI/CD."],
 c:1},

// 150
{p:"¿Qué riesgo existe si no se hacen pruebas de regresión?",
 o:["Ninguno.","Que funcionalidades existentes fallen por nuevos cambios.","Que el sistema sea más rápido.","Que haya menos bugs."],
 c:1},

// 151
{p:"¿Qué harías si una funcionalidad cumple los requisitos pero no es usable?",
 o:["Cerrar la historia.","Reportar un bug o mejora explicando el impacto en el usuario.","Ignorarlo.","Cambiar el requerimiento."],
 c:1},

// 152
{p:"¿Qué prueba ejecutarías primero en un build nuevo?",
 o:["Exploratoria.","Smoke testing.","Carga.","UAT."],
 c:1},

// 153
{p:"¿Qué caracteriza a un buen caso de prueba?",
 o:["Ser largo.","Ser claro, reutilizable y verificable.","No tener resultado esperado.","Solo tener pasos."],
 c:1},

// 154
{p:"¿Qué es el riesgo en testing?",
 o:["Cantidad de bugs.","Probabilidad de fallo y su impacto.","Tiempo del sprint.","Cantidad de testers."],
 c:1},

// 155
{p:"¿Qué harías si no hay documentación del sistema?",
 o:["No probar.","Esperar instrucciones.","Usar exploratory testing y hablar con el equipo.","Cerrar historias."],
 c:2},

// 156
{p:"¿Qué tipo de prueba valida que diferentes módulos trabajen juntos?",
 o:["Unitaria.","Integración.","Usabilidad.","Smoke."],
 c:1},

// 157
{p:"¿Qué es una prueba negativa?",
 o:["Una prueba que falla.","Una prueba con datos inválidos o inesperados.","Una prueba automática.","Una prueba de carga."],
 c:1},

// 158
{p:"¿Qué harías si detectas un bug en producción?",
 o:["Ignorarlo.","Reportarlo, analizar impacto y comunicarlo al equipo.","Cerrar el ticket.","Esperar al usuario."],
 c:1},

// 159
{p:"¿Qué aporta un QA al equipo además de encontrar bugs?",
 o:["Nada.","Asegurar calidad, prevenir errores y mejorar procesos.","Solo documentar.","Cerrar tickets."],
 c:1},

// 160
{p:"¿Por qué es importante la comunicación en QA?",
 o:["Para cerrar más bugs.","Para coordinar con el equipo y reducir errores.","Solo para reportar.","No es importante."],
 c:1},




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
