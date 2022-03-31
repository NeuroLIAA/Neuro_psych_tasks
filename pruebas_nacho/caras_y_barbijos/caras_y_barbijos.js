// ID
let subject_id = jsPsych.randomization.randomID(10); // Take a lokk at the number of digits

//task explanation images
images = ['/img/Ej_1.png','/img/Ej_2.png','/img/Ej_3.png','/img/Ej_4.png','/img/Ej_5.png','/img/Ej_6.png','/img/Ej_7.png','/img/Ej_8.png']

faces = ['emotion1.png','emotion2.png','emotion3.png']
// SAVE dimensions
jsPsych.data.addProperties({'ID': subject_id})
jsPsych.data.addProperties({'screenX': screen.width});
jsPsych.data.addProperties({'screenY': screen.height});
jsPsych.data.addProperties({'innerX': window.innerWidth});
jsPsych.data.addProperties({'innerY': window.innerHeight});

let stimuli_task_1 = [
  { stimulus:` <img style='width: 40%;' src="${faces[0]}" alt="">`},
  { stimulus:` <img style='width: 40%;' src="${faces[1]}" alt="">`},
  { stimulus:` <img style='width: 40%;' src="${faces[2]}" alt="">`}
  ]
  
// // the "auto_preload: true" setting tells the plugin to automatically find
// // stimuli to preload based the main experiment timeline (used in jsPsych.init)
var preload = {
  type: "preload",
  auto_preload: true,
};
    

    // Full screen trial
    var fullScreen = {
        type: 'fullscreen',
        fullscreen_mode: true,
        message: '<p>El experimento ira a pantalla completa cuando usted presione el boton que se encuentra debajo</p><br>',
        button_label: 'Continuar a pantalla completa'    
    } 

// Rotate trial 
    
    var mql = window.matchMedia("(orientation: portrait)");
    
    
    let rotate = {
      on_load: function() {
              
              // If there are matches, we're in portrait
              if(mql.matches) {  
                  // Portrait orientation
              } else {  
                  // Landscape orientation
              }
              
              // Add a media query change listener
              mql.addListener(function(m) {
                  if(m.matches) {
                      // Changed to portrait
                  }
                  else {
                      // Changed to landscape
                      jsPsych.finishTrial();  
                  }
              })
              
            },
    
        type: "html-button-response",
        stimulus: '<p>Por favor habilite la opcion de rotacion de pantalla y gire su telefono para continuar </p><br><IMG vertical-align: middle; SRC="img/rotate.gif">',
        choices: [] // [] in final version. No button needed, only rotated device. 
    };


//************************************* Instructions trials ************************************* \\
    var instructions_1 = {
        type: 'instructions',
        pages: [
                ` 
                <p style='font-size:100%;color:black'>  Les damos la bienvenida al experimento. <hr>`,
    
                ` [Aca van las instrucciones] >`
                ],
        show_clickable_nav: true,
        show_page_number: true,
        button_label_previous: 'Anterior',
        button_label_next: 'Siguiente',
        page_label: 'Página',
        post_trial_gap: 1000
    }
    
    
        
//************************************* task trials ************************************* \\

var task_1 = {
    type: 'html-button-response',
    stimulus: jsPsych.timelineVariable('stimulus'),
    choices: ['Feliz', 'Triste'],
    prompt: "<p> ELija la emoción que mejor define a la imagen</p>"
};



// ************************************* procedures ************************************* \\

        var test_procedure_1 = {
            timeline: [task_1], //from stimuli.js
            timeline_variables: stimuli_task_1
            }

     
        jsPsych.init({

            
            timeline: [preload, fullScreen,rotate,
            instructions_1,test_procedure_1
            ],
            
            // show_progress_bar: true,
            // message_progress_bar: 'Porcentaje completado',
            
            // timeline: [instructions_1,instructions_2,instructions_3,instructions_4,instructions_5,instructions_6,instructions_7,instructions_8],
            
            
            
            on_finish: function(){
                // jsPsych.data.displayData();
                //Go to URL
                location.href = "https://gej1.github.io/endofexperiment"
            }
        })