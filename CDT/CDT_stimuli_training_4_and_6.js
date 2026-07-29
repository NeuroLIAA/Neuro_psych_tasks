// I download the gsheet as .csv an then went to https://csvjson.com/csv2json to transform between types.
// I added manually:     * canvasScale_training - translationFromCenter_training
// I separate the last 5 elements (target data) as a new trial

//Scaled for 600x00 pixes canvas
const canvasScale_training = 600; //probar opciones como window.innerWidth/2;

// square size
const squareDimension_training = canvasScale_training / 10;

// Square translation, because I receive the center position of the square but the drawing in canvas use the upper left point.
const translationFromCenter_training = squareDimension_training / 2;

TRIAL_DURATION_STIMULUS_training = 150 * 2
TRIAL_DURATION_RETENTION_training = 900 
TRIAL_DURATION_POST_TRIAL_training = 900 
TRIAL_DURATION_TARGET_training = 5000

KEY_CHOICES_STIMULUS_training = jsPsych.NO_KEYS
KEY_CHOICES_TARGET_training = ["d", "l"]

// PROMPT_TARGET_training = `<h2 style='position: absolute'> ¿Igual (A) o diferente (L)? </h2>`;
PROMPT_TARGET_training = `<h2 style='position: absolute'> </h2>`;

// Estructura del trial: Muestro estimulos, muestro solo cruz (retencion), finalmente muestro target con prompt y espero respuesta

CDT_stimuli_training_4_and_6 = [
  {
    keyChoices: KEY_CHOICES_STIMULUS_training,
    trialDuration: TRIAL_DURATION_RETENTION_training,
    
  },
  {
  trialnum: 1,
  trialDuration: TRIAL_DURATION_STIMULUS_training,
  condit: "same",
  stimamt: 4,
  upper_left_x: 0.14 * canvasScale_training - translationFromCenter_training,
  upper_left_y: 0.14 * canvasScale_training - translationFromCenter_training,
  color: "orange",
  presented: 1,
  upper_left_x2: 0.14 * canvasScale_training - translationFromCenter_training,
  upper_left_y2: -0.41 * canvasScale_training - translationFromCenter_training,
  color2: "blue",
  presented2: 1,
  upper_left_x3: -0.14 * canvasScale_training - translationFromCenter_training,
  upper_left_y3: -0.27 * canvasScale_training - translationFromCenter_training,
  color3: "white",
  presented3: 1,
  upper_left_x4: -0.41 * canvasScale_training - translationFromCenter_training,
  upper_left_y4: 0.14 * canvasScale_training - translationFromCenter_training,
  color4: "red",
  presented4: 1,
  upper_left_x5: 0.14 * canvasScale_training - translationFromCenter_training,
  upper_left_y5: 0.41 * canvasScale_training - translationFromCenter_training,
  color5: "black",
  presented5: 0,
  upper_left_x6: 0.27 * canvasScale_training - translationFromCenter_training,
  upper_left_y6: -0.27 * canvasScale_training - translationFromCenter_training,
  color6: "green",
  presented6: 0,
  // upper_left_x7: -0.41 * canvasScale_training - translationFromCenter_training,
  // upper_left_y7: -0.27 * canvasScale_training - translationFromCenter_training,
  // color7: "magenta",
  // presented7: 0,
  // upper_left_x8: -0.41 * canvasScale_training - translationFromCenter_training,
  // upper_left_y8: 0.41 * canvasScale_training - translationFromCenter_training,
  // color8: "yellow",
  // presented8: 0,  
  keyChoices: KEY_CHOICES_STIMULUS_training
},
{
  keyChoices: KEY_CHOICES_STIMULUS_training,
  trialDuration: TRIAL_DURATION_RETENTION_training,
  
},
{
  testPart: 'training',
  upper_left_target_x: 0.14 * canvasScale_training - translationFromCenter_training,
  upper_left_target_y: -0.41 * canvasScale_training - translationFromCenter_training,
  presented_target: 1,
  color_target: "blue",
  corr_ans: "l",
  keyChoices: KEY_CHOICES_TARGET_training,
  prompt: PROMPT_TARGET_training,
  trialDuration: TRIAL_DURATION_TARGET_training,

},
{
  keyChoices: KEY_CHOICES_STIMULUS_training,
  trialDuration: TRIAL_DURATION_POST_TRIAL_training
},
{
  trialDuration: 1000,
  prompt: function(){
    var last_trial_correct = jsPsych.data.get().last(2).values()[0].correct;
    console.log('last_trial_correct: ',last_trial_correct)
    if(last_trial_correct){
    return "<h1 style = 'font-size:50px;position: absolute; left: 45%;color: green;'>¡Correcto!</h2>";
    } else {
    return "<h1 style = 'font-size:50px;position: absolute;left: 45%; color: red;'>Incorrecto</h2>"
    }
  }
  },
  {
    keyChoices: KEY_CHOICES_STIMULUS_training,
    trialDuration: TRIAL_DURATION_POST_TRIAL_training
  },
{
  trialnum: 2,
  trialDuration: TRIAL_DURATION_STIMULUS_training,
  condit: "different",
  stimamt: 4,
  upper_left_x: 0.14 * canvasScale_training - translationFromCenter_training,
  upper_left_y: 0.41 * canvasScale_training - translationFromCenter_training,
  color: "black",
  presented: 1,
  upper_left_x2: 0.14 * canvasScale_training - translationFromCenter_training,
  upper_left_y2: -0.41 * canvasScale_training - translationFromCenter_training,
  color2: "green",
  presented2: 1,
  upper_left_x3: -0.41 * canvasScale_training - translationFromCenter_training,
  upper_left_y3: -0.27 * canvasScale_training - translationFromCenter_training,
  color3: "orange",
  presented3: 1,
  upper_left_x4: -0.27 * canvasScale_training - translationFromCenter_training,
  upper_left_y4: 0.41 * canvasScale_training - translationFromCenter_training,
  color4: "magenta",
  presented4: 1,
  upper_left_x5: 0.14 * canvasScale_training - translationFromCenter_training,
  upper_left_y5: 0.27 * canvasScale_training - translationFromCenter_training,
  color5: "red",
  presented5: 0,
  upper_left_x6: 0.41 * canvasScale_training - translationFromCenter_training,
  upper_left_y6: -0.27 * canvasScale_training - translationFromCenter_training,
  color6: "white",
  presented6: 0,
  // upper_left_x7: -0.27 * canvasScale_training - translationFromCenter_training,
  // upper_left_y7: -0.41 * canvasScale_training - translationFromCenter_training,
  // color7: "yellow",
  // presented7: 0,
  // upper_left_x8: -0.27 * canvasScale_training - translationFromCenter_training,
  // upper_left_y8: 0.27 * canvasScale_training - translationFromCenter_training,
  // color8: "blue",
  // presented8: 0,
  keyChoices: KEY_CHOICES_STIMULUS_training
},
{
  keyChoices: KEY_CHOICES_STIMULUS_training,
  trialDuration: TRIAL_DURATION_RETENTION_training,

},
{
  testPart: 'training',
  upper_left_target_x: -0.27 * canvasScale_training - translationFromCenter_training,
  upper_left_target_y: 0.41 * canvasScale_training - translationFromCenter_training,
  presented_target: 1,
  color_target: "white",
  corr_ans: "d",
  keyChoices: KEY_CHOICES_TARGET_training,
  prompt: PROMPT_TARGET_training,
  trialDuration: TRIAL_DURATION_TARGET_training
},
{
  keyChoices: KEY_CHOICES_STIMULUS_training,
  trialDuration: TRIAL_DURATION_POST_TRIAL_training
},
{
  trialDuration: 1000,
  prompt: function(){
    var last_trial_correct = jsPsych.data.get().last(2).values()[0].correct;
    console.log('last_trial_correct: ',last_trial_correct)
    if(last_trial_correct){
      return "<h1 style = 'font-size:50px;position: absolute; left: 45%;color: green;'>¡Correcto!</h2>";
    } else {
    return "<h1 style = 'font-size:50px;position: absolute;left: 45%; color: red;'>Incorrecto</h2>"
    }
  }
},
{
  keyChoices: KEY_CHOICES_STIMULUS_training,
  trialDuration: TRIAL_DURATION_POST_TRIAL_training
},
{
  trialnum: 3,
  trialDuration: TRIAL_DURATION_STIMULUS_training,
  condit: "same",
  stimamt: 6,
  upper_left_x: 0.27 * canvasScale_training - translationFromCenter_training,
  upper_left_y: 0.41 * canvasScale_training - translationFromCenter_training,
  color: "yellow",
  presented: 1,
  upper_left_x2: 0.14 * canvasScale_training - translationFromCenter_training,
  upper_left_y2: -0.41 * canvasScale_training - translationFromCenter_training,
  color2: "white",
  presented2: 1,
  upper_left_x3: -0.14 * canvasScale_training - translationFromCenter_training,
  upper_left_y3: -0.27 * canvasScale_training - translationFromCenter_training,
  color3: "blue",
  presented3: 1,
  upper_left_x4: -0.14 * canvasScale_training - translationFromCenter_training,
  upper_left_y4: 0.27 * canvasScale_training - translationFromCenter_training,
  color4: "green",
  presented4: 1,
  upper_left_x5: 0.14 * canvasScale_training - translationFromCenter_training,
  upper_left_y5: 0.14 * canvasScale_training - translationFromCenter_training,
  color5: "red",
  presented5: 1,
  upper_left_x6: 0.27 * canvasScale_training - translationFromCenter_training,
  upper_left_y6: -0.27 * canvasScale_training - translationFromCenter_training,
  color6: "black",
  presented6: 1,
  // upper_left_x7: -0.27 * canvasScale_training - translationFromCenter_training,
  // upper_left_y7: -0.27 * canvasScale_training - translationFromCenter_training,
  // color7: "magenta",
  // presented7: 1,
  // upper_left_x8: -0.27 * canvasScale_training - translationFromCenter_training,
  // upper_left_y8: 0.14 * canvasScale_training - translationFromCenter_training,
  // color8: "orange",
  // presented8: 1,
  keyChoices: KEY_CHOICES_STIMULUS_training
},
{
  keyChoices: KEY_CHOICES_STIMULUS_training,
  trialDuration: TRIAL_DURATION_RETENTION_training
},
{
  testPart: 'training',
  upper_left_target_x: -0.14 * canvasScale_training - translationFromCenter_training,
  upper_left_target_y: 0.27 * canvasScale_training - translationFromCenter_training,
  presented_target: 1,
  color_target: "green",
  corr_ans: "l",
  keyChoices: KEY_CHOICES_TARGET_training,
  prompt: PROMPT_TARGET_training,
  trialDuration: TRIAL_DURATION_TARGET_training
},
{
  keyChoices: KEY_CHOICES_STIMULUS_training,
  trialDuration: TRIAL_DURATION_POST_TRIAL_training
},
{
  trialDuration: 1000,
  prompt: function(){
    var last_trial_correct = jsPsych.data.get().last(2).values()[0].correct;
    console.log('last_trial_correct: ',last_trial_correct)
    if(last_trial_correct){
      return "<h1 style = 'font-size:50px;position: absolute; left: 45%;color: green;'>¡Correcto!</h2>";
    } else {
    return "<h1 style = 'font-size:50px;position: absolute;left: 45%; color: red;'>Incorrecto</h2>"
    }
  }
  },
  {
    keyChoices: KEY_CHOICES_STIMULUS_training,
    trialDuration: TRIAL_DURATION_POST_TRIAL_training
  },
{
  trialnum: 4,
  trialDuration: TRIAL_DURATION_STIMULUS_training,
  condit: "different",
  stimamt: 6,
  text: '+',
  upper_left_x: 0.14 * canvasScale_training - translationFromCenter_training,
  upper_left_y: 0.41 * canvasScale_training - translationFromCenter_training,
  color: "green",
  presented: 1,
  upper_left_x2: 0.27 * canvasScale_training - translationFromCenter_training,
  upper_left_y2: -0.14 * canvasScale_training - translationFromCenter_training,
  color2: "red",
  presented2: 1,
  upper_left_x3: -0.27 * canvasScale_training - translationFromCenter_training,
  upper_left_y3: -0.14 * canvasScale_training - translationFromCenter_training,
  color3: "black",
  presented3: 1,
  upper_left_x4: -0.14 * canvasScale_training - translationFromCenter_training,
  upper_left_y4: 0.41 * canvasScale_training - translationFromCenter_training,
  color4: "orange",
  presented4: 1,
  upper_left_x5: 0.41 * canvasScale_training - translationFromCenter_training,
  upper_left_y5: 0.27 * canvasScale_training - translationFromCenter_training,
  color5: "blue",
  presented5: 1,
  upper_left_x6: 0.41 * canvasScale_training - translationFromCenter_training,
  upper_left_y6: -0.27 * canvasScale_training - translationFromCenter_training,
  color6: "white",
  presented6: 1,
  // upper_left_x7: -0.14 * canvasScale_training - translationFromCenter_training,
  // upper_left_y7: -0.14 * canvasScale_training - translationFromCenter_training,
  // color7: "white",
  // presented7: 1,
  // upper_left_x8: -0.27 * canvasScale_training - translationFromCenter_training,
  // upper_left_y8: 0.14 * canvasScale_training - translationFromCenter_training,
  // color8: "yellow",
  // presented8: 1,
  keyChoices: KEY_CHOICES_STIMULUS_training
},
{
  keyChoices: KEY_CHOICES_STIMULUS_training,
  trialDuration: TRIAL_DURATION_RETENTION_training
},
{
  testPart: 'training',
  upper_left_target_x:  -0.14 * canvasScale_training - translationFromCenter_training,
  upper_left_target_y: 0.41 * canvasScale_training - translationFromCenter_training,
  presented_target: 1,
  color_target: "yellow",
  corr_ans: "d",
  keyChoices: KEY_CHOICES_TARGET_training,
  prompt: PROMPT_TARGET_training,
  trialDuration: TRIAL_DURATION_TARGET_training
},
{
  keyChoices: KEY_CHOICES_STIMULUS_training,
  trialDuration: TRIAL_DURATION_POST_TRIAL_training
},
{
  // type: 'html-keyboard-response',
  trialDuration: 1000,
  prompt: function(){
    var last_trial_correct = jsPsych.data.get().last(2).values()[0].correct;
    console.log('last_trial_correct: ',last_trial_correct)
    if(last_trial_correct){
      return "<h1 style = 'font-size:50px;position: absolute; left: 45%;color: green;'>¡Correcto!</h2>";
    } else {
    return "<h1 style = 'font-size:50px;position: absolute;left: 45%; color: red;'>Incorrecto</h2>"
    }
  }
  }
];