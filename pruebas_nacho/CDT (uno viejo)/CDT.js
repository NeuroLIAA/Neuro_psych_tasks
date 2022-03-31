document.body.style.backgroundColor = "#BEBEBE";

// document.getElementById('jspsych-fullscreen-btn').style.backgroundColor = "#BEBEBE";


/* define full screen trial */
        
        var fullscreen_trial = {
            type: 'fullscreen',
            fullscreen_mode: true,
            message: '<h2>Le damos la bienvenida al experimento,</h2>' + ' <h2>por favor presione el botón para ir a pantalla completa </h2>',
            button_label: 'Pantalla completa'
        }

    //Paramenters

    const trialDuration = 150; //150 ms in psychopy version
    const promptText = `<h1 style='position: absolute'> ¿Igual (A) o diferente (L)? </h1>`;

    // //Scaled for 500x500 pixes canvas
    // const canvasScale = 600 //probar opciones como window.innerWidth/2;

    // // square size
    // const squareDimension = canvasScale / 20;

    // // Square translation, because I receive the center position of the square but the drawing in canvas use the upper left point.
    // const translationFromCenter = squareDimension / 2;

    // // to use the canvas stimulus function with timeline variables,
    // // the jsPsych.timelineVariable() function can be used inside your stimulus function
    var trial_procedure = {
     
      timeline: [

        {
          type: "canvas-keyboard-response",
          stimulus: function (c) {
            var ctx = c.getContext("2d");

            // set the canvas origin (0,0) to center canvas
            // All coordinates to the left of center canvas are negative
            // All coordinates below center canvas are negative
            ctx.translate(c.width / 2, c.height / 2);

            // draw a dot at the new origin
            // only for debug purposes.
            // ctx.beginPath();
            // ctx.arc(0, 0, 5, 0, Math.PI * 2);
            // ctx.closePath();
            ctx.fill();
            ctx.textAlign = "center";
            ctx.font = "20px Arial";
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
              
              trial_duration: 2000
            }

            ctx.stroke();
          },

          choices: ["a", "l"],
          canvas_size: [canvasScale, canvasScale],
          trial_duration: trialDuration, // No lo hago variar
          prompt: jsPsych.timelineVariable("prompt"),

          data: {
            trial_duration: trialDuration,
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
      
      timeline_variables: CDT_stimuli
  
    };

    jsPsych.init({
      timeline: [fullscreen_trial,trial_procedure],

      on_finish: function () {
        jsPsych.data.displayData();
      },
    });