/**
 * jspsych-trail-making-test
 * Gustavo Juantorena // https://github.com/GEJ1
 * 
 * a jsPsych plugin for the trail making test. Draw circles of custom radius and content, track mouse position and time.
 *
 * based on jspsych-canvas-button-response
 * documentation: docs.jspsych.org
 *
 **/

jsPsych.plugins["trail-making-test"] = (function () {
  var plugin = {};

  plugin.info = {
    name: "trail-making-test",
    description: "",
    parameters: { 
      coordinates: {
        type: jsPsych.plugins.parameterType.SELECT,
        default: [
          {'content': '1', 'x': 772, 'y': 344},
          {'content': '2', 'x': 292, 'y': 124}
        ],
        description: 'items coordinates on canvas".'
      },
      radius: {
        type: jsPsych.plugins.parameterType.INT,
        default: 10,
        description: "the radius of the circle to be presented on the canvas.",
      },
      prompt: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: "Prompt",
        default: null,
        description: "Any content here will be displayed under the button.",
      },
      stimulus_duration: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: "Stimulus duration",
        default: null,
        description: "How long to hide the stimulus.",
      },
      trial_duration: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: "Trial duration",
        default: null,
        description: "How long to show the trial.",
      },
      margin_vertical: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: "Margin vertical",
        default: "0px",
        description: "The vertical margin of the button.",
      },
      margin_horizontal: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: "Margin horizontal",
        default: "8px",
        description: "The horizontal margin of the button.",
      },
      response_ends_trial: {
        type: jsPsych.plugins.parameterType.BOOL,
        pretty_name: "Response ends trial",
        default: true,
        description: "If true, then trial will end when user responds.",
      },
      canvas_size: {
        type: jsPsych.plugins.parameterType.INT,
        array: true,
        pretty_name: "Canvas size",
        default: [500, 500],
        description:
          "Array containing the height (first value) and width (second value) of the canvas element.",
      },
      canvas_background_color: {
        type: jsPsych.plugins.parameterType.STRING,
        default: "grey",
        description: "The background color of the canvas.",
      },
      highlight: {
        type: jsPsych.plugins.parameterType.BOOL,
        default: true,
        description: "If true, items will be highlighted when on mouse pass over.",
      }
    },
  };
  
  plugin.trial = function (display_element, trial) {

    function drawDots(c, radius, coord) {
      var ctx = c.getContext("2d");
      for (let i = 0; i < coord.length; i++) {
        let d = coord[i];
        ctx.beginPath();
        ctx.arc(d.x, d.y, radius, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.stroke();
        var text = d.content;
        var font = "bold " + radius + "px serif";
        ctx.font = font;
        ctx.textBaseline = "top";
        if (d.content.length > 1) {
          ctx.fillText(text, d.x - radius / 2, d.y - radius / 2); // arreglando los casos donde hay 2 numeros
        } else {
          ctx.fillText(text, d.x - radius / 4, d.y - radius / 2);
        }
      }
    }

    function getDistance(x1, y1, x2, y2) {
      let xDistance = x2 - x1;
      let yDistance = y2 - y1;

      return Math.sqrt(Math.pow(xDistance, 2) + Math.pow(yDistance, 2)); // Da 0 si uno esta encima del otro
    }

    // En esta función logro que se pinten los circulos pero no logro que lo hagan solo si el orden de los items en el que estan seleccionados es el correcto.
    // en particular esto pasa porque no se donde actualizar i_checkForDot
    function checkForDot(x, y, RADIUS, isDrawing, ctx, dots_coord) {

      for (let i = 0; i < dots_coord.length; i++) {
        let d = dots_coord[i];
        let c1 = { x: d.x, y: d.y, r: RADIUS };
        let c2 = { x: x, y: y, r: RADIUS };
        let content = d.content

        // Si estan en colision el trazo y el item
        if (
          getDistance(c1.x, c1.y, c2.x, c2.y) < 1.15 * RADIUS &&
          isDrawing === true
        ) {
          // console.log("They are colliding!");
          ctx.arc(c1.x, c1.y, RADIUS, 0, 2 * Math.PI);
          ctx.closePath();
          ctx.fillStyle = "green"; // change for red
          ctx.fill();
          ctx.beginPath();
          ctx.fillStyle = "white";
          if (d.content.length > 1) {
            ctx.fillText(d.content, d.x - RADIUS / 2, d.y - RADIUS / 2); // arreglando los casos donde hay 2 numeros
          } else {
            ctx.fillText(d.content, d.x - RADIUS / 4, d.y - RADIUS / 2);
          }
          ctx.fill();
          ctx.closePath();
          ctx.stroke();
            
          }
      }
      
    }

    ///***  SETTINGS ***///
    
    // create canvas
    let html =
      '<div id="jspsych-canvas-trail-making-test">' +
      '<canvas id="jspsych-canvas-stimulus" class="jspsych-canvas" width=' +
      trial.canvas_size[0] +
      " height=" +
      trial.canvas_size[1] +
      ' style="background-color:' +
      trial.canvas_background_color +
      "; border: 2px solid black" +
      ';"></canvas>' +
      "</div>";

    //global variables
    let x = 0;
    let y = 0;
    isDrawing = false;
    var start_time = performance.now();

    // data
    let pos_tracking = [];
    let cursor_time = [];

    //show prompt if there is one
    if (trial.prompt !== null) {
      html += trial.prompt;
    }
    display_element.innerHTML = html;

    //draw canvas
    let c = document.getElementById("jspsych-canvas-stimulus");
    const ctx = c.getContext("2d");
    // trial.stimulus(c);
    drawDots(c, trial.radius, trial.coordinates)


    ///***  Event listeners ***///

    // add listeners for draw and mouse tracking
    c.addEventListener("mousedown", mouseDownFunc);

    c.addEventListener("mousemove", function (e) {
      if (isDrawing === true) {
        drawLine(ctx, x, y, e.offsetX, e.offsetY);
        x = e.offsetX;
        y = e.offsetY;
      }
      mouseMove(e);
    });

    function mouseMove(e) {
      var rect = c.getBoundingClientRect(), // abs. size of element
      scaleX = c.width / rect.width, // relationship bitmap vs. element for X
      scaleY = c.height / rect.height; // relationship bitmap vs. element for Y

      var x_scaled = (e.clientX - rect.left) * scaleX;
      var y_scaled = (e.clientY - rect.top) * scaleY;

      var coor = "(" + x_scaled + "," + y_scaled + ")";
      // console.log(coor)

      // function to ON/OFF item highlighting
      if(trial.highlight){
        checkForDot(x_scaled, y_scaled, RADIUS, isDrawing, ctx, trial.coordinates);
        
      }     
      // console.log(coor);
      pos_tracking.push(coor); //Save coor in array pos_tracking

      //timer for cursor
      let startTime = Math.round(performance.now());

      //start_time was declared at begining of the trial
      let time_in_trial = Math.round(startTime - start_time);

      //cursor time is an array with the time measurement for every [x,y] position relative to the start of the trial
      cursor_time.push(time_in_trial);
    }

    function drawLine(ctx, x1, y1, x2, y2) {
      ctx.beginPath();
      ctx.strokeStyle = trial.drawline_color; // drawLine color
      ctx.lineWidth = trial.lineWidth;
      ctx.lineCap = "round";
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.closePath();
    }

    function mouseUpFunc(e) {
      let release_click_time;

      release_click_time = performance.now();

      if (isDrawing === true) {
        drawLine(ctx, x, y, e.offsetX, e.offsetY);
        x = 0;
        y = 0;
        isDrawing = false;
      }

      let info = {
        key: -1,
        rt: release_click_time - start_time,
        clickX: click_x,
        clickY: click_y,
        clickT: click_t,
        pos_tracking: pos_tracking,
        cursor_time: cursor_time,
      };

      after_response(info);
    }

    function mouseDownFunc(e){
        //timer for cursor
        let click_timer_start = Math.round(performance.now());
        //start_time was declared at begining of the trial
        let time_first_click_from_plugin = Math.round(click_timer_start - start_time);

        //cursor time is an array with the time measurement for every [x,y] position relative to the start of the trial

        x = e.offsetX;  
        y = e.offsetY;
        click_x = e.offsetX;  
        click_y = e.offsetY;
        click_t = time_first_click_from_plugin
        isDrawing = true;
        // console.log('first click on: ', [click_x, click_y, click_t])
  
        // add mouseup lister only if mousedown occurs
        c.addEventListener("mouseup", mouseUpFunc);
    }

    ///***  RESPONSE ***///

    // store response
    var response = {
      rt: null,
      button: null,
      X_click: null,
      Y_click: null,
      T_click: null
    };

    // function to handle responses by the subject
    function after_response(choice) {
      // measure rt
      var end_time = performance.now();
      var rt = end_time - start_time;
      response.button = parseInt(choice);
      response.rt = rt;

      if (trial.response_ends_trial) {
        end_trial();
      }
    }

    // function to end trial when it is time
    function end_trial() {

      jsPsych.pluginAPI.clearAllTimeouts(); // kill any remaining setTimeout handlers
      
      c.removeEventListener("mouseup", mouseUpFunc);
      c.removeEventListener("mousedown", mouseDownFunc);

      // gather the data to store for the trial
      var trial_data = {
        rt: response.rt,
        response: response.button,
        X_click: response.clickX,
        Y_click: response.clickY,
        T_click: response.clickT,
        position: pos_tracking,
        cursor_time: cursor_time,
      };

      // clear the display
      display_element.innerHTML = "";

      // move on to the next trial
      jsPsych.finishTrial(trial_data);
    }

    // hide image if timing is set
    if (trial.stimulus_duration !== null) {
      jsPsych.pluginAPI.setTimeout(function () {
        display_element.querySelector(
          "#jspsych-canvas-trail-making-test"
        ).style.visibility = "hidden";
      }, trial.stimulus_duration);
    }

    function after_response(info) {
      // only record the first response
      if (response.key == null) {
        response = info;
      }

      if (trial.response_ends_trial) {
        end_trial();
      }
    }

    // end trial if time limit is set
    if (trial.trial_duration !== null) {
      jsPsych.pluginAPI.setTimeout(function () {
        end_trial();
      }, trial.trial_duration);
    }
  };

  return plugin;
})();
