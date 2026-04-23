---
name: Interfaz Institucional EPN y Experiencia de Usuario
description: Aplica la identidad visual de la Escuela Politécnica Nacional y un proceso de validación de UX/UI al crear o modificar interfaces.
---

# Interfaz Institucional EPN y Experiencia de Usuario

## Cuándo usar este skill
Usa este skill cuando vayas a crear, ajustar o revisar componentes de interfaz en una aplicación que deba reflejar la identidad visual de la Escuela Politécnica Nacional.

## Objetivo
Mantener coherencia visual, jerarquía clara, accesibilidad y consistencia táctil en toda la UI, sin mezclar criterios de color, tipografía o espaciado que rompan la identidad institucional.

## Resultado esperado
Este skill debe producir interfaces que:
- respeten la identidad visual EPN en todos sus componentes,
- sean consistentes entre pantallas y estados,
- mantengan accesibilidad visual y táctil,
- usen decisiones de color y jerarquía de forma intencional,
- y se puedan verificar con una checklist concreta antes de cerrar el cambio.

## Reglas obligatorias de diseño

### Paleta institucional
- Azul Institucional `#003366`: color primario para headers, botones de acción principal y textos destacados.
- Oro EPN `#FFCC00`: acentos, iconos decorativos, estados de advertencia y botones secundarios.
- Rojo EPN `#CC0000`: solo para errores, validaciones fallidas, alertas críticas y acciones destructivas.
- Fondo Neutro `#F8F9FA`: fondo base de pantallas y contenedores principales.
- Texto principal: gris oscuro casi negro `#1A1A1A`.

### Consistencia visual
- Todos los botones deben mantener el mismo radio visual, idealmente entre 10 px y 12 px.
- El padding debe priorizar legibilidad y toque cómodo en móvil.
- Mantén espaciados consistentes entre título, contenido, validaciones y acciones.

### Jerarquía de color
- No mezcles Rojo y Oro dentro del mismo contenedor de mensaje.
- Rojo significa detención, error o riesgo.
- Oro significa advertencia, atención o estado informativo destacado.

### Tipografía
- Usa fuentes Sans Serif.
- Títulos en Azul EPN y peso bold.
- El cuerpo de texto debe usar `#1A1A1A` sobre fondo neutro.
- Evita usar colores institucionales en textos largos si reducen contraste.

### Accesibilidad y responsive
- Verifica contraste WCAG en textos sobre fondos claros.
- Asegura que controles táctiles sean suficientemente grandes en móvil.
- Conserva la relación de aspecto del logo institucional en cualquier tamaño.
- Evita distorsión, estiramiento o recortes del logo.

## Proceso de trabajo
1. Inspecciona la pantalla o componente que vas a modificar.
2. Identifica colores, tipografía, botones, tarjetas, inputs, alertas y uso del logo.
3. Mapea cada elemento a la paleta EPN y corrige inconsistencias.
4. Revisa contraste, jerarquía y estados de error o advertencia.
5. Verifica que todos los controles mantengan una experiencia táctil consistente.
6. Si hay imágenes o logo institucional, confirma proporción correcta y escalado responsivo.
7. Ejecuta pruebas visuales o inspección manual si el contexto lo permite.
8. Si el componente reutiliza validación o formularios, comprueba que los estados de error no rompan la jerarquía visual.
9. Si hay navegación o acciones críticas, confirma que el color refuerza la intención del flujo.

## Decisiones de implementación
- Si una acción guía al usuario a avanzar o guardar, usa Azul Institucional.
- Si una acción es secundaria o decorativa, usa Oro EPN con moderación.
- Si una acción elimina, invalida o detiene el flujo, usa Rojo EPN.
- Si el fondo es claro, evita textos en amarillo puro sin contorno o contraste suficiente.
- Si un contenedor comunica error, no mezcles ese mensaje con colores de advertencia.

## Checklist de validación UI
- La pantalla usa `#F8F9FA` o una variante coherente como fondo principal.
- Los títulos destacan en Azul EPN y bold.
- Los textos largos mantienen alto contraste con el fondo.
- Los botones comparten radio y padding consistentes.
- Los mensajes de error usan Rojo EPN de forma exclusiva.
- Las advertencias usan Oro EPN de forma exclusiva.
- El logo mantiene proporción y nitidez.
- La interfaz se ve bien en móvil y no rompe en tamaños pequeños.

## Qué debes entregar
Cuando uses este skill, devuelve normalmente:
- un resumen breve de los cambios visuales aplicados,
- los componentes o pantallas afectadas,
- cualquier riesgo de accesibilidad o contraste detectado,
- y una nota corta de verificación si hubo validación manual o lint.

## Ejemplos de uso
- Diseña esta pantalla respetando la identidad institucional EPN.
- Revisa este formulario y corrige color, contraste y jerarquía.
- Ajusta estos botones para que sigan la guía visual EPN.
- Valida si este logo mantiene proporción y legibilidad en móvil.

## Criterio de finalización
Considera la tarea completa solo cuando la interfaz conserve identidad institucional EPN, accesibilidad visual y consistencia de interacción en toda la pantalla o flujo modificado.
