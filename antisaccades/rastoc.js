/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ([
/* 0 */,
/* 1 */
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Point": () => (/* binding */ Point),
/* harmony export */   "BBox": () => (/* binding */ BBox),
/* harmony export */   "MultiBBox": () => (/* binding */ MultiBBox)
/* harmony export */ });
class Point {
  constructor(x, y) {
    if (isNaN(x) || isNaN(y)) {
      throw new Error(
        `Input coordinates are not numbers. Got x=${
          JSON.stringify(x)
        } and y=${
          JSON.stringify(y)
        }`
      );
    }
    this.x = x;
    this.y = y;
  }
  add(xDelta, yDelta) {
    return new Point(this.x + xDelta, this.y + yDelta);
  }
}

class BBox {
  constructor(origin, width, height) {
    this.origin = origin;  // `origin` is the top left coordinate of the bbox,
                           //  not the center of it
    this.width = width;
    this.height = height;
  }
  get center() {
    return this.origin
      .add(
        Math.round(this.width / 2),
        Math.round(this.height / 2)
      );
  }
  static createResizedFromCenter(bbox, scalingFactor) {
    const { width, height } = bbox;
    const newOrigin = bbox.center.add(
        -(Math.round(scalingFactor * width / 2)),
        -(Math.round(scalingFactor * height / 2))
      );
    return new BBox(
      newOrigin,
      width * scalingFactor,
      height * scalingFactor
    );
  }
  contains(point) {
    const { origin: { x, y }, width, height } = this;
    return (
      x       <= point.x &&
      point.x <= x + width
    ) && (
      y       <= point.y &&
      point.y <= y + height
    );
  }
  get corners() {
    return [
      this.origin,
      this.origin.add(this.width, 0),
      this.origin.add(0, this.height),
      this.origin.add(this.width, this.height),
    ];
  }
}

class MultiBBox {
  constructor(bboxes) {
    if (bboxes.length === 0) {
      throw new Error(
        `Can not create a multi bbox without bboxes.`
      );
    }
    this.bboxes = bboxes;
  }
  contains(inputBBox) {
    return inputBBox.corners.every((
      corner
    ) => this.bboxes.some(bbox => bbox.contains(corner)));
  }
} 



/***/ })
/******/ 	]);
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry need to be wrapped in an IIFE because it need to be isolated against other modules in the chunk.
(() => {
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _types_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1);


class EyesFeatures {
  constructor(bboxes) {
    this.bboxes = {
      left: bboxes.left,
      right: bboxes.right,
    }
  }
  static fromWGEyesFeatures(wgEyesFeature) {
    const bboxes = {};
    ['left', 'right'].forEach(side => {
      const {
        imagex, imagey, width, height
      } = wgEyesFeature[side];
      bboxes[side] = new _types_index_js__WEBPACK_IMPORTED_MODULE_0__.BBox(
        new _types_index_js__WEBPACK_IMPORTED_MODULE_0__.Point(imagex, imagey),
        width,
        height
      );
    })
    return new EyesFeatures(bboxes);
  }
}

const STILLNESS_RESIZE_FACTOR = 1.8;
class StillnessChecker {
  constructor(calibrationEyesFeatures) {
    const calibrationBBoxes = calibrationEyesFeatures.map(ef => ef.bboxes)

    this.stillnessMultiBBoxes = {};
    ['left', 'right'].forEach(side => {
      const sideBBoxes = calibrationBBoxes.map(ftr => ftr[side]).filter(x => !!x);
      if (sideBBoxes.length === 0) {
        throw new Error(`Missing bboxes for ${side} eye.`);
      }

      this.stillnessMultiBBoxes[side] = new _types_index_js__WEBPACK_IMPORTED_MODULE_0__.MultiBBox(sideBBoxes.map((
        bbox
      ) => _types_index_js__WEBPACK_IMPORTED_MODULE_0__.BBox.createResizedFromCenter(bbox, STILLNESS_RESIZE_FACTOR)));
    });
  }
  areEyesInOriginalPosition(eyesFeatures) {
    return ['left', 'right'].every((
      side
    ) => this.stillnessMultiBBoxes[side].contains(eyesFeatures.bboxes[side]));
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  if (typeof webgazer === 'undefined' || !window.webgazer) {
    console.error(
      'WebGazer was not found. Make sure the js file has been loaded.'
    );
    document.dispatchEvent(new Event('rastoc:webgazer-not-found'));
    return;
  }
  document.dispatchEvent(new Event('rastoc:webgazer-found'));
});

const state = {
  calibrating: false,
  // list of features corresponding to the ones from last frame each time a
  // calibration point was added
  calibrationEyesFeatures: [],
  // eye features from last frame
  lastFrameEyesFeatures: null,
  calibrationIsNeeded: true,
  events: null,
};

const mapCoordinateToGaze = ({ x, y }) => {
  if (!state.calibrating) {
    console.warn('Can not calibrate outside of calibration phases');
    return;
  }
  if (!state.lastFrameEyesFeatures) {
    console.warn('Calibration was not performed due to missing eye features.');
    return;
  }
  webgazer.recordScreenPosition(x, y, 'click');
  state.calibrationEyesFeatures.push(state.lastFrameEyesFeatures);
  document.dispatchEvent(new CustomEvent('rastoc:point-calibrated', {
    detail: { x, y },
  }));
};

document.addEventListener('webgazer:eye-features-update', ({
  detail: wgEyesFeature,
}) => {
  const eyeFeaturesJustWereAvailable = !!state.lastFrameEyesFeatures;
  state.lastFrameEyesFeatures = null;
  if (wgEyesFeature) {
    const eyesFeatures = EyesFeatures.fromWGEyesFeatures(wgEyesFeature);
    state.lastFrameEyesFeatures = eyesFeatures;
    document.dispatchEvent(new CustomEvent('rastoc:eye-features-update', {
      detail: eyesFeatures,
    }))
  }

  if (wgEyesFeature && !eyeFeaturesJustWereAvailable) {
    document.dispatchEvent(new Event('rastoc:eye-features-went-available'));
  }
  if (!wgEyesFeature && eyeFeaturesJustWereAvailable) {
    document.dispatchEvent(new Event('rastoc:eye-features-went-unavailable'));
  }
});

const startDecalibrationCriteriaCheck = () => {
  state.calibrationIsNeeded = false;
  const decalibrationDetectedHandler = () => {
    state.calibrationIsNeeded = true;
    document.removeEventListener('rastoc:stillness-position-lost', decalibrationDetectedHandler);
    document.removeEventListener('rastoc:resetting-calibration', calibrationResetHandler);
    document.dispatchEvent(new Event('rastoc:decalibration-detected'));
  };
  const calibrationResetHandler = () => {
    state.calibrationIsNeeded = true;
    document.removeEventListener('rastoc:stillness-position-lost', decalibrationDetectedHandler);
    document.removeEventListener('rastoc:resetting-calibration', calibrationResetHandler);
  };
  document.addEventListener('rastoc:stillness-position-lost', decalibrationDetectedHandler);
  document.addEventListener('rastoc:resetting-calibration', calibrationResetHandler);
};

const startMovementDetection = (stillnessChecker) => {
  let calibrationLost = false;
  let previousFrameWasOutOfPlace = false;
  const frameHandler = ({ detail: eyesFeatures }) => {
    const currentFrameIsOutOfPlace = !stillnessChecker.areEyesInOriginalPosition(
      eyesFeatures
    );

    if (previousFrameWasOutOfPlace && !currentFrameIsOutOfPlace) {
      document.dispatchEvent(new Event('rastoc:stillness-position-recovered'));
    } else if (!previousFrameWasOutOfPlace && currentFrameIsOutOfPlace) {
      document.dispatchEvent(new Event('rastoc:stillness-position-lost'));
    }
    previousFrameWasOutOfPlace = currentFrameIsOutOfPlace;
  }
  document.addEventListener('rastoc:eye-features-update', frameHandler);
  const finishUpHandler = () => {
    document.removeEventListener('rastoc:eye-features-update', frameHandler);
    document.removeEventListener('rastoc:resetting-calibration', finishUpHandler);
  }
  document.addEventListener('rastoc:resetting-calibration', finishUpHandler);
}

const showGazeEstimation = () => {
  webgazer.showPredictionPoints(true);
}
const hideGazeEstimation = () => {
  webgazer.showPredictionPoints(false);
}

const clickToGazeCalibrationHandler = ({ clientX, clientY }) => {
  mapCoordinateToGaze({
    x: clientX,
    y: clientY,
  })
};

const getPayloadLessHandler = (eventName) => () => {
  state.events.push({
    timestamp: (new Date).toISOString(),
    event_name: eventName,
  });
}
const eventsHandlers = [
  'rastoc:decalibration-detected',
  'rastoc:stillness-position-recovered',
  'rastoc:stillness-position-lost',
  'rastoc:resetting-calibration',
  'rastoc:calibration-started',
  'rastoc:calibration-succeeded',
  'rastoc:calibration-failed',
].map((eventName) => [eventName, getPayloadLessHandler(eventName)]).concat([
  [
    'rastoc:point-calibrated',
    ({ detail: { x, y } }) => state.events.push({
      timestamp: (new Date).toISOString(),
      event_name: 'rastoc:point-calibrated',
      x,
      y,
    }),
  ]
]);
const startTrackingEvents = () => {
  if (state.events !== null) {
    throw new Error('Events are already being tracked.');
  }
  state.events = [];
  eventsHandlers.forEach(([eventName, handler]) => {
    document.addEventListener(eventName, handler);
  })
};
const stopTrackingEvents = () => {
  eventsHandlers.forEach(([eventName, handler]) => {
    document.removeEventListener(eventName, handler);
  })
  const events = state.events;
  state.events = null;
  return events;
};

window.rastoc = {
  showGazeEstimation,
  hideGazeEstimation,
  startCalibrationPhase(calibrationType) {
    calibrationType = calibrationType || "click";
    if (!["click", "external"].includes(calibrationType)) {
      throw new Error(`calibration type (${calibrationType}) is not valid.`);
    }

    state.calibrating = true;
    document.dispatchEvent(new Event('rastoc:resetting-calibration'));
    webgazer.clearData();
    state.calibrationEyesFeatures = [];
    webgazer.resume();
    hideGazeEstimation();

    // If this action was started by a click event (eg, clicking a start button)
    // then the events being added here will be called once. Because of that,
    // the click listeners have to be added after this click event finishes.
    // Ideally something like setImmediate could be used here but it does not
    // yet seem to be supported by most browsers.
    setTimeout(() => {
      if (calibrationType === "click") {
        document.addEventListener('click', clickToGazeCalibrationHandler);
      }

      document.dispatchEvent(new Event('rastoc:calibration-started'));
    }, 0);

    let res;
    if (calibrationType === "external") {
      res = ({ x, y }) => {
        mapCoordinateToGaze(new _types_index_js__WEBPACK_IMPORTED_MODULE_0__.Point(x, y));
      };
    }
    return res;
  },
  endCalibrationPhase(calibrationType) {
    calibrationType = calibrationType || "click";
    if (!["click", "external"].includes(calibrationType)) {
      throw new Error(`calibration type (${calibrationType}) is not valid.`);
    }

    if (calibrationType === "click") {
      document.removeEventListener('click', clickToGazeCalibrationHandler);
    }

    let stillnessChecker;
    let correctlyCalibrated = false;
    if (state.calibrationEyesFeatures.length === 0) {
      console.error('calibration failed: no training points were provided')
    } else {
      try {
        webgazer.computeRegressionCoefficients();
        stillnessChecker = new StillnessChecker(state.calibrationEyesFeatures);
        correctlyCalibrated = true;
      } catch (e) {
        console.error('calibration failed:', e);
      }
    }

    if (correctlyCalibrated) {
      startMovementDetection(stillnessChecker);
      startDecalibrationCriteriaCheck();
      document.dispatchEvent(new CustomEvent('rastoc:calibration-succeeded', {
        detail: {
          stillnessMultiBBoxes: stillnessChecker.stillnessMultiBBoxes,
        },
      }));
    } else {
      document.dispatchEvent(new Event('rastoc:calibration-failed'));
    }
    state.calibrating = false;
  },
  get isCorrectlyCalibrated() {
    return !state.calibrationIsNeeded;
  },
  get calibrationPointsCount() {
    return state.calibrationEyesFeatures.length;
  },
  startTrackingEvents,
  stopTrackingEvents,
};

})();

/******/ })()
;