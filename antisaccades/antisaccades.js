// jsPsych 7.3

const getRandomIntInclusive = (min, max) => {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1) + min);
}
const getRandomBoolean = () => {
  return Math.random() < 0.5;
}

const displayMsg = (msg, ms) => {
  return {
    type: jsPsychHtmlKeyboardResponse,
    stimulus: msg,
    choices: "NO_KEYS",
    trial_duration: ms,
  }
}

const jsPsych = initJsPsych({
  on_finish: function () {
    //jsPsych.data.get().localSave('csv', 'antisaccades.csv');
    location.href = "https://liaa.dc.uba.ar/";
  },
  extensions: [{ type: jsPsychExtensionWebgazer }],
});

const saccade = ({ anti, isTutorial }) => {
  const showVisualCueAtLeft = getRandomBoolean();
  const durations = {
    interTrial: 925, // 925
    fixation: getRandomIntInclusive(900, 1500), //getRandomIntInclusive(900, 1500)
    intraTrial: 200, // 75 Para mi es muy corto
    visualCue: 150, // 150  El tiempo en el que aparece la cue dentro de una de las cajitas
    responseAwait: 650, // 650
    get total() {
      return this.responseEnd;
    },
    get itiEnd() { // 925
      return this.interTrial;
    },
    get fixEnd() { // 925 +  getRandomIntInclusive(900, 1500)
      return this.itiEnd + this.fixation;
    },
    get intraEnd() { //  925 +  getRandomIntInclusive(900, 1500) + 200
      return this.fixEnd + this.intraTrial;
    },
    get visualEnd() { // 925 +  getRandomIntInclusive(900, 1500) + 200 + 150
      return this.intraEnd + this.visualCue;
    },
    get responseEnd() { //   925 +  getRandomIntInclusive(900, 1500) + 200 + 150 + 650
      return this.visualEnd + this.responseAwait;
    },
  }

  const fixationMarker = {
    obj_type: 'manual',
    drawFunc: (stim, canvas, ctx, elapsedTime, sumOfStep) => {
      // cx = canvas' center
      // const denominator =  2.2 // No entiendo por que no lo muestra en la mitad usando 2.
      const denominator = 2 // No entiendo por que no lo muestra en la mitad usando 2.

      const cx = canvas.width / denominator;
      console.log("cx:", cx)
      const cy = canvas.height / denominator;
      console.log("cy:", cy)

      ctx.beginPath();
      ctx.lineWidth = 6;
      const size = 15 // tamaño 
      if (anti) {
        ctx.moveTo(cx - size, cy - size);
        ctx.lineTo(cx + size, cy + size);
        ctx.moveTo(cx - size, cy + size);
        ctx.lineTo(cx + size, cy - size);
      } else {
        ctx.arc(cx, cy, size, 0, 2 * Math.PI, false);
      }
      ctx.stroke();
    }
  }
  const placeholder = { //son las cajitas, pero ojo cuando cambie el color tambien cambio el color del circulo que queda en el medio como cue
    obj_type: 'rect',
    origin_center: true,
    line_color: 'black',
    width: 45,
    height: 45,
    startY: 0,
  }
  const visualCue = { // Es el circulo que aparece dentro de alguna de las dos cajitas de los costados
    obj_type: 'circle',
    origin_center: true,
    fill_color: 'black',
    radius: 20,
    startY: 0,
  }
  // This already coincides with the positions in which the calibration points
  // are shown but ideally the regions of interest should be abstracted somehow
  // so that these distances do not have to be redefined.
  // Check `interestRegionsXs` object at `src/rastoc-jspsych/index.js` for more
  // info.
  const delta = () => Math.round(2 * window.innerWidth / 6);
  return {
    type: jsPsychPsychophysics,
    background_color: '#d3d3d3',
    stimuli: [

      { // se presenta el circulo o la cruz dependiendo del tipo de trial
        show_start_time: durations.itiEnd,
        show_end_time: durations.fixEnd,
        ...fixationMarker
      },

      {
        show_start_time: durations.fixEnd,
        show_end_time: durations.intraEnd,
        obj_type: 'rect',
        line_width: 4,
        width: 30, // of the rectangle
        height: 30,
        line_color: '#000000',
        // fill_color: '#000000'
      },

      {
        // left placeholder
        show_start_time: durations.itiEnd,
        show_end_time: durations.fixEnd,
        ...placeholder,
        get startX() {
          return - delta();
        },
      }, {
        // left placeholder
        show_start_time: durations.intraEnd,
        show_end_time: durations.responseEnd,
        ...placeholder,
        get startX() {
          return - delta();
        },
      }, {
        // right placeholder
        show_start_time: durations.itiEnd,
        show_end_time: durations.fixEnd,
        ...placeholder,
        get startX() {
          return delta();
        },
      }, {
        // right placeholder
        show_start_time: durations.intraEnd,
        show_end_time: durations.responseEnd,
        ...placeholder,
        get startX() {
          return delta();
        },
      }, {
        show_start_time: durations.intraEnd,
        show_end_time: durations.visualEnd,
        ...visualCue,
        get startX() {
          return (showVisualCueAtLeft ? -1 : 1) * delta();
        },
      }],
    response_ends_trial: false,
    trial_duration: durations.total,
    on_start() {
      document.body.style.cursor = "none";
    },
    extensions: [{ type: jsPsychExtensionWebgazer, params: { targets: [] } }],
    on_finish(data) {
      document.body.style.cursor = "auto";
      data.isSaccadeExperiment = true;
      data.typeOfSaccade = anti ? 'antisaccade' : 'prosaccade';
      data.isTutorial = isTutorial;

      data.cueShownAtLeft = showVisualCueAtLeft;

      data.itiEnd = durations.itiEnd;
      data.fixEnd = durations.fixEnd;
      data.intraEnd = durations.intraEnd;
      data.visualEnd = durations.visualEnd;
      data.responseEnd = durations.responseEnd;

      // viewport dimensions to check if the size of the screen changed since
      // last calibration
      data.viewportWidth = window.innerWidth;
      data.viewportHeight = window.innerHeight;

      data.systemIsStillCalibrated = rastoc.isCorrectlyCalibrated;
    },
  }
};

const REPETITIONS_PER_BLOCK = 20;
const nSaccades = (options) => {
  options.n = options.n || REPETITIONS_PER_BLOCK;
  options.isTutorial = options.isTutorial === undefined
    ? false
    : options.isTutorial;

  let saccades = [];
  for (let i = 0; i < options.n; ++i) {
    saccades.push(saccade({
      anti: options.anti,
      isTutorial: options.isTutorial,
    }));
  }
  return saccades
};

const htmlCross = `<span style="font-size:48px;"><b>&#10799;</b></span>`;
const htmlCircle = `<span style="font-size:28px;"><b>&#9711;</b></span>`;

const proReminder = `${htmlCircle} = mirar en la MISMA dirección`;
const antiReminder = `${htmlCross} = mirar en la dirección OPUESTA`;

const saccadesBlocksPair = (options) => {
  options = options || {};
  return {
    timeline: [
      rastocJSPsych.ensureCalibration({
        performValidation: true,
        forceCalibration: options.forceCalibration,
        maxRetries: 1,
      }),
      displayMsg(`
          <h3>Bloque de prosacada</h3>
          <p>${proReminder}<p>
          ${prosaccadeGifInstructions}
        `, 3000),
      ...nSaccades({ anti: false, n: options.n, isTutorial: options.isTutorial }),
      rastocJSPsych.ensureCalibration({
        performValidation: true,
        maxRetries: 1,
      }),
      displayMsg(`
          <h3>Bloque de antisacadas</h3>
          <p>${antiReminder}<p>
          ${antisaccadeGifInstructions}
        `, 3000),
      ...nSaccades({ anti: true, n: options.n, isTutorial: options.isTutorial }),
    ]
  }
}

const gifInstructionsCSS = `
    <style>
      .gif-instruction {
        border: 2px solid black;
        padding-right: 10px;
        padding-left: 10px;
        margin-bottom: 10px;
      }
      .gif-instruction > img {
        width: 70%;
        height: auto;
        display: block;
        margin-left: auto;
        margin-right: auto;
        border: 1px solid black;
      }
    </style>
  `;
const prosaccadeGifInstructions = `
    ${gifInstructionsCSS}
    <div class="gif-instruction">
      <h4>Prosacada</h4>
      <img src="prosaccade.gif" alt="prosaccade instructions" /> 
      <p>Mirar hacia el mismo lado</p>
    </div>
  `;
const antisaccadeGifInstructions = `
    ${gifInstructionsCSS}
    <div class="gif-instruction">
      <h4>Antisacada</h4>
      <img src="antisaccade.gif" alt="antisaccade instructions" /> 
      <p>Mirar hacia el lado contrario</p>
    </div>
  `;

const tutorial = () => {
  let retry = false;
  const retryChoices = {
    html: `
        <div style="left: calc(50% - 400px); width:800px;">
          <p>
            Ahí terminamos el tutorial. Querés hacerlo de vuelta?
          </p>
        </div>`,
    yes: "sí, quiero hacer nuevamente el tutorial",
    no: "no, ya quedó claro",
    get choices() {
      return [this.yes, this.no];
    },
    check(r) {
      return this.yes === this.choices[r]
    },
  };
  return {
    timeline: [
      {
        type: jsPsychHtmlButtonResponse,
        stimulus: `
        <div style="left: calc(50% - 400px); width:800px;">
          <h2>Tutorial</h2>
          <p>
            A lo largo de este experimento vas a realizar muchas repeticiones de
            tareas de prosacadas y antisacadas. Cada una de estas repeticiones
            dura menos de tres segundos. En cada una va a aparecer un estímulo
            central y luego uno lateral. Cada vez que aparezca el estímulo
            central, fijá la mirada en él hasta que desaparezca.
          </p>
        </div>`,
        choices: ["continuar"],
      }, {
        type: jsPsychHtmlButtonResponse,
        stimulus: `
        <div style="left: calc(50% - 400px); width:800px;">
          <h2>Tutorial</h2>
          <h3>Prosacadas</h3>
          <p>
            En la tarea de prosacada tenés que mirar en la MISMA dirección en la 
            cual aparezca el estímulo lateral. Cuando el estímulo central sea un
            círculo (${htmlCircle}), estamos ante una tarea de prosacadas.
          </p>
          ${prosaccadeGifInstructions}
        </div>`,
        choices: ["continuar"],
      }, {
        type: jsPsychHtmlButtonResponse,
        stimulus: `
        <div style="left: calc(50% - 400px); width:800px;">
          <h2>Tutorial</h2>
          <h3>Antisacadas</h3>
          <p>
            En cambio, en la tarea de antisacadas tenés que mirar en la dirección
            OPUESTA en la cual aparece el estímulo lateral. Para estas tareas el
            estímulo central va ser una cruz (${htmlCross}).
          </p>
          ${antisaccadeGifInstructions}
        </div>`,
        choices: ["continuar"],
      }, {
        type: jsPsychHtmlButtonResponse,
        stimulus: `
        <div style="left: calc(50% - 400px); width:800px;">
          <h2>Tutorial</h2>
          <h3>Calibración y validación</h3>
          <p>
            El sistema en cuestión requiere ser inicialmente calibrado para
            poder estimar la mirada. Además, cada vez que detectemos demasiado
            movimiento procederemos a recalibrar. Tené en cuenta que <b>rotar
            la cabeza también cuenta como movimiento</b>. Idealmente durante
            los experimentos tendrías que estar <b>moviendo únicamente tus
            ojos</b>.
          </p>
        </div>`,
        choices: ["continuar"],
      }, {
        type: jsPsychHtmlButtonResponse,
        stimulus: `
        <div style="left: calc(50% - 400px); width:800px;">
          <h2>Tutorial</h2>
          <h3>Calibración y validación</h3>
          <p>
            La calibración consiste en fijar la mirada en <b>círculos</b> que van
            a aparecer en la pantalla.
            <br>
            Cada vez que aparezca uno tenés que
          </p>
          <ol>
            <li>fijar la mirada en él</li>
            <li>esperar que cambie de color mientras seguís mirándolo</li>
            <li>apenas cambie de color el estímulo, presionar la <b>barra de
            espacio</b></li>
          </ol>
          <p>
            Luego de cada calibración va a haber otra ronda de estímulos de
            validación. Con estos vamos a estar verificando los resultados de tu
            calibración anterior. Tenés que hacer lo mismo: fijar la mirada,
            esperar que cambie de color y presionar la barra de espacio.
          </p>
        </div>`,
        choices: ["continuar"],
      }, {
        type: jsPsychHtmlButtonResponse,
        stimulus: `
        <div style="left: calc(50% - 400px); width:800px;">
          <p>
            Así que acordate
            <ul>
              <li>prosacada = ${proReminder}</li>
              <li>antisacada = ${antiReminder}</li>
              <li>para calibrar y validar, fijá la mirada en el círculo y
              presioná la barra de espacio</li>
            </ul>
            <p>
              A continuación toca calibrar el sistema y realizar una serie de
              repeticiones de prueba de ambas tareas.
            </p>
          </p>
        </div>`,
        choices: ["continuar"],
      },
      saccadesBlocksPair({
        n: 10,
        forceCalibration: true,
        isTutorial: true,
      }),
      {
        type: jsPsychHtmlButtonResponse,
        stimulus: retryChoices.html,
        choices: retryChoices.choices,
        on_finish(data) {
          retry = retryChoices.check(data.response);
        },
      }],
    loop_function() {
      return retry;
    }
  };
};

const pause = () => {
  return {
    type: jsPsychHtmlButtonResponse,
    stimulus: `
      <h3>descanso</h3>
      <p>
        Tomate unos segundos para descansar los ojos y cuando estés listx hacé
        click en <i>continuar</i>.
      </p>
      `,
    choices: ["continuar"],
  }
}

let breakEarlier = false;
const earlyFinish = {
  html: `
      <div style="left: calc(50% - 400px); width:800px;">
        <p>
          Ahí llegamos a la mitad del experimento. <br>
          Si todavía estás con energías hacemos una segunda ronda y si no podés
          cortar acá.
        </p>
      </div>`,
  yes: "cortar ahora",
  no: "seguir con otra ronda",
  get choices() {
    return [this.yes, this.no];
  },
  check(r) {
    return this.yes === this.choices[r]
  },
};
jsPsych.run([
  {
    type: jsPsychHtmlButtonResponse,
    stimulus: `
      <div style="left: calc(50% - 400px); width:800px;">
        <h2>Intro</h2>
        <p>
          Bienvenidx a este experimento de eye tracking.
        </p>
    
        <p>
          Utilizando tu cámara web, vamos a intentar estimar dónde estás mirando
          en la pantalla. El experimento va durar aproximadamente 25 minutos.
          Incluye una pequeña introducción, un tutorial de unos 5 minutos y luego
          dos bloques de unos 10 minutos. Al final del primer bloque vas a tener la
          opción de cortar tempranamente. A lo largo del experimento también van a
          haber pausas para que puedas descansar la mirada.
          <br>
          El sistema que armamos es muy vulnerable a movimientos de cabeza, por lo 
          que es importante que te sientes cómodx.
        </p>
      </div>
      `,
    choices: ["continuar"],
  },
  {
    type: jsPsychSurveyHtmlForm,
    button_label: 'continuar',
    html: `
      <div style="left: calc(50% - 400px); width:800px;">
        <h2>Intro</h2>
        <p>
          Para arrancar te pedimos este par de datos tuyos y de tu compu.
        </p>
        <ul>
          <li>
            Vas a estar usando anteojos ahora durante el experimento? (si usás no
            es necesario que te los saques)<br>
  
            <label for="no-anteojos-input">No</label>
            <input
              type="radio"
              name="anteojos"
              id="no-anteojos-input"
              value="no"
              checked
            >
            &nbsp;
  
            <label for="anteojos-input">Sí</label>
            <input
              type="radio"
              name="anteojos"
              id="anteojos-input"
              value="si"
            >
            &nbsp;
  
            <label for="lentes-de-contacto-input">Voy a usar lentes de contacto</label>
            <input
              type="radio"
              name="anteojos"
              id="lentes-de-contacto-input"
              value="contacto"
            >
          </li>
          <li>
            Qué edad tenés?
  
            <input
              type="number"
              name="age"
              id="age-input"
            >
          </li>
          <li>
            Cuál es tu mano hábil?
  
            <input
              type="text"
              name="hand"
              id="hand-input"
            >
          </li>
          <li>
            Qué datos de hardware sabés de tu compu? Este campo es informal y
            opcional pero cualquier dato sirve: notebook o compu de escritorio?
            cuánto RAM tenés? tenés placa de video externa? qué CPU? tu cámara web
            es de la notebook o la tenés aparte? dónde está localizada (a un
            costado, arriba del monitor, abajo del monitor)?<br>
  
            <input
              type="text"
              name="hardware"
              id="hardware-input"
              size="80"
            >
          </li>
        </ul>
      </div>
      `,
  },
  {
    type: jsPsychHtmlButtonResponse,
    stimulus: `
      <div style="left: calc(50% - 400px); width:800px;">
        <h2>Intro</h2>
        <p>
          En la próxima pantalla vamos a activar tu cámara web. Asegurate de
          tenerla correctamente enchufada y de otorgar los permisos cuando te 
          sean solicitados.
        </p>
      </div>
      `,
    choices: ["continuar"],
  },
  {
    type: jsPsychVirtualChinrest,
    item_path: "card.png",
    adjustment_prompt: `<div style="text-align: left;"> 
                        <p>Hacé click y deslizá la esquina inferior izquierda de la imagen  hasta que coincida con el tamaño de una tarjeta que tengas apoyada sobre la pantalla.</p> 
                        <p>Podés usar una tarjeta de crédito, débito o la SUBE, cualquiera que tenga tamaño estándar (8,5 x 5.4 centímetros).</p>
                        <p>Esto nos sirve para saber el tamaño de tu pantalla y mostrarte el experimento de forma adecuada.</p>
                        </div>`,
    adjustment_button_prompt: "Presioná acá cuando la imagen sea del tamaño correcto",
    blindspot_prompt: ` 
                                      Ahora vamos a evaluar cual es la distancia a la que te encontrás del monitor. Por favor colocá tu mano izquierda sobre la barra y
                                      cubrí tu ojo derecho con tu mano derecha. Utilizando tu ojo izquierdo enfocá en el cuadrado negro y mantené tu foco en el cuadrado.
                                      La pelotita roja va a desaparecer de tu vista en un dado momomento mientras se mueve de derecha a izquierda. Presioná la barra lo 
                                      más rápidamente posible ni bien dejes de verla.
                                      Presioná la barra para comenzar.<br><br><br>`,
    redo_measurement_button_label: "No es mi distancia aproximada, hagámoslo de nuevo",
    blindspot_done_prompt: `Si, es correcto`,
    blindspot_measurements_prompt: "Mediciones restantes: ",
    viewing_distance_report: `Basado en tus respuestas, estás a una distancia de aproximadamente <span id='distance-estimate' style='font-weight: bold;'></span>
                      de la pantalla ¿Esto es correcto? <br><br>`,
  },
  {
    type: jsPsychHtmlButtonResponse,
    stimulus: `
      <div style="left: calc(50% - 400px); width:800px;">
        <h2>Intro</h2>
        <p>
          En la próxima pantalla vamos a activar tu cámara web. Asegurate de
          tenerla correctamente enchufada y de otorgar los permisos cuando te 
          sean solicitados.
        </p>
      </div>
      `,
    choices: ["continuar"],
  },
  {
    type: jsPsychPreload,
    images: ['antisaccade.gif', 'prosaccade.gif'],
  }, {
    type: rastocJSPsych.EventsTrackingStart
  }, {
    type: jsPsychWebgazerInitCamera,
    instructions: `
      <div style="left: calc(50% - 400px); width:800px;">
        <p>
          Corregí la posición de la webcam para que se alinie con tus ojos y estos
          queden bien enfocados. Tu cabeza debería quedar en el centro del
          recuadro que aparece acá arriba.
          <br>
          Itentá que tus ojos se distingan correctamente. Si tenés luces atrás
          tuyo probá apagarlas.
        </p>
        <p>
          Cuando el recuadro se pinte de verde podés hacer click en
          <i>"continuar"</i>.
        </p>
      </div>
      `,
    button_text: "continuar"
  }, {
    type: jsPsychFullscreen,
    message: `
      <div style="left: calc(50% - 400px); width:800px;">
        <h2>Intro</h2>
        <p>
          Para evitar distracciones te pedimos también que en la medida de lo
          posible durante la duración del experimento cierres aplicaciones que
          generen notificaciones y pongas el teléfono en modo no molestar.
          <br>
          Además vamos a cambiar a pantalla completa.
        </p>
      </div>`,
    button_label: "continuar"
  },
  tutorial(),
  {
    type: jsPsychHtmlButtonResponse,
    stimulus: `
      <div style="left: calc(50% - 400px); width:800px;">
        <p>
          Ahora arrancan las tareas reales. Presioná "comenzar" cuando estés
          listx.
        </p>
      </div>
      `,
    choices: ["comenzar"],
  },
  saccadesBlocksPair(),
  saccadesBlocksPair(),
  pause(),
  saccadesBlocksPair(),
  saccadesBlocksPair(),
  {
    type: jsPsychHtmlButtonResponse,
    stimulus: earlyFinish.html,
    choices: earlyFinish.choices,
    on_finish(data) {
      breakEarlier = earlyFinish.check(data.response);
    },
  },
  {
    conditional_function() {
      return !breakEarlier;
    },
    timeline: [
      displayMsg("Seguimos entonces :)", 2000),
      saccadesBlocksPair(),
      saccadesBlocksPair(),
      pause(),
      saccadesBlocksPair(),
      saccadesBlocksPair(),
    ],
  },
  {
    type: jsPsychHtmlButtonResponse,
    stimulus: `
      <p>
        Fin del experimento. Presioná <i>finalizar</i> y esperá unos segundos.
        <br>
        Muchas gracias por participar c:
      </p>
      `,
    choices: ["finalizar"],
  },
  { type: rastocJSPsych.EventsTrackingStop },
])