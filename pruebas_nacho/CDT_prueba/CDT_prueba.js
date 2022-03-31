document.body.style.backgroundColor = "#BEBEBE";

    // SAVE dimensions
    jsPsych.data.addProperties({'screenX': screen.width});
    jsPsych.data.addProperties({'screenY': screen.height});
    jsPsych.data.addProperties({'innerX': window.innerWidth});
    jsPsych.data.addProperties({'innerY': window.innerHeight});
    
    // preloading 
    // the "auto_preload: true" setting tells the plugin to automatically find 
    // stimuli to preload based the main experiment timeline (used in jsPsych.init)
    var preload = {
        type: 'preload',
        auto_preload: true 
    }

      /* define full screen trial */

    var fullscreen_trial = {
      type: "fullscreen",
      fullscreen_mode: true,
      message:
        "<p>Te damos la bienvenida al experimento, por favor presioná el botón para ir a pantalla completa. </p>",
      button_label: "Pantalla completa",
    };

    // Welcome **********************
var welcome_block = {
        data: {
            screen_id: "Bienvenidx"
        },
        type: "survey-html-form",
        preamble: `<h3>La duración aproximada es de 12 minutos <br> Por favor, completá los siguientes datos: </h3> `,
        html: 
            `<table>
                <tr>
                <td align="right">Edad:</td>    
                <td align="left"><input name="age" type="number" required="" /></td>
                </tr>
                <td align="right">E-mail:</td>
                    <td align="left"><input name="mail" type="email" required="" /></td>
                </tr>
                <tr>
                    <td align="right">Mano hábil:</td>
                    <td align="left"><input list="hand" id="hand-choice" name="hand-choice" required=true><datalist id="hand"> 
                    <option value="izquierda">  <option value="derecha"> </datalist></td>
                    </tr>
            </table> <br>`,

            button_label: "Continuar"
        };

   // Instructions trial at begining of the experiment
        var start_instructions = {
        type: "html-keyboard-response",
        stimulus: ` <h1 style = 'margin: 30px;'> En el siguiente experimento tendrás que recordar cuadrados de colores. </h1> <hr>
                  <h2 style = 'margin: 50px;line-height:1.5;'> Cada ensayo comenzará con una cruz de fijación. Por favor intentá mantener todo el tiempo tu mirada en ella, te ayudará a realizar la tarea. </h2>
        
            <h2 style = 'margin: 50px;'> Luego se te mostrarán 4 o 6 cuadrados muy brevemente, el objetivo es recordar todos los que puedas </h2>

            <h2 style = 'margin: 50px;'> Unos instantes después desaparecerán todos y aprecerá uno solo en la pantalla. </h2>

            <h2 style = 'margin: 50px; line-height:1.5;'> Si este último se corresponde tanto en <b>POSICIÓN</b> como en <b>COLOR</b> con la presentación inicial, tendrás que presionar la tecla <b> L </b> ("son iguales"), de no ser así, 
             la respuesta correcta será la tecla <b> D </b> ("son diferentes").
             </h2> <hr>
             <h1><strong> Presioná cualquier tecla para continuar. </strong></h1>
        `,
        post_trial_gap: 1000
        };

    // Examples
    var explanation  = {
    type: 'image-keyboard-response',
    stimulus: 'img/cdt_examples_all.png',
    prompt: `
    <h1> Es necesario que coincidan tanto la posición como el color </h1><hr>
    <h1><strong> Presioná cualquier tecla para continuar.</strong></h1>`,
};

    // PRACTICE Instructions trial

      let instructions_training = {

        type: "html-keyboard-response",
        stimulus: ` <h1 style = 'margin: 30px;'> Primero vamos a tener unos ensayos de prueba </h1> <hr>

          <h2 style = 'margin: 50px; line-height:1.5;'> RECORDÁ: <br><br>
              
          <b>POSICIÓN</b> y <b>COLOR</b> IGUALES: presioná <b> L </b> <br>
            
          POSICIÓN</b> o <b>COLOR</b> DIFERENTES: presioná <b> D </b> <br><br>

          Es importante que contestes siempre aunque no tengas plena seguridad en tu respuesta <br> ¡Te va a ir mejor!
          </h2> <hr>
          <h1><strong> Presioná cualquier tecla para empezar los ensayos de prueba.</strong></h1>
        `,
        post_trial_gap: 2000
      };

    // Instructions before the real data collection begins
    var instructions_test_begin = {
        type: "html-keyboard-response",
        stimulus: ` <h1 style = 'margin: 30px;'> A continuación comenzará el experimento </h1> <hr>

                  <h2 style = 'margin: 50px; line-height:1.5;'> RECORDÁ: <br><br>
                    
                  <b>POSICIÓN</b> y <b>COLOR</b> IGUALES: presioná <b> L </b> <br>

                  POSICIÓN</b> o <b>COLOR</b> DIFERENTES: presioná<b> D </b> <br><br>

                  Atención porque va a ser más rápido que antes <br><br>

                  Es importante que contestes siempre aunque no tengas plena seguridad en tu respuesta ¡Te va a ir mejor! <br>

                  Al final vas a poder ver tus resultados
                  </h2> <hr>
                  <h1><strong> Presioná cualquier tecla para empezar el experimento.</strong></h1>
                  
                  `,
        post_trial_gap: 2000
        
      };

  // ***************************** TRAINING ************************************************

  // Training: Este lo divido en 4 para poder dar feedback ******************************************************
  //1. Muestro estimulos | 2. retention time | 3. decision | 4. feedback  
  
  // 1. Muestro estimulos TRAINING
  let stimuli_training =   {
          on_start: function(trial) {
            console.log('stimuli_training is about to start.');
            document.body.style.cursor = 'none';
          }, 
          type: "canvas-keyboard-response",
          stimulus: function (c) {
            var ctx = c.getContext("2d");

            // set the canvas origin (0,0) to center canvas
            // All coordinates to the left of center canvas are negative
            // All coordinates below center canvas are negative
            ctx.translate(c.width / 2, c.height / 2);

            ctx.font = "20px Arial";
            ctx.textAlign = "center";
            
            ctx.fillText('+', 0, 0);

            ctx.beginPath();
            if (jsPsych.timelineVariable("presented") === 1) {
              ctx.fillStyle = jsPsych.timelineVariable("color");
              ctx.fillRect(
                jsPsych.timelineVariable("upper_left_x"),
                jsPsych.timelineVariable("upper_left_y"),
                squareDimension_training,
                squareDimension_training
              );
            }
            if (jsPsych.timelineVariable("presented2") === 1) {
              ctx.fillStyle = jsPsych.timelineVariable("color2");
              ctx.fillRect(
                jsPsych.timelineVariable("upper_left_x2"),
                jsPsych.timelineVariable("upper_left_y2"),
                squareDimension_training,
                squareDimension_training
              );
            }
            if (jsPsych.timelineVariable("presented3") === 1) {
              ctx.fillStyle = jsPsych.timelineVariable("color3");
              ctx.fillRect(
                jsPsych.timelineVariable("upper_left_x3"),
                jsPsych.timelineVariable("upper_left_y3"),
                squareDimension_training,
                squareDimension_training
              );
            }

            if (jsPsych.timelineVariable("presented4") === 1) {
              ctx.fillStyle = jsPsych.timelineVariable("color4");
              ctx.fillRect(
                jsPsych.timelineVariable("upper_left_x4"),
                jsPsych.timelineVariable("upper_left_y4"),
                squareDimension_training,
                squareDimension_training
              );
            }

            if (jsPsych.timelineVariable("presented5") === 1) {
              ctx.fillStyle = jsPsych.timelineVariable("color5");
              ctx.fillRect(
                jsPsych.timelineVariable("upper_left_x5"),
                jsPsych.timelineVariable("upper_left_y5"),
                squareDimension_training,
                squareDimension_training
              );
            }

            if (jsPsych.timelineVariable("presented6") === 1) {
              ctx.fillStyle = jsPsych.timelineVariable("color6");
              ctx.fillRect(
                jsPsych.timelineVariable("upper_left_x6"),
                jsPsych.timelineVariable("upper_left_y6"),
                squareDimension_training,
                squareDimension_training
              );
            }

            if (jsPsych.timelineVariable("presented7") === 1) {
              ctx.fillStyle = jsPsych.timelineVariable("color7");
              ctx.fillRect(
                jsPsych.timelineVariable("upper_left_x7"),
                jsPsych.timelineVariable("upper_left_y7"),
                squareDimension_training,
                squareDimension_training
              );
            }

            if (jsPsych.timelineVariable("presented8") === 1) {
              ctx.fillStyle = jsPsych.timelineVariable("color8");
              ctx.fillRect(
                jsPsych.timelineVariable("upper_left_x8"),
                jsPsych.timelineVariable("upper_left_y8"),
                squareDimension_training,
                squareDimension_training
              );
            }

            if (jsPsych.timelineVariable("presented_target") === 1) {
              ctx.fillStyle = jsPsych.timelineVariable("color_target");
              ctx.fillRect(
                jsPsych.timelineVariable("upper_left_target_x"),
                jsPsych.timelineVariable("upper_left_target_y"),
                squareDimension_training,
                squareDimension_training
              );
            }

            ctx.stroke();
          },

          choices: jsPsych.timelineVariable('keyChoices'),
          canvas_size: [canvasScale_training, canvasScale_training],
          trial_duration: jsPsych.timelineVariable('trialDuration'),
          prompt: jsPsych.timelineVariable("prompt"),
          post_trial_gap: jsPsych.timelineVariable("postTrialGap"),

          data: {
            trial_num: jsPsych.timelineVariable("trialnum"),
            test_part: jsPsych.timelineVariable("testPart"),
            trial_duration: jsPsych.timelineVariable("trialDuration"),
            corr_ans: jsPsych.timelineVariable("corr_ans"),
            upper_left_x: jsPsych.timelineVariable("upper_left_x"),
            upper_left_y: jsPsych.timelineVariable("upper_left_y"),
            color: jsPsych.timelineVariable("color"),

            upper_left_x2: jsPsych.timelineVariable("upper_left_x2"),
            upper_left_y2: jsPsych.timelineVariable("upper_left_y2"),
            color2: jsPsych.timelineVariable("color2"),

            upper_left_x3: jsPsych.timelineVariable("upper_left_x3"),
            upper_left_y3: jsPsych.timelineVariable("upper_left_y3"),
            color3: jsPsych.timelineVariable("color3"),

            upper_left_x4: jsPsych.timelineVariable("upper_left_x4"),
            upper_left_y4: jsPsych.timelineVariable("upper_left_y4"),
            color4: jsPsych.timelineVariable("color4"),

            upper_left_x5: jsPsych.timelineVariable("upper_left_x5"),
            upper_left_y5: jsPsych.timelineVariable("upper_left_y5"),
            color5: jsPsych.timelineVariable("color5"),

            upper_left_x6: jsPsych.timelineVariable("upper_left_x6"),
            upper_left_y6: jsPsych.timelineVariable("upper_left_y6"),
            color6: jsPsych.timelineVariable("color6"),

            upper_left_x7: jsPsych.timelineVariable("upper_left_x7"),
            upper_left_y7: jsPsych.timelineVariable("upper_left_y7"),
            color7: jsPsych.timelineVariable("color7"),

            upper_left_x8: jsPsych.timelineVariable("upper_left_x8"),
            upper_left_y8: jsPsych.timelineVariable("upper_left_y8"),
            color8: jsPsych.timelineVariable("color8"),

            upper_left_target_x: jsPsych.timelineVariable(
              "upper_left_target_x"
            ),
            upper_left_target_y: jsPsych.timelineVariable(
              "upper_left_target_y"
            ),
            color_target: jsPsych.timelineVariable("color_target"),
          },
          on_finish: function(data){
            if (data.test_part == 'training') {

              console.log('data.response: ', data.response)
              console.log('data.corr_ans: ', data.corr_ans)
              // Score the response as correct or incorrect.

              console.log('data.correct: ', data.correct)

              if (jsPsych.pluginAPI.compareKeys(data.response, data.corr_ans)) {
                data.correct = true;
              } else {
                data.correct = false;

              }
            }
          }
        }
  
  // PROCEDURE
  var training_procedure = {
      timeline: [
      stimuli_training
      ],

      timeline_variables: CDT_stimuli_training_4_and_6 

    };
    
// ***************************** TEST ************************************************

 // 1. Muestro estimulos TEST
let stimuli_test =   {
          on_start: function(trial) {
            console.log('stimuli_test is about to start.');
            document.body.style.cursor = 'none';
          }, 
          type: "canvas-keyboard-response",
          stimulus: function (c) {
            var ctx = c.getContext("2d");

            // set the canvas origin (0,0) to center canvas
            // All coordinates to the left of center canvas are negative
            // All coordinates below center canvas are negative
            ctx.translate(c.width / 2, c.height / 2);

            ctx.font = "20px Arial";
            ctx.textAlign = "center";
            
            ctx.fillText('+', 0, 0);

            ctx.beginPath();
            if (jsPsych.timelineVariable("presented") === 1) {
              ctx.fillStyle = jsPsych.timelineVariable("color");
              ctx.fillRect(
                jsPsych.timelineVariable("upper_left_x"),
                jsPsych.timelineVariable("upper_left_y"),
                squareDimension,
                squareDimension
              );
            }
            if (jsPsych.timelineVariable("presented2") === 1) {
              ctx.fillStyle = jsPsych.timelineVariable("color2");
              ctx.fillRect(
                jsPsych.timelineVariable("upper_left_x2"),
                jsPsych.timelineVariable("upper_left_y2"),
                squareDimension,
                squareDimension
              );
            }
            if (jsPsych.timelineVariable("presented3") === 1) {
              ctx.fillStyle = jsPsych.timelineVariable("color3");
              ctx.fillRect(
                jsPsych.timelineVariable("upper_left_x3"),
                jsPsych.timelineVariable("upper_left_y3"),
                squareDimension,
                squareDimension
              );
            }

            if (jsPsych.timelineVariable("presented4") === 1) {
              ctx.fillStyle = jsPsych.timelineVariable("color4");
              ctx.fillRect(
                jsPsych.timelineVariable("upper_left_x4"),
                jsPsych.timelineVariable("upper_left_y4"),
                squareDimension,
                squareDimension
              );
            }

            if (jsPsych.timelineVariable("presented5") === 1) {
              ctx.fillStyle = jsPsych.timelineVariable("color5");
              ctx.fillRect(
                jsPsych.timelineVariable("upper_left_x5"),
                jsPsych.timelineVariable("upper_left_y5"),
                squareDimension,
                squareDimension
              );
            }

            if (jsPsych.timelineVariable("presented6") === 1) {
              ctx.fillStyle = jsPsych.timelineVariable("color6");
              ctx.fillRect(
                jsPsych.timelineVariable("upper_left_x6"),
                jsPsych.timelineVariable("upper_left_y6"),
                squareDimension,
                squareDimension
              );
            }

            if (jsPsych.timelineVariable("presented7") === 1) {
              ctx.fillStyle = jsPsych.timelineVariable("color7");
              ctx.fillRect(
                jsPsych.timelineVariable("upper_left_x7"),
                jsPsych.timelineVariable("upper_left_y7"),
                squareDimension,
                squareDimension
              );
            }

            if (jsPsych.timelineVariable("presented8") === 1) {
              ctx.fillStyle = jsPsych.timelineVariable("color8");
              ctx.fillRect(
                jsPsych.timelineVariable("upper_left_x8"),
                jsPsych.timelineVariable("upper_left_y8"),
                squareDimension,
                squareDimension
              );
            }

            if (jsPsych.timelineVariable("presented_target") === 1) {
              ctx.fillStyle = jsPsych.timelineVariable("color_target");
              ctx.fillRect(
                jsPsych.timelineVariable("upper_left_target_x"),
                jsPsych.timelineVariable("upper_left_target_y"),
                squareDimension,
                squareDimension
              );
            }

            ctx.stroke();
          },

          choices: jsPsych.timelineVariable('keyChoices'),
          canvas_size: [canvasScale_training, canvasScale_training],
          trial_duration: jsPsych.timelineVariable('trialDuration'),
          prompt: jsPsych.timelineVariable("prompt"),
          post_trial_gap: jsPsych.timelineVariable("postTrialGap"),

          data: {
            trial_num: jsPsych.timelineVariable("trialnum"),
            condit: jsPsych.timelineVariable("condit"),
            stimamt: jsPsych.timelineVariable("stimamt"),
            test_part: jsPsych.timelineVariable("testPart"),
            trial_duration: jsPsych.timelineVariable("trialDuration"),
            corr_ans: jsPsych.timelineVariable("corr_ans"),
            upper_left_x: jsPsych.timelineVariable("upper_left_x"),
            upper_left_y: jsPsych.timelineVariable("upper_left_y"),
            color: jsPsych.timelineVariable("color"),

            upper_left_x2: jsPsych.timelineVariable("upper_left_x2"),
            upper_left_y2: jsPsych.timelineVariable("upper_left_y2"),
            color2: jsPsych.timelineVariable("color2"),

            upper_left_x3: jsPsych.timelineVariable("upper_left_x3"),
            upper_left_y3: jsPsych.timelineVariable("upper_left_y3"),
            color3: jsPsych.timelineVariable("color3"),

            upper_left_x4: jsPsych.timelineVariable("upper_left_x4"),
            upper_left_y4: jsPsych.timelineVariable("upper_left_y4"),
            color4: jsPsych.timelineVariable("color4"),

            upper_left_x5: jsPsych.timelineVariable("upper_left_x5"),
            upper_left_y5: jsPsych.timelineVariable("upper_left_y5"),
            color5: jsPsych.timelineVariable("color5"),

            upper_left_x6: jsPsych.timelineVariable("upper_left_x6"),
            upper_left_y6: jsPsych.timelineVariable("upper_left_y6"),
            color6: jsPsych.timelineVariable("color6"),

            upper_left_x7: jsPsych.timelineVariable("upper_left_x7"),
            upper_left_y7: jsPsych.timelineVariable("upper_left_y7"),
            color7: jsPsych.timelineVariable("color7"),

            upper_left_x8: jsPsych.timelineVariable("upper_left_x8"),
            upper_left_y8: jsPsych.timelineVariable("upper_left_y8"),
            color8: jsPsych.timelineVariable("color8"),

            upper_left_target_x: jsPsych.timelineVariable(
              "upper_left_target_x"
            ),
            upper_left_target_y: jsPsych.timelineVariable(
              "upper_left_target_y"
            ),
            color_target: jsPsych.timelineVariable("color_target"),
          },
          on_finish: function(data){
            if (data.test_part == 'test') {

              console.log('data.response: ', data.response)
              console.log('data.corr_ans: ', data.corr_ans)
              // Score the response as correct or incorrect.

              console.log('data.correct: ', data.correct)

              if (jsPsych.pluginAPI.compareKeys(data.response, data.corr_ans)) {
                data.correct = true;
              } else {
                data.correct = false;

              }
            }
          }
        }
  
  // PROCEDURE
  var test_procedure = {
      timeline: [
      stimuli_test
      ],

      timeline_variables: CDT_stimuli_test_4_and_6_shuffled
 
    };




    // Trial before end            
  var greetings = {
  on_start: function(trial) {
    console.log('El cursor se vuelve a ver');
    document.body.style.cursor = 'auto';
  }, 
  type: "html-button-response",
  stimulus: `<h3>El experimento finalizó. En la siguiente pantalla verás tus resultados.</h3><hr>
          <h2><strong>Es muy importante que luego de verlos presionez en el botón <b>"Enviar datos y terminar"</b></h2>`,
  choices: ['<strong>Ver resultados</strong>']
  };
  
  /* define debrief */

        var debrief_block = {
            type: "html-button-response",
            on_load: function() {

                var trials = jsPsych.data.get().filter({test_part: 'test'}) ;
                var correct_trials = trials.filter({correct: true});
                // N_TRIALS = 4
                
                var accuracy = Math.round(correct_trials.count() / trials.count() * 100);

                // var N_rt  = trials.filterCustom(function(trial){
                //   return trial.rt !== null;
                // }).count()
                
                var mean_response_time = Math.round(trials.select('rt').sum()/trials.count()); //change this if you want only time of correct
              
                console.log("trials.count: ", trials.count())
                console.log("acc: ", accuracy)
                console.log("rt: ", mean_response_time)
                console.log('trials.count(): ', trials.count())
                console.log('correct_trials.count(): ', correct_trials.count())
                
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

                // N_TRIALS = 4
                var trials = jsPsych.data.get().filter({test_part: 'test'}) ;
                var correct_trials = trials.filter({correct: true});
                
                var accuracy = Math.round(correct_trials.count() / trials.count() * 100);
                
                var mean_response_time = Math.round(trials.select('rt').sum()/trials.count()); //change this if you want only time of correct
                              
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

    jsPsych.init({
      timeline: [
      fullscreen_trial,
      welcome_block,
      start_instructions,
      explanation,
      instructions_training,
      training_procedure,
      instructions_test_begin,
      test_procedure, 
      greetings, 
      debrief_block],
      
      on_finish: function () {
          //Go to URL
          location.href = "https://gej1.github.io/liaa/"
      },
    });