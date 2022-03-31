document.body.style.backgroundColor = "#BEBEBE";

    // SAVE dimensions
    jsPsych.data.addProperties({'screenX': screen.width});
    jsPsych.data.addProperties({'screenY': screen.height});
    jsPsych.data.addProperties({'innerX': window.innerWidth});
    jsPsych.data.addProperties({'innerY': window.innerHeight});
    
    // preloading
    var preload = {
    type: 'preload',
    auto_preload: true 
    }   

    /* define full screen trial */

    var fullscreen_trial = {
      type: "fullscreen",
      fullscreen_mode: true,
      message:
        "<p>Le damos la bienvenida al experimento, por favor presione el botón para ir a pantalla completa </p>",
      button_label: "Pantalla completa",
    };

    // Welcome
var welcome_block = {
        data: {
            screen_id: "Bienvenidx"
        },
        type: "survey-html-form",
        preamble: "<p>¡Te damos la bienvenida al experimento!</p>" + "Por favor, completa los siguientes datos: </p> </p> ",
        html: 
            `<table>
                <tr>
                <td align="right">Edad:</td>    
                <td align="left"><input name="age" type="number" required="" /></td>
                </tr>
                <td align="right">E-mail:</td>
                    <td align="left"><input name="mail" type="email" required="" /></td>
                </tr>
            </table>`,

            button_label: "Continuar"
            };
   // Instructions trial at begining of the experiment
        var start_instructions = {
        type: "html-keyboard-response",
        stimulus: `<h2> En el siguiente experimento, se mostrarán cuadrados de colores en el centro de la pantalla.</h2><h2> Luego desaparecerán por un instante y a continuación aparecerá solo uno</h2>
            <h2> Si este ultimo se corresponde en posicion y color con la presentación inicial, tendrás que presionar la tecla <b> A </b> ("son iguales"), de no ser así, 
             la respuesta correcta será la tecla <b> L </b> ("son diferentes")</h2> <h1><strong>Coloque su dedo sobre las teclas <b>A</b> y <b>L</b> y cuando lo desee presione cualquier de ellas para comenzar.</strong></h1>`,
        post_trial_gap: 1000
        };

    // PRACTIECE Instructions trial

    let instructions_training = {
        type: "html-keyboard-response",
        stimulus: "<h1> Primero vamos a tener unos ensayos de prueba</h1>" +
            "<h2><strongColoque su dedo sobre las teclas <b>A</b> y <b>L</b> y cuando lo desee presione cualquier de ellas para comenzar el entrenamiento.</h2></p>",
        post_trial_gap: 2000
        };

    // Instructions before the real data collection begins
    var instructions_test_begin = {
        type: "html-keyboard-response",
        stimulus: "<h1> A continuación comenzará el experimento </h1>" +
            "<h2> Va a ser más rápido y los cuadrados seran más pequeños, así que intente estar atento a la pantalla </h2>"+
            "<h2><strong>Coloque su dedo sobre las teclas <b>A</b> y <b>L</b> y cuando lo desee presione cualquier de ellas para comenzar.</h2></p>",
        post_trial_gap: 2000
        };

  // Entrenamiento
    // Training: ESte lo divido en 4 para poder dar feedback ******************************************************
  //1. Muestro estimulos | 2. retention time | 3. decision | 4. feedback  
  

  // 1. Muestro estimulos
  let stimuli_training =   {
          on_start: function(trial) {
            console.log('stimuli_training is about to start.');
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

          data: {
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
          if(data.response !== null){

            console.log('data.response: ',data.response)
            console.log('data.corr_ans: ',data.corr_ans)
          // Score the response as correct or incorrect.

          if(jsPsych.pluginAPI.compareKeys(data.response, data.corr_ans)){
            data.correct = true;
            console.log('data.correct: ',data.correct)
          } else {
            data.correct = false; 
            console.log('data.correct: ',data.correct)
          }
        }
          }
        }
  
  // PROCEDURE
  var training_procedure = {
      timeline: [
      stimuli_training
      ],

      timeline_variables: CDT_stimuli_training
 
    };
  
  // var training_procedure = {
  //     timeline: [
  //       {
  //         type: "canvas-keyboard-response",
  //         stimulus: function (c) {
  //           var ctx = c.getContext("2d");

  //           // set the canvas origin (0,0) to center canvas
  //           // All coordinates to the left of center canvas are negative
  //           // All coordinates below center canvas are negative
  //           ctx.translate(c.width / 2, c.height / 2);

  //           ctx.font = "20px Arial";
  //           ctx.textAlign = "center";
            
  //           ctx.fillText("+", 0, 0);

  //           ctx.beginPath();
  //           if (jsPsych.timelineVariable("presented") === 1) {
  //             ctx.fillStyle = jsPsych.timelineVariable("color");
  //             ctx.fillRect(
  //               jsPsych.timelineVariable("upper_left_x"),
  //               jsPsych.timelineVariable("upper_left_y"),
  //               squareDimension_training,
  //               squareDimension_training
  //             );
  //           }
  //           if (jsPsych.timelineVariable("presented2") === 1) {
  //             ctx.fillStyle = jsPsych.timelineVariable("color2");
  //             ctx.fillRect(
  //               jsPsych.timelineVariable("upper_left_x2"),
  //               jsPsych.timelineVariable("upper_left_y2"),
  //               squareDimension_training,
  //               squareDimension_training
  //             );
  //           }
  //           if (jsPsych.timelineVariable("presented3") === 1) {
  //             ctx.fillStyle = jsPsych.timelineVariable("color3");
  //             ctx.fillRect(
  //               jsPsych.timelineVariable("upper_left_x3"),
  //               jsPsych.timelineVariable("upper_left_y3"),
  //               squareDimension_training,
  //               squareDimension_training
  //             );
  //           }

  //           if (jsPsych.timelineVariable("presented4") === 1) {
  //             ctx.fillStyle = jsPsych.timelineVariable("color4");
  //             ctx.fillRect(
  //               jsPsych.timelineVariable("upper_left_x4"),
  //               jsPsych.timelineVariable("upper_left_y4"),
  //               squareDimension_training,
  //               squareDimension_training
  //             );
  //           }

  //           if (jsPsych.timelineVariable("presented5") === 1) {
  //             ctx.fillStyle = jsPsych.timelineVariable("color5");
  //             ctx.fillRect(
  //               jsPsych.timelineVariable("upper_left_x5"),
  //               jsPsych.timelineVariable("upper_left_y5"),
  //               squareDimension_training,
  //               squareDimension_training
  //             );
  //           }

  //           if (jsPsych.timelineVariable("presented6") === 1) {
  //             ctx.fillStyle = jsPsych.timelineVariable("color6");
  //             ctx.fillRect(
  //               jsPsych.timelineVariable("upper_left_x6"),
  //               jsPsych.timelineVariable("upper_left_y6"),
  //               squareDimension_training,
  //               squareDimension_training
  //             );
  //           }

  //           if (jsPsych.timelineVariable("presented7") === 1) {
  //             ctx.fillStyle = jsPsych.timelineVariable("color7");
  //             ctx.fillRect(
  //               jsPsych.timelineVariable("upper_left_x7"),
  //               jsPsych.timelineVariable("upper_left_y7"),
  //               squareDimension_training,
  //               squareDimension_training
  //             );
  //           }

  //           if (jsPsych.timelineVariable("presented8") === 1) {
  //             ctx.fillStyle = jsPsych.timelineVariable("color8");
  //             ctx.fillRect(
  //               jsPsych.timelineVariable("upper_left_x8"),
  //               jsPsych.timelineVariable("upper_left_y8"),
  //               squareDimension_training,
  //               squareDimension_training
  //             );
  //           }

  //           if (jsPsych.timelineVariable("presented_target") === 1) {
  //             ctx.fillStyle = jsPsych.timelineVariable("color_target");
  //             ctx.fillRect(
  //               jsPsych.timelineVariable("upper_left_target_x"),
  //               jsPsych.timelineVariable("upper_left_target_y"),
  //               squareDimension_training,
  //               squareDimension_training
  //             );
  //           }

  //           ctx.stroke();
  //         },

  //         choices: jsPsych.timelineVariable('keyChoices'),
  //         canvas_size: [canvasScale_training, canvasScale_training],
  //         trial_duration: jsPsych.timelineVariable('trialDuration'),
  //         prompt: jsPsych.timelineVariable("prompt"),

  //         data: {
  //           trial_duration: jsPsych.timelineVariable("trialDuration"),
  //           corr_ans: jsPsych.timelineVariable("corr_ans"),
  //           upper_left_x: jsPsych.timelineVariable("upper_left_x"),
  //           upper_left_y: jsPsych.timelineVariable("upper_left_y"),
  //           color: jsPsych.timelineVariable("color"),

  //           upper_left_x2: jsPsych.timelineVariable("upper_left_x2"),
  //           upper_left_y2: jsPsych.timelineVariable("upper_left_y2"),
  //           color2: jsPsych.timelineVariable("color2"),

  //           upper_left_x3: jsPsych.timelineVariable("upper_left_x3"),
  //           upper_left_y3: jsPsych.timelineVariable("upper_left_y3"),
  //           color3: jsPsych.timelineVariable("color3"),

  //           upper_left_x4: jsPsych.timelineVariable("upper_left_x4"),
  //           upper_left_y4: jsPsych.timelineVariable("upper_left_y4"),
  //           color4: jsPsych.timelineVariable("color4"),

  //           upper_left_x5: jsPsych.timelineVariable("upper_left_x5"),
  //           upper_left_y5: jsPsych.timelineVariable("upper_left_y5"),
  //           color5: jsPsych.timelineVariable("color5"),

  //           upper_left_x6: jsPsych.timelineVariable("upper_left_x6"),
  //           upper_left_y6: jsPsych.timelineVariable("upper_left_y6"),
  //           color6: jsPsych.timelineVariable("color6"),

  //           upper_left_x7: jsPsych.timelineVariable("upper_left_x7"),
  //           upper_left_y7: jsPsych.timelineVariable("upper_left_y7"),
  //           color7: jsPsych.timelineVariable("color7"),

  //           upper_left_x8: jsPsych.timelineVariable("upper_left_x8"),
  //           upper_left_y8: jsPsych.timelineVariable("upper_left_y8"),
  //           color8: jsPsych.timelineVariable("color8"),

  //           upper_left_target_x: jsPsych.timelineVariable(
  //             "upper_left_target_x"
  //           ),
  //           upper_left_target_y: jsPsych.timelineVariable(
  //             "upper_left_target_y"
  //           ),
  //           color_target: jsPsych.timelineVariable("color_target"),
  //         },
  //       },
  //     ],

  //     timeline_variables: CDT_stimuli_training,
  //     on_finish: function(data){
  //           if(data.key_press == data.correct_response_training){
  //               data.correct = true; // can add property correct by modify data object directly
  //           } else {
  //               data.correct = false;
  //           }
  //       }
  //   };
    
    
    
    
  //Paramenters

    // const trialDuration = 2500; //150 ms in psychopy version
    // const promptText = `<h1 style='position: absolute'> ¿Igual (A) o diferente (L)? </h1>`;

    // //Scaled for 500x500 pixes canvas
    // const canvasScale = 600; //probar opciones como window.innerWidth/2;

    // // square size
    // const squareDimension = canvasScale / 20;

    // // Square translation, because I receive the center position of the square but the drawing in canvas use the upper left point.
    // const translationFromCenter = squareDimension / 2;

    // // to use the canvas stimulus function with timeline variables,
    // // the jsPsych.timelineVariable() function can be used inside your stimulus function
    var test_procedure = {
      timeline: [
        {
          type: "canvas-keyboard-response",
          stimulus: function (c) {
            var ctx = c.getContext("2d");

            // set the canvas origin (0,0) to center canvas
            // All coordinates to the left of center canvas are negative
            // All coordinates below center canvas are negative
            ctx.translate(c.width / 2, c.height / 2);

            ctx.font = "20px Arial";
            ctx.textAlign = "center";
            
            ctx.fillText("+", 0, 0);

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
          canvas_size: [canvasScale, canvasScale],
          trial_duration: jsPsych.timelineVariable('trialDuration'),
          prompt: jsPsych.timelineVariable("prompt"),

          data: {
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
        },
      ],

      timeline_variables: CDT_stimuli_test
    };

    jsPsych.init({
      timeline: [preload,fullscreen_trial,welcome_block,start_instructions,instructions_training,training_procedure,instructions_test_begin,test_procedure],
      on_finish: function () {
        jsPsych.data.displayData();
      },
    });