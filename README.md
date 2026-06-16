# Implementación de Micro-frontends con Estrategias de Runtime Compartido y No Compartido

En un sistema de banca digital, el equipo de desarrollo ha decidido adoptar una arquitectura de micro-frontends para mejorar la escalabilidad y modularidad de la aplicación. Necesitas implementar dos estrategias de runtime: una compartida y otra no compartida. La estrategia compartida debe permitir la reutilización de componentes y servicios, mientras que la no compartida debe asegurar que cada frontend opere de manera independiente. El objetivo es evaluar la eficiencia y modularidad de ambas estrategias en un contexto de banca digital.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Micro-frontends |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 4-6 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Obtener el proyecto base funcional enviando el Código Base a un asistente de IA, que lo analizará, corregirá errores y generará un ZIP listo para usar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Asegúrate de tener instalado para ejecutar el proyecto: Node.js 18+, npm, VS Code o similar.
- Copia todo el contenido del campo **Código Base** de este reto — incluyendo el texto de instrucciones que aparece al inicio.
- Abre un asistente de IA (Claude en claude.ai, ChatGPT o Gemini — se recomienda Claude), pega el contenido copiado en el chat y envíalo.
- El asistente analizará los archivos, corregirá errores y generará un archivo ZIP descargable. Descárgalo y extráelo en la carpeta donde quieras trabajar.
- Ejecuta `npm install && npm run build` (o `npm start`). Si no hay errores, estás listo.

**Entregable:** El proyecto compila/arranca sin errores.

<details>
<summary>Pistas de conocimiento</summary>

- Copia el Código Base completo incluyendo el texto de instrucciones al inicio — esas instrucciones le indican al asistente exactamente qué hacer con los archivos.
- Si el asistente no genera el ZIP automáticamente al terminar el análisis, escríbele: "genera el ZIP ahora".
- Si el proyecto tiene errores al arrancar, comparte el mensaje de error con el mismo asistente para que lo corrija.

</details>

### Fase 1: Estrategia de Runtime Compartido

**Objetivo:** Implementar una estrategia de runtime compartido que permita la reutilización de componentes y servicios entre diferentes micro-frontends.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Identifica los componentes y servicios que pueden ser reutilizados.
- Diseña una arquitectura que permita compartir estos recursos entre los micro-frontends.
- Implementa la estrategia de runtime compartido.

**Entregable:** Un sistema que implementa la estrategia de runtime compartido y permite la reutilización de componentes y servicios.

<details>
<summary>Pistas de conocimiento</summary>

- Considera los beneficios y desventajas de compartir recursos en tiempo de ejecución.
- Piensa en cómo manejar las dependencias y versiones de los componentes compartidos.

</details>

### Fase 2: Estrategia de Runtime No Compartido

**Objetivo:** Implementar una estrategia de runtime no compartido que asegure que cada micro-frontend opere de manera independiente.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Diseña una arquitectura que permita a cada micro-frontend operar de manera independiente.
- Implementa la estrategia de runtime no compartido.

**Entregable:** Un sistema que implementa la estrategia de runtime no compartido y asegura que cada micro-frontend opere de manera independiente.

<details>
<summary>Pistas de conocimiento</summary>

- Considera los beneficios y desventajas de operar de manera independiente.
- Piensa en cómo manejar las interacciones entre micro-frontends si es necesario.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué es una estrategia de runtime compartido y cómo difiere de una no compartido?
- **paraQueSirve**: ¿Para qué sirve implementar una estrategia de runtime compartido en un sistema de banca digital?
- **comoSeUsa**: ¿Cómo se usa una estrategia de runtime compartido para reutilizar componentes y servicios?
- **queDecisionesImplica**: ¿Qué decisiones implica implementar una estrategia de runtime compartido frente a una no compartido?

## Criterios de Evaluacion

- Implementación de una estrategia de runtime compartido que permite la reutilización de componentes y servicios.
- Implementación de una estrategia de runtime no compartido que asegura la independencia de los micro-frontends.
- Justificación de las decisiones tomadas al elegir entre estrategias de runtime compartido y no compartido.

---

*Reto generado automaticamente por Challenge Generator - Pragma*
