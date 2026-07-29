# Neuro_psych_tasks

Tareas de neurociencia y psicología para experimentos online, implementadas en JavaScript con la librería [jsPsych](https://www.jspsych.org/).

## Tareas

| Carpeta | Tarea | Entrada |
|---|---|---|
| [`CDT/`](CDT/) | Change Detection Task | `CDT/index.html` |
| [`GONOGO/`](GONOGO/) | Go / No-Go | `GONOGO/index.html` |
| [`TMT/`](TMT/) | Trail Making Test (A y B) | `TMT/index.html` |
| [`antisaccades/`](antisaccades/) | Antisacadas con eye tracking por webcam | `antisaccades/antisaccades.js` |

Cada carpeta es autocontenida: incluye su propia copia de jsPsych 6.3.1 en `lib/`, sus estímulos y sus imágenes. Se puede copiar una carpeta sola a un servidor y funciona.

### Tarea externa: STOP-IT

La tercera tarea que usamos, **Stop Signal Task**, no está implementada por nosotros. Usamos la implementación de Verbruggen et al.:

**https://github.com/fredvbrug/STOP-IT**

No la vendoreamos acá para no divergir del upstream. Clonala aparte:

```bash
git clone https://github.com/fredvbrug/STOP-IT.git
```

La versión web está en `STOP-IT/jsPsych_version/`.

## Cómo correr una tarea

Los HTML cargan archivos por `file://` de forma inconsistente según el navegador, así que conviene levantar un servidor local:

```bash
cd CDT          # o GONOGO, o TMT
python3 -m http.server 8000
```

Y abrir http://localhost:8000/ en el navegador.

## Notas por tarea

### CDT

`index.html` alterna entre conjuntos de estímulos comentando y descomentando los `<script>` del `<head>`. Los que están activos por defecto son:

- `CDT_stimuli_test_4_and_6_shuffled.js` (test, set sizes 4 y 6, orden aleatorizado)
- `CDT_stimuli_training_4_and_6.js` (entrenamiento, set sizes 4 y 6)

Los demás archivos `CDT_stimuli_*.js` son conjuntos alternativos (set sizes distintos, con y sin aleatorizar) y quedan disponibles para intercambiar.

### TMT

Implementado como plugin propio de jsPsych (`lib/plugins/jspsych-trail-making-test.js`), con las coordenadas de los nodos definidas en `coordinates.js`. Usa `virtual-chinrest` para estimar tamaño de pantalla y distancia del participante, lo que requiere que el participante tenga una tarjeta de tamaño estándar a mano.

## Dependencias vendoreadas

- **jsPsych 6.3.1** en `*/lib/` (licencia MIT, ver `lib/LICENSE-jspsych.txt`)
- **jspsych-psychophysics 2.3.2** en `GONOGO/lib/plugins/` (ver `GONOGO/lib/LICENSE-jspsych-psychophysics.txt`)
- **svg.js** en `TMT/lib/`, dependencia de `virtual-chinrest`

`jspsych_2.css` es una hoja de estilos propia del proyecto, no parte de la distribución de jsPsych.
