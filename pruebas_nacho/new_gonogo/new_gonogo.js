//Change in styles
document.body.style.backgroundColor = "#BEBEBE";

// SAVE dimensions
jsPsych.data.addProperties({'screenX': screen.width});
jsPsych.data.addProperties({'screenY': screen.height});
jsPsych.data.addProperties({'innerX': window.innerWidth});
jsPsych.data.addProperties({'innerY': window.innerHeight});

// Images to be preloaded: Be careful in cognition.run, because the platform preload the images automaticallly
circle_images = ['jsPsych/examples/img/blue.png','jsPsych/examples/img/orange.png']

// // the "auto_preload: true" setting tells the plugin to automatically find
// // stimuli to preload based the main experiment timeline (used in jsPsych.init)
var preload_imagenes = {
  type: "preload",
  auto_preload: true,
  images: circle_images,
};

// URL variables
var urlvar = jsPsych.data.urlVariables();
console.log('Subject id: '  , urlvar.id) 

var timeline = [];

// //Parameters 
// const FIXATION_STARTS_TRAIN = 150*2 // duration of cross = TRIAL_DURATION_TRAIN - FIXATION_STARTS_TRAIN
// const CIRCLE_DURATION_TRAIN = 150*2 // circle presentation duration 
// const TRIAL_DURATION_TRAIN = 600*2 
// const TRAINING_PROCEDURE_REPS = 3 // The final number of trials =  TRAIN_PROCEDURE_TRAINING_REPS * training_stimuli.length

// const FIXATION_STARTS_TEST = 150 // duration of cross = TRIAL_DURATION_TRAIN - FIXATION_STARTS_TRAIN
// const CIRCLE_DURATION_TEST = 150 // circle presentation duration
// const TRIAL_DURATION_TEST = 600 
// const TEST_PROCEDURE_REPS = 15 // The final number of trials =  TEST_PROCEDURE_TESTS_REPS * test_stimuli.length

// const STIMULUS_HEIGHT = 150
// const STIMULUS_WIDTH = 150


//Parameters  
const FIXATION_STARTS_TRAIN = 200*2 // duration of cross = TRIAL_DURATION_TRAIN - FIXATION_STARTS_TRAIN
const CIRCLE_DURATION_TRAIN = 200*2 // circle presentation duration 
const TRIAL_DURATION_TRAIN = 500*2 
const TRAINING_PROCEDURE_REPS = 3 // The final number of trials =  TRAIN_PROCEDURE_TRAINING_REPS * training_stimuli.length

const FIXATION_STARTS_TEST = 200 // duration of cross = TRIAL_DURATION_TRAIN - FIXATION_STARTS_TRAIN
const CIRCLE_DURATION_TEST = 200 // circle presentation duration
const TRIAL_DURATION_TEST = 500 
const TEST_PROCEDURE_REPS = 15 // The final number of trials =  TEST_PROCEDURE_TESTS_REPS * test_stimuli.length

const STIMULUS_HEIGHT = 150
const STIMULUS_WIDTH = 150


// full screen trial 

var fullscreen_trial = {
  type: 'fullscreen',
  fullscreen_mode: true,
  message: '<h2>Te damos la bienvenida al experimento,</h2>'+' <h2>por favor presioná el botón para ir a pantalla completa </h2>',
  button_label: 'Pantalla completa'
}


// Welcome
var welcome_block = {
        data: {
            screen_id: "Bienvenidx"
        },
        type: "survey-html-form",
        preamble: "<h3> Por favor, completá los siguientes datos: </h3> ",
        html: 
            `<table>
                <tr>
                <td align="right">Edad:</td>    
                <td align="left"><input name="age" type="number" required="" /></td>
                </tr>
                <td align="right">E-mail:</td>
                    <td align="left"><input name="mail" type="email" required="" /></td>
                </tr>
            </table><br>`,
            button_label: "Continuar",
            data: {'subject_id': urlvar.id}
      };

/* define instructions trial */

// Instructions trial at begining of the experiment
var start_instructions = {
type: "html-keyboard-response",
stimulus: "<p> En el siguiente experimento, un círculo va a aparecer " +
  "en el centro de la pantalla.</p><p>Si el círculo es <strong>azul</strong>, " +
  "presioná la barra espaciadora lo más rápido que puedas.</p>" +
  "<p>Si el círculo es <strong>naranja</strong>, no presiones ninguna tecla " +
  "<div style='width: 700px;'>"+
  "<div style='float: left;'><img src='jsPsych/examples/img/blue.png'></img>" +
  "<p class='small'><strong>✅ Presioná la barra </strong></p></div>" +
  "<div class='float: right;'><img src='jsPsych/examples/img/orange.png'></img>" +
  "<p class='small'><strong>❌ No presiones nada</strong></p></div>" +
  "</div>"+
  "<p><strong>Coloquá tu dedo sobre la barra y cuando lo desees presionala para comenzar.</strong></p>",
post_trial_gap: 1000
};

// Instructions trials
var instructions_training = {
type: "html-keyboard-response",
stimulus: "<h1> Primero vamos a tener unos ensayos de prueba</h1>" +
  "<h2><strong>Colocá tu dedo sobre la barra y cuando lo desees presionala para comenzar el entrenamiento.</h2></p>",
post_trial_gap: 2000
};

// Instructions before the real data collection begins
var instructions_test_begin = {
type: "html-keyboard-response",
stimulus: "<h1> A continuación comenzará el experimento </h1>" +
  "<h3> Va a ser más rápido, así que intentá estar atento a la pantalla </h3>"+
  "<h2><strong>Colocá tu dedo sobre la barra y cuando lo desees presionala para comenzar.</h2></p>",
post_trial_gap: 2000
};

///////////////////* stimuli trials *//////////////////////////////////////////////////

/* training trials */
//50% go, 50% no go
var training_stimuli = [
{ stimulus: "jsPsych/examples/img/blue.png", data: { training_part: 'test', correct_response_training: ' ' } },
{ stimulus: "jsPsych/examples/img/orange.png", data: { training_part: 'test', correct_response_training: undefined} }
];


/* test trials */
//70% go, 30% no go  
var test_stimuli = [
{ stimulus: "jsPsych/examples/img/blue.png", data: { test_part: 'test', correct_response: ' ' } },
{ stimulus: "jsPsych/examples/img/blue.png", data: { test_part: 'test', correct_response: ' ' } },
{ stimulus: "jsPsych/examples/img/blue.png", data: { test_part: 'test', correct_response: ' ' } },
{ stimulus: "jsPsych/examples/img/blue.png", data: { test_part: 'test', correct_response: ' ' } },
{ stimulus: "jsPsych/examples/img/blue.png", data: { test_part: 'test', correct_response: ' ' } },
{ stimulus: "jsPsych/examples/img/blue.png", data: { test_part: 'test', correct_response: ' ' } },
{ stimulus: "jsPsych/examples/img/blue.png", data: { test_part: 'test', correct_response: ' ' } },
{ stimulus: "jsPsych/examples/img/orange.png", data: { test_part: 'test', correct_response: undefined} },
{ stimulus: "jsPsych/examples/img/orange.png", data: { test_part: 'test', correct_response: undefined} },
{ stimulus: "jsPsych/examples/img/orange.png", data: { test_part: 'test', correct_response: undefined} }
];


/////////////////////////// * Train procedure -> Fixation_train, circle_train * ///////////////////////////*

var fixation_train =  {
              obj_type: 'cross',
              line_length: 20,
              show_start_time: FIXATION_STARTS_TRAIN,
            }

var circle_train = {
        obj_type: 'image',
        file: jsPsych.timelineVariable('stimulus'),
        width: STIMULUS_WIDTH, 
        height: STIMULUS_HEIGHT,
        show_start_time: 0, // ms after the start of the trial
        show_end_time: CIRCLE_DURATION_TRAIN
      }

var train = {
        on_start: function(trial) {
          console.log('The trial is about to start.');
          document.body.style.cursor = 'none';
        }, 
        type: 'psychophysics',
        stimuli: [fixation_train, circle_train],
        response_ends_trial: false,
        trial_duration: TRIAL_DURATION_TRAIN,
        background_color:"#BEBEBE" ,
        data: jsPsych.timelineVariable('data'),

    on_finish: function(data){
    if((data.key_press == data.correct_response_training) || (data.response == 'Spacebar')){ //last part for older browsers)
        data.correct = true; // can add property correct by modify data object directly
    } else {
        data.correct = false;
    }
  }
}

var feedback = {
type: 'html-keyboard-response',
trial_duration: 1000,
stimulus: function(){
    var last_trial_correct = jsPsych.data.get().last(1).values()[0].correct;
    if(last_trial_correct){
    return "<h1 style='color: green'>¡Correcto!</h1>";
    } else {
    return "<h1 style='color: red'>Incorrecto.</h1>"
    }
  }
}

var train_procedure = {
  timeline: [train,feedback],
  timeline_variables: training_stimuli,
  repetitions: TRAINING_PROCEDURE_REPS,
  randomize_order: true
}   
///////////////////////////// * Test procedure -> Fixation_test, circle_test *///////////////////////////

var fixation_test =  {
              obj_type: 'cross',
              line_length: 20,
              show_start_time: FIXATION_STARTS_TEST,
            }

var circle_test = {
        obj_type: 'image',
        file: jsPsych.timelineVariable('stimulus'),
        width: STIMULUS_WIDTH, 
        height: STIMULUS_HEIGHT,
        show_start_time: 0, // ms after the start of the trial
        show_end_time: CIRCLE_DURATION_TEST
      }

var test = {
        type: 'psychophysics',
        stimuli: [fixation_test, circle_test],
        response_ends_trial: false,
        trial_duration: TRIAL_DURATION_TEST,
        background_color:"#BEBEBE" ,
        data: jsPsych.timelineVariable('data'),
        on_finish: function(data) { 
            data.correct = (data.key_press == data.correct_response) || (data.response == 'Spacebar'); //last part for older browsers
            
            console.log('data.key_press: ', data.key_press)
            console.log('data.correct_response: ', data.correct_response)
            console.log('correct? : ', data.correct)
            }
    }

var test_procedure = {
  timeline: [test],
  timeline_variables: test_stimuli,
  repetitions: TEST_PROCEDURE_REPS,
  randomize_order: true
}   

  
  // // Trial before end            
  var greetings = {
  on_start: function(trial) {
    console.log('The trial is about to start.');
    document.body.style.cursor = 'auto';
  }, 
  type: "html-button-response",
  stimulus: `<h3>El experimento finalizó. En la siguiente pantalla verás tus resultados.</h3><hr>
          <h2><strong>Es muy importante que luego de verlos presiones en el botón <b>"Enviar datos y terminar"</b></h2>`,
  choices: ['<strong>Ver resultados</strong>']
  };
  
  var exit_fullscreen = {
    type: "fullscreen",
    fullscreen_mode: false
  };
  
  
  
  
  
  /* define debrief */

        var debrief_block = {
            type: "html-button-response",
            on_load: function() {
                
                var trials = jsPsych.data.get().filter({test_part: 'test'});
                var correct_trials = trials.filter({correct: true});
                
                
                var accuracy = Math.round(correct_trials.count() / trials.count() * 100);
                
                var N  = trials.filterCustom(function(trial){
                  return trial.rt !== null;
                  
                }).count()
                
                var mean_response_time = Math.round(trials.select('rt').sum()/N); //change this if you want only time of correct
                
                console.log("N: ", N)
                console.log("acc: ", accuracy)
                console.log("rt: ", mean_response_time)
                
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
                    // console.log(accuracy)
                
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
                    result2 = oneProcent2 * mean_response_time;
                    // console.log(rt)
                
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

                var trials = jsPsych.data.get().filter({test_part: 'test'});
                var correct_trials = trials.filter({correct: true});
                
                
                var accuracy = Math.round(correct_trials.count() / trials.count() * 100);
                
                
                var N  = trials.filterCustom(function(trial){
                  return trial.rt !== null;
                  
                }).count()
                
                var mean_response_time = Math.round(trials.select('rt').sum()/N); // mean of not null trials
                
                // console.log("N: ", N)
                // console.log("acc: ", accuracy)
                // console.log("rt: ", mean_response_time)
                
                jsPsych.data.addProperties({'mean_rt': mean_response_time});
                jsPsych.data.addProperties({'accuracy': accuracy});
                
                // Lo mas razonable seria poner otro canvas igualito pero ahora con el tiempo en lugar del porcentaje.
                return `
                <h2 class= 'responseText'> ¡Muy bien! Estos son tus resultados: </h2>

                <div style= 'display: flex; align-items: center; justify-content: center;'>
                    <table>
                <tr>
                    <td>
                        <p class= 'responseText'>Respuestas correctas</p>
                <div class="canvas-wrap">
                <canvas id="canvas" width="300" height="300"></canvas>
                <span id="procent"></span> 
                </div>   
                    </td>
                <td>
                     
                <p class= 'responseText'>Tiempo promedio</p>
                <div class="canvas-wrap">
                <canvas id="canvas2" width="200" height="200"></canvas>
                <span id="procent2">${mean_response_time}</span>    
                </div>
                
                </td>
                </tr>
                </table>
                
                </div> 
                <h2 class= 'responseText'> ¡Muchas gracias por haber participado!<br> por favor presioná el botón para terminar</h2>
        </div>
                        `                
                },
        
            choices: ['Enviar datos y terminar']
            };
/* start the experiment */
jsPsych.init({

timeline: [ preload_imagenes,
            fullscreen_trial,
            welcome_block,
            start_instructions,
            instructions_training,
            train_procedure, 
            instructions_test_begin,
            test_procedure,
            greetings, 
            exit_fullscreen,
            debrief_block
          ],
  
  exclusions: {
        min_width: 800,
        min_height: 600,
      },          

// preload_images: circl,
on_finish: function() {
  
  // jsPsych.data.displayData();
  //Go to URL
  location.href = "https://liaa.dc.uba.ar/es/inicio/"
  }
});