var url = new URL(location.href);
var hash = url.searchParams.get("hash");

// Parameters

const APERTURE_SIZE = 10 // radius of circle
const STIMULUS_HEIGHT = 250
let rotate = false


//mouseview.js
 var mouseview_trial_start = ()=> {     
    mouseview.logEvent('Trial Started')
  }
  var mouseview_trial_end = ()=> {
    mouseview.logEvent('Trial Ended')
 }
 
var mouseview_start  =  {
      type: 'Mouseview-Start',
      aperture_size: APERTURE_SIZE
  }     

  var mouseview_stops = {
      type: 'Mouseview-Stop'
  } 


// ID
let subject_id = jsPsych.randomization.randomID(10); // Take a lokk at the number of digits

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
    
disableScroll();

document.body.addEventListener('touchmove', function(e){ 
    e.preventDefault(); 
    disableScroll();

}, {passive: false});


faces = ['/img/happy_face_1.jpg','/img/happy_face_2.jpg','/img/happy_face_3.jpg']
// SAVE dimensions
// jsPsych.data.addProperties({'ID': subject_id})
jsPsych.data.addProperties({'hash': hash})
jsPsych.data.addProperties({'screenX': screen.width});
jsPsych.data.addProperties({'screenY': screen.height});
jsPsych.data.addProperties({'innerX': window.innerWidth});
jsPsych.data.addProperties({'innerY': window.innerHeight});

let stimuli_task_1 = [
  { stimulus:` <img style='height: ${STIMULUS_HEIGHT}px;' src="${faces[0]}" alt="">`},
  { stimulus:` <img style='height: ${STIMULUS_HEIGHT}px;' src="${faces[1]}" alt="">`},
  { stimulus:` <img style='height: ${STIMULUS_HEIGHT}px;' src="${faces[2]}" alt="">`}
  ]
  
// // the "auto_preload: true" setting tells the plugin to automatically find
// // stimuli to preload based the main experiment timeline (used in jsPsych.init)
var preload = {
  type: "preload",
  auto_preload: true,
  images: faces
};
    

    // Full screen trial
    var fullScreen = {
        type: 'fullscreen',
        fullscreen_mode: true,
        message: '<p>El experimento ira a pantalla completa cuando usted presione el boton que se encuentra debajo</p><br>',
        button_label: 'Continuar a pantalla completa'    
    } 

// device orientation  
    
  var mql = window.matchMedia("(orientation: portrait)");
    
    


//************************************* Instructions trials ************************************* \\
    var instructions_1 = {
        type: 'instructions',
        pages: [
                ` 
                <p style='font-size:100%;color:black'>  Les damos la bienvenida al experimento. <hr>`,
    
                ` A continuacion verás caras difuminadas, si tocas la pantalla con el dedo vas a poder ver parte de la imagen en buena resolución. El objetivo es que con esa información digas que emoción expresa la persona de la imagen>`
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
  on_load: function() {              
              // Add a media query change listener
              mql.addListener(function(m) {
                  if(m.matches) {
                      // Changed to portrait
                    //   rotate = false
                  }
                  else {
                      // Changed to landscape
                      rotate = true
                    //   return `<h1>NO GIRES LA PANTALLA</h1>`
                      
                    //   jsPsych.finishTrial();  
                  }
              })
              
            },
  on_start: function(){ 
                 setTimeout(function(){
                    //do what you need here
                    document.body.addEventListener("click", function(event) {
                    mouseview.datalogger.x = event.clientX - mouseview.params.offset.X;
                    mouseview.datalogger.y = event.clientY - mouseview.params.offset.Y;
                    }, {once : true});
                }, 200);
                mouseview.datalogger.x = 0
                mouseview.datalogger.y = 0
             }, 
    type: 'html-button-response',

    stimulus: jsPsych.timelineVariable('stimulus'),
    choices: ['Feliz', 'Triste'],
    button_html: `<button class="jspsych-btn" style="position: relative; z-index: 999999;">%choice%</button>`,
    prompt: `<p style="position: relative; color:white; z-index: 9999999;"> Elija la emoción que mejor define a la imagen</p>`,
    margin_vertical: '40px',

    on_end: function(){
    mouseview_trial_end
    },
    on_finish: function(data){
        data.rotate = rotate

    }
}

var feedback = {
type: 'html-button-response',
trial_duration: 2000,
choices: [''],
stimulus: function(){

    if(jsPsych.data.get().last(1).values()[0].rotate){
        // rotate = true
        return "<h1 style='color: green; position: relative;z-index: 9999999;'>Por favor no gires el telefono</h1>";
    } else {
        // rotate = true
        return "<h1 style='color: green; position: relative;z-index: 9999999;'> + </h1>"
    }
   },
   on_finish: function(data){
        rotate = false
        return rotate

    }
}




// ************************************* procedures ************************************* \\

        var test_procedure_1 = {
            timeline: [task_1, feedback], //from stimuli.js
            timeline_variables: stimuli_task_1
            }


        jsPsych.init({

            timeline: [
                preload, 
                fullScreen,
                // rotate,
                instructions_1,
                mouseview_start,
                test_procedure_1,
                mouseview_stops
                
            ],
            
            on_finish: function(){
                // jsPsych.data.displayData();
                //Go to URL
                location.href = "https://liaa.dc.uba.ar/es/inicio/"
            }
        })