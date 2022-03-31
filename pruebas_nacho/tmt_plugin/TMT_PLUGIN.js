//STYLE: Gray background
document.body.style.backgroundColor = "#BEBEBE";

// URL variables
var urlvar = jsPsych.data.urlVariables();
console.log('Subject id: '  , urlvar.id) 

// TIMELINE 
let timeline = [];

// disable scrolling page
function disableScroll() { 
        // Get the current page scroll position 
        scrollTop = 
        window.pageYOffset || document.documentElement.scrollTop; 
        scrollLeft = 
        window.pageXOffset || document.documentElement.scrollLeft, 

            // if any scroll is attempted, 
            // set this to the previous value 
            window.onscroll = function() { 
                window.scrollTo(scrollLeft, scrollTop); 
            }; 
    } 
// RECORDAR VOLVER A ACTIVAR ESTO !!!!!!!!!!!!!!!!!!!!    
disableScroll();


// images to present
let images = ['card.png', ' tmt_A_example.gif',  'tmt_B_example.gif'] 

//CONSTANTS
const FONT_SIZE_EXPLANATION = 110 
const RADIUS = 18;
const CANVAS_HEIGHT = 750
const CANVAS_WIDTH = 750
const FIXATION_DURATION = 500
const TRIAL_DURATION = 25000
const CANVAS_BACKGROUND_COLOR = "#BEBEBE"

// fixation stimuli
let FIRST_TRIAL = true
let FIX_COLOR = 'blue'

// Results and type of experiment
let name_of_experiment = '"TMT"'
let correct_items_threshold = 12

let platform_url = 'https://neuropruebas.org/'

//////////////////////////////////* Preload *\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\
var preload = {
  type: "preload",
  auto_preload: true,
  images: images,
};
//////////////////////////////////* Full screen *\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\
var full_screen = {
  type: "fullscreen",
  fullscreen_mode: true,
  message: '<h2>Te damos la bienvenida al experimento,</h2>'+' <h2>por favor presioná el botón para ir a pantalla completa </h2>',
  button_label: "Continuar a pantalla completa",
};

//////////////////////////////////*  Welcome *\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\
var welcome_block = {
    data: {
        screen_id: "Bienvenidx"
    },
    type: "survey-html-form",
    preamble: "<h3> Por favor, completá los siguientes datos: </h3> ",
    html: `
          <table>

              <tr>
                <td align="right">Dispositivo de entrada:
                  <select name="dispositivo">
                      <option value="Mouse" >Mouse</option>
                      <option value="padNotebook" > Pad de notebook</option>
                      <option value="otro" >Otro</option>
                  </select>
                </td>
              </tr>
              
              <tr>
                <td align="right">Mano hábil:
                  <select name="mano">
                      <option value="Derecha"> Derecha</option>
                      <option value="Izquierda"> Izquierda </option>
                  </select>
                </td>
              </tr>
              
             <tr>
                <td align="right">¿Dispositivo configurado para mano hábil?
                  <select name="dispositivo-config">
                      <option value="si" >Si</option>
                      <option value="no" > No </option>
                  </select>
                </td>
              </tr>
              
               <tr>
                <td align="right">¿En las últimas 6 horas has consumido alcohol u otras drogas?
                  <select name="alcohol-drogas">
                      <option value="no" > No </option>
                      <option value="si" >Si</option>
                  </select>
                </td>
              </tr>
              
               <tr>
                <td align="right">¿Actualmente estás bajo tratamiento psiquiátrico o neurológico?
                  <select name="tratamiento">
                      <option value="no" > No </option>
                      <option value="si" >Si</option>
                  </select>
                </td>
              </tr>


            
            </table><br>`,
        button_label: "Continuar",
        data: {subject_id: urlvar.id}
        };

//////////////////////////////////* Explanation *\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\

var explanation_train = {
type: 'instructions',
pages: [
        ` 
        <div style='font-size:${FONT_SIZE_EXPLANATION}%;color:black'>  
          <p style='background:white;'>Este experimento consta de dos tipos de ensayos y tendrá un límite de tiempo fijo para resolver cada uno.</p>
          <p>Los ensayos que empiezan con una cruz <b style='color:blue;'>AZUL</b> consisten en una serie de <b>números del 1 al 20</b> rodeados cada uno por un círculo.
          <br>Tu objetivo es unir con un trazo continuo los puntos en orden creciente (ejemplo: 1-2-3-4-5-6, etc)</p>
          <p>Los ensayos que empiezan con una cruz <b style='color:red;'>ROJA</b> consisten en una serie de <b>números del 1 al 10 y letras de la A a la J</b>.
          <br>Tu objetivo es unir con un trazo continuo los puntos de manera alternada (ejemplo: 1-A-2-B-3-C, etc)</p>
          <p style='background:white;'>En ambos casos tenés que evitar que los trazos se toquen.</p>
        </div>` ,
        
        ` <br> <img id="tmt_a" src="tmt_A_example.gif" style="width: 40%"><br>
        <div style='font-size:${FONT_SIZE_EXPLANATION}%;color:black'>
          <p>Los ensayos del primer tipo consisten en una serie de números del 1 al 20 rodeados cada uno por un círculo.</p> 
          <p>Tu objetivo será unir con un trazo continuo los puntos en orden creciente</p>
          <p>Al comenzar cada uno de estos ensayos verás una cruz <b style='color:blue;'>azul</b> en el centro de la pantalla,</p>
          <p>cuando esta desaparezca y veas los círculos deberás buscar el circulo que contiene el "1" ,presionar el botón izquierdo del mouse (o del pad de la notebook) sobre él</p>
          <p>y mantenerlo presionado uniendo los círculos hasta terminar el ensayo .</p> 
          <p>Si usás el pad de la notebook, podés usar las dos manos (una para presionar el botón y otra para moverte)</p>
          <p>No levantes el dedo del botón al menos que haya terminado el ensayo, o que éste haya terminado por superar el tiempo límite.</p>
        </div>`,

        `<br> <img id="tmt_b" src="tmt_B_example.gif" style="width: 35%"><br>
        <div style='font-size:${FONT_SIZE_EXPLANATION}%;color:black'>
          <p>El otro tipo de ensayo comienza con una cruz <b style='color:red;'>roja</b> y consiste en una serie de números del 1 al 10 y letras de la A a la J.</p> 
          <p>Tu objetivo será unir con un trazo continuo los puntos de manera alternada (ejemplo 1-A-2-B-3-C, etc).</p>
          <p>Los ensayos van a aparecer siempre alternadamente.</p>
          <p>Si te das cuenta de que cometiste un error, es muy importante que <b>vuelvas al último círculo por el que pasaste correctamente y retomes la 
          tarea desde ahí.</p>
        </div>`,
        `
        <div style='font-size:${FONT_SIZE_EXPLANATION}%;color:black'>
         <p>Primero se te mostrarán unos ensayos de prueba donde al pasar por encima de los círculos estos cambiarán de color.</p>
          <p style='font-size:100%;color:black'>Este efecto no estará durante
          el experimento pero lo agregamos acá para que quede claro donde se considera que se pasó correctamente por encima de ellos.<br><br>
          ¡Suerte y muchas gracias por participar!<br><br>
          Presioná siguiente para comenzar el entrenamiento.<br>
        </div>`
        ],
show_clickable_nav: true,
show_page_number: true,
button_label_previous: 'Anterior',
button_label_next: 'Siguiente',
page_label: 'página'
}

var explanation_test = {
type: 'instructions',
pages: [
        ` 
        <div style='font-size:${FONT_SIZE_EXPLANATION}%;color:black'>  
          <h3>Ahora comenzaremos con el experimento.</h3>

          <p>Los ensayos van a aparecer siempre alternadamente: cruz azul ➔ cruz roja ➔ cruz azul ➔ cruz roja ➔ etc.</p>
          
          <p>La tarea será la misma pero ahora <b>los círculos NO cambiarán de color al pasar por encima</b>.</p>
          <p><b>Recordá:</b> </p>
          <p>Intentá no pisar tu propio trazo.</p>
          <p>Si te das cuenta de que cometiste un error, <b>volvé al último círculo por el que pasaste correctamente y retomá la 
          tarea desde ahí.</p>
          <p>Si usás el pad de la notebook, podés usar las dos manos (una para presionar el botón y otra para moverte)</p>

          <p>Presioná siguiente para comenzar el experimento.</p>
        </div>
          
          `
        ],
show_clickable_nav: true,
show_page_number: true,
allow_backward: false,
button_label_next: 'Siguiente',
page_label: 'página'
}

let redirect_url = "https://gej1.github.io/final_del_experimento/"


let last_questions_trial = {

  data: {
      screen_id: "Uso del pad, COMENTARIOS y redireccionamiento"
  },
  type: "survey-html-form",
  preamble: ` <h3> Antes de terminar el experimento  </h3>`,
  html: `
        <table>
        
            <tr>
                <td>
                  <b>¿Cómo usaste el pad de notebook?</b>
                </td>
            </tr>
            
            <tr>
                <td>
                  <select name="usoDelPad">
                      <option value="noPad" >No usé pad de notebook, usé un mouse normal</option>
                      <option value="unaMano" >Con una sola mano</option>
                      <option value="dosManos" >Con dos manos</option>
                      <option value="AvecesUnaAvecesDos" >A veces una mano, a veces dos</option>
                  </select>
                </td>
            </tr>
            
            <tr>&nbsp;</tr>
            <tr>
              <td> 
                <b>¿Querés agregar otro comentario?</b> <br>(Ej: dificultades que encontraste, errores, cosas para mejorar, algo que te pasó mientras lo hacías) 
                <br>
                Podés hacerlo acá 👇
              </td>
            </tr>
            
            <tr>
              <td>
                <input type='text' name='comentarioFinal'> 
              </td>
            </tr>  
            
            
            
          </table><br>`,
          
      button_label: "Continuar",
     
      };




var redirect_trial = {
        type: "html-button-response",
        on_load: function() {

          let total_trials = jsPsych.data.get().filter({trial_type: 'trail-making-test', experimental_condition:'test'}).count()

          let correct_trials = jsPsych.data.get().filter({trial_type: 'trail-making-test', experimental_condition:'test'}).filterCustom(function(x){ return x.remaining_items_test <= (total_trials-correct_items_threshold); });  
          // let correct_trials = trials.count()
          console.log('total_trials: ', total_trials)

            var accuracy = Math.round(correct_trials.count() / total_trials * 100); 
            var rt = Math.round(correct_trials.select('rt').sum()/total_trials); //change this if you want only time of correct
            
            var can = document.getElementById('canvas'),
                spanProcent = document.getElementById('procent'),
                c = can.getContext('2d');

                can.width = 200
                can.height = 200

                // c.font = 'italic 40pt Calibri, sans-serif';
                // c.fillText('Hello World!', 150, 150);
            
            var posX = can.width / 2,
                posY = can.height / 2,
                fps = 1000 / 200,
                procent = 0,
                oneProcent = 360 / 100,
                result = oneProcent * accuracy;
            
            c.lineCap = 'round';
            arcMove();
            
            function arcMove(){
                var deegres = 0;
                var acrInterval = setInterval (function() {
                deegres += 1;
                c.clearRect( 0, 0, can.width, can.height );
                procent = deegres / oneProcent;

                spanProcent.innerHTML = procent.toFixed();

                c.beginPath();
                c.arc( posX, posY, 70, (Math.PI/180) * 270, (Math.PI/180) * (270 + 360) );
                c.strokeStyle = '#b1b1b1';
                c.lineWidth = '10';
                c.stroke();

                c.beginPath();
                c.strokeStyle = '#3949AB';
                c.lineWidth = '10';
                c.arc( posX, posY, 70, (Math.PI/180) * 270, (Math.PI/180) * (270 + deegres) );
                c.stroke();
                if( deegres >= result ) clearInterval(acrInterval);
                }, fps);
                
            }

            let can2 = document.getElementById('canvas2')
            ctx = can2.getContext('2d');
            spanProcent2 = document.getElementById('procent2'),
            can2.width = 200
            can2.height = 200

            var posX2 = can2.width / 2,
                posY2 = can2.height / 2,
                fps2 = 1000 / 200,
                procent2 = 0,
                oneProcent2 = 360 / 4000,
                result2 = oneProcent2 * rt;
                console.log(rt)
            
            ctx.lineCap = 'round';
            arcMove2();

            function arcMove2(){
                var deegres2 = 0;
                var acrInterval2 = setInterval (function() {
                deegres2 += 1;
                ctx.clearRect( 0, 0, can2.width, can2.height );
                procent2 = deegres2 / oneProcent2;

                spanProcent2.innerHTML = procent2.toFixed();

                ctx.beginPath();
                ctx.arc( posX, posY, 70, (Math.PI/180) * 270, (Math.PI/180) * (270 + 360) );
                ctx.strokeStyle = '#b1b1b1';
                ctx.lineWidth = '10';
                ctx.stroke();

                ctx.beginPath();
                ctx.strokeStyle = '#3949AB';
                ctx.lineWidth = '10';
                ctx.arc( posX2, posY2, 70, (Math.PI/180) * 270, (Math.PI/180) * (270 + deegres2) );
                ctx.stroke();
                if( deegres2 >= result2 ) clearInterval(acrInterval2);
                }, fps2);
                
            }
            

            },
        stimulus: function() {

          let total_trials = jsPsych.data.get().filter({trial_type: 'trail-making-test', experimental_condition:'test'}).count()
          console.log('total_trials: ', total_trials)
          let correct_trials = jsPsych.data.get().filter({trial_type: 'trail-making-test', experimental_condition:'test'}).filterCustom(function(x){ return x.remaining_items_test <= (total_trials-correct_items_threshold); });  
          console.log('correct_trials: ', correct_trials.count())
            var accuracy = Math.round(correct_trials.count() / total_trials * 100);
            var rt = Math.round(correct_trials.select('rt').mean()); //change this if you want only time of correct

            var accuracy = Math.round(correct_trials.count() / total_trials * 100);
            
            var rt = Math.round(correct_trials.select('rt').sum()/total_trials); //change this if you want only time of correct

            jsPsych.data.addProperties({'mean_rt': rt});
            jsPsych.data.addProperties({'accuracy': accuracy});

            
            
            return `
            <div style= 'display: flex; align-items: center; justify-content: center;'>
                <table>
            <tr>
                <td>
                    <p class= 'responseText' style = 'margin-bottom: 0em; margin-top: 0em;' >Respuestas correctas</p>
            <div class="canvas-wrap">
            <canvas id="canvas" width="300" height="300"></canvas>
            <span id="procent"></span> 
            </div>   
                </td>
            <td>
                 
            <p class= 'responseText' style = 'margin-bottom: 0em; margin-top: 0em;'>Tiempo promedio</p>
            <div class="canvas-wrap">
            <canvas id="canvas2" width="200" height="200"></canvas>
            <span id="procent2">${rt}</span>    
            </div>
            
            </td>
            </tr>
            </table>
            
            </div> 
            <h2>¡Muchas gracias por participar! 👏<h2>
    </div> 
    <h3>Para terminar por favor presiona uno de los siguientes botones para enviar los datos <br> Si además querés compartirlo ¡Nos ayudarías un montón! 😀</h3>`                
            },
        button_html:`<button class="jspsych-btn">%choice%</button>`,
    
        choices:['Compartir en Twitter', 'Compartir en facebook', 'Terminar sin compartir'],

        on_finish: function(data) { 
          if (data.response == 0){ // if any button was pressed, return false
              // redirect_url = `https://twitter.com/intent/tweet?text=Particip%C3%A9+de+los+experimentos+de+%23NeuroPruebas+%40liaa_icc+y+mi+puntaje+en+el+${name_of_experiment}+fue+de+${data.accuracy}%2F100.+Si+quer%C3%A9s+jugar+vos+tambi%C3%A9n%2C+ayudar+a+entender+c%C3%B3mo+funciona+el+cerebro+y+mejorar+el+diagn%C3%B3stico+en+Psiquiatr%C3%ADa+pod%C3%A9s+hacerlo+entrando+a+neuropruebas.org`
              redirect_url = `https://twitter.com/intent/tweet?text=Estamos+de+prueba`
          } else if (data.response == 1){
                redirect_url = "https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fwww.facebook.com%2FLIAA.UBA%2Fposts%2F1127515940926958&amp%3Bsrc=sdkpreparse"
          }
          else{
            redirect_url = 'https://gej1.github.io/final_del_experimento/'
          }

        }
    };


var exit_fullscreen = {
  type: "fullscreen",
  fullscreen_mode: false
};

//////////////////////////////////* virtual chin rest *\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\

let virtual_chin_rest = {
  type: "virtual-chinrest",
  blindspot_reps: 3,
  resize_units: "cm",
  pixels_per_unit: 50,
  item_path: "jspsych-6.3.0/examples/img/card.png",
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
                  Presioná la barra para comenzar.<br><br><br>
  `,
  redo_measurement_button_label:"No es mi distancia aproximada, hagámoslo de nuevo",
  blindspot_done_prompt: `Si, es correcto`,
  blindspot_measurements_prompt: "Mediciones restantes: ",
  viewing_distance_report: `
  Basado en tus respuestas, estás a una distancia de aproximadamente <span id='distance-estimate' style='font-weight: bold;'></span>
  de la pantalla ¿Esto es correcto? <br><br>
  `,
  data:{ 
    'canvas_size': CANVAS_HEIGHT,
    'radius': RADIUS,
    'screenX': screen.width,
    'screenY': screen.height,
    'innerX': window.innerWidth,
    'innerY': window.innerHeight 
  }
};

//////////////////////////////////* trials *\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\

let train_trial = {
  type: "trail-making-test",
  coordinates: jsPsych.timelineVariable('stimulus'),
  radius: RADIUS,
  canvas_size: [CANVAS_HEIGHT, CANVAS_WIDTH],
  canvas_background_color: CANVAS_BACKGROUND_COLOR,
  highlight: true, // para que se pinten al pasar por arriba
  trial_duration: TRIAL_DURATION,
data: {
    'data': jsPsych.timelineVariable('stimulus'),
    'experimental_condition': 'training'
  }
};

let test_trial = {
  type: "trail-making-test",
  coordinates: jsPsych.timelineVariable('stimulus'),
  radius: RADIUS,
  canvas_size: [CANVAS_HEIGHT, CANVAS_WIDTH],
  canvas_background_color: CANVAS_BACKGROUND_COLOR,
  highlight: false, // para que se pinten al pasar por arriba,
  trial_duration: TRIAL_DURATION,
  data: {
    'data': jsPsych.timelineVariable('stimulus'),
    'experimental_condition': 'test'
  }
};


var fixation = { 
      type: 'html-keyboard-response',
      stimulus: function(){
        if(FIRST_TRIAL == true){
          FIX_COLOR = 'blue'
          FIRST_TRIAL = false
          return `<div style="font-size:60px;color:${FIX_COLOR};">+</div>`
        }else{
          if(FIX_COLOR == 'blue'){
          FIX_COLOR = 'red'
          return `<div style="font-size:60px;color:${FIX_COLOR};">+</div>`
        } else {
          FIX_COLOR = 'blue'
          return `<div style="font-size:60px;color:${FIX_COLOR};">+</div>`
        }
        }

      },
      choices: jsPsych.NO_KEYS,
      trial_duration: FIXATION_DURATION,
      data:{'FIX_COLOR': FIX_COLOR}
    }

//////////////////////////////////* prcedures *\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\

var train_procedure = {
  timeline: [fixation,train_trial],
  timeline_variables: train_stimuli,
  repetitions: 1,
  randomize_order: false,
}   

var test_procedure = {
  timeline: [fixation,test_trial],
  timeline_variables: test_stimuli,
  repetitions: 1,
  randomize_order: false
}   

jsPsych.init({
  


  timeline: [
            preload,
            full_screen,
            welcome_block,
            virtual_chin_rest,
            explanation_train,
            train_procedure,
            explanation_test,
            test_procedure,
            last_questions_trial,
            exit_fullscreen,
            redirect_trial,
          ],

// Esto es una opcion para hacer backup de los clicks
on_trial_start: function(trial,data) {
trial_start_time = performance.now()

document.addEventListener('mousedown', (e) => {
    x = e.offsetX;  
    y = e.offsetY;

          //timer for cursor
    let click_time = Math.round(performance.now());

    //start_time was declared at begining of the trial
    let time_in_trial = Math.round(click_time - trial_start_time);

    //cursor time is an array with the time measurement for every [x,y] position relative to the start of the trial
    t = time_in_trial
    console.log('Desde el main: ',  [x,y,t])
    try {
      trial.data.x_y_clicked_position = [x,y,t];
    } catch (error) {
      console.log(error);
    }
}, {once : true}) // el once hace que solo funcione una vez
},


  on_finish: function () {
    // Display data
    // jsPsych.data.displayData();
    
    // GO to URL: 
    location.href = redirect_url


    // first argument is the format, second is the filename.
    // the format can be either 'csv' or 'json'.
    // jsPsych.data.get().localSave('csv','TMT_data.csv');
  },
  //minimum browser size values
  exclusions: {
    min_width: 500,
    min_height: 500,
  },
});