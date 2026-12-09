// scratch-vm/src/extensions/scratch3_[YOUR_EXTENSION_NAME_HERE]/index.js
const BlockType = require('../../extension-support/block-type');
const ArgumentType = require('../../extension-support/argument-type');
const Remote = require('./remote-library/remotelib');
const Runtime = require('../../engine/runtime');

/** para prueba */
const MathUtil = require('../../util/math-util');

// SVG of the Robobo logo to be displayed on the left hand menu, encoded as a URI
const RoboboIconURI = 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjxzdmcKICAgeG1sbnM6ZGM9Imh0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvIgogICB4bWxuczpjYz0iaHR0cDovL2NyZWF0aXZlY29tbW9ucy5vcmcvbnMjIgogICB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiCiAgIHhtbG5zOnN2Zz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciCiAgIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICAgaWQ9InN2ZzgiCiAgIHZlcnNpb249IjEuMSIKICAgdmlld0JveD0iMCAwIDUuMjkxNjY2OSA1LjI5MTY2NjciCiAgIGhlaWdodD0iMjAiCiAgIHdpZHRoPSIyMCI+CiAgPGRlZnMKICAgICBpZD0iZGVmczIiPgogICAgPGNsaXBQYXRoCiAgICAgICBjbGlwUGF0aFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIKICAgICAgIGlkPSJjbGlwUGF0aDQ1MjAiPgogICAgICA8cGF0aAogICAgICAgICBkPSJNIDE2LDE2IEggNTk1IFYgNzA3IEggMTYgWiIKICAgICAgICAgaWQ9InBhdGg0NTE4IiAvPgogICAgPC9jbGlwUGF0aD4KICAgIDxjbGlwUGF0aAogICAgICAgY2xpcFBhdGhVbml0cz0idXNlclNwYWNlT25Vc2UiCiAgICAgICBpZD0iY2xpcFBhdGg0NjI2Ij4KICAgICAgPHBhdGgKICAgICAgICAgZD0iTSAxNiwxNiBIIDU5NSBWIDcwNyBIIDE2IFoiCiAgICAgICAgIGlkPSJwYXRoNDYyNCIgLz4KICAgIDwvY2xpcFBhdGg+CiAgPC9kZWZzPgogIDxtZXRhZGF0YQogICAgIGlkPSJtZXRhZGF0YTUiPgogICAgPHJkZjpSREY+CiAgICAgIDxjYzpXb3JrCiAgICAgICAgIHJkZjphYm91dD0iIj4KICAgICAgICA8ZGM6Zm9ybWF0PmltYWdlL3N2Zyt4bWw8L2RjOmZvcm1hdD4KICAgICAgICA8ZGM6dHlwZQogICAgICAgICAgIHJkZjpyZXNvdXJjZT0iaHR0cDovL3B1cmwub3JnL2RjL2RjbWl0eXBlL1N0aWxsSW1hZ2UiIC8+CiAgICAgICAgPGRjOnRpdGxlPjwvZGM6dGl0bGU+CiAgICAgIDwvY2M6V29yaz4KICAgIDwvcmRmOlJERj4KICA8L21ldGFkYXRhPgogIDxnCiAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTQwMi44NzYwOSwtMzI3LjI4Njk5KSIKICAgICBpZD0ibGF5ZXIxIj4KICAgIDxnCiAgICAgICBpZD0iZzQ1MTIiCiAgICAgICB0cmFuc2Zvcm09Im1hdHJpeCgwLjM1Mjc3Nzc3LDAsMCwtMC4zNTI3Nzc3NywyMjguNjI1Miw0MzIuMDg5MykiPgogICAgICA8ZwogICAgICAgICBpZD0iZzQ2MjAiPgogICAgICAgIDxnCiAgICAgICAgICAgaWQ9Imc0NjIyIgogICAgICAgICAgIGNsaXAtcGF0aD0idXJsKCNjbGlwUGF0aDQ2MjYpIj4KICAgICAgICAgIDxnCiAgICAgICAgICAgICBpZD0iZzQ2MjgiCiAgICAgICAgICAgICB0cmFuc2Zvcm09InNjYWxlKDAuMTIpIiAvPgogICAgICAgIDwvZz4KICAgICAgPC9nPgogICAgICA8ZwogICAgICAgICB0cmFuc2Zvcm09Im1hdHJpeCgwLjA5MDg0MzY1LDAsMCwwLjA5MDg0MzY1LDQ1Mi4xNTA0MSwyNTYuNzM3MikiCiAgICAgICAgIGlkPSJnMzQiPgogICAgICAgIDxwYXRoCiAgICAgICAgICAgc3R5bGU9Im9wYWNpdHk6MTt2ZWN0b3ItZWZmZWN0Om5vbmU7ZmlsbDojMTRhNmZmO2ZpbGwtb3BhY2l0eToxO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDowLjMwODQwODE3O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjE7bWFya2VyOm5vbmUiCiAgICAgICAgICAgZD0ibSA1NDYuMjI3MzgsMzgyLjg5Mzc4IGMgLTEuMTYzNjIsMCAtMi4zMTM4MiwtMC4wNTU1IC0zLjQ1Njk3LC0wLjEzNjIgbCA5LjUzMzE3LC0zNi44NDM3NSBjIDEuMTY0MzgsLTQuNDk5NCAtMS4wMjQyLC05LjE5MjUzIC01LjIxOTI1LC0xMS4xOTI4NSAtNC44Mzg5MiwtMi4zMDczOCAtMTAuNjMxNTUsLTAuMjU2NTggLTEyLjkzODkyLDQuNTgxOTcgbCAtMTYuMzgyODUsMzQuMzU3OTUgYyAtMTIuMTU2NiwtOC44MjAxNSAtMjAuMDY5NywtMjMuMTMyMSAtMjAuMDY5ODUsLTM5LjMwMDMgdiAtNDYuNTkyMjUgYyAwLC0xLjA3MTc1IDAuODcwMywtMS45NDA5MyAxLjk0MjQyLC0xLjk0MDkzIGggNDYuNTkwODMgYyAyNi44MDQ4NSwwIDQ4LjUzNDY3LDIxLjcyODg2IDQ4LjUzNDY3LDQ4LjUzMzE4IDAsMjYuODA0MzMgLTIxLjcyODg1LDQ4LjUzMzE4IC00OC41MzMyNSw0OC41MzMxOCB6IG0gOC4yOTgzOCwtNTcuNzQ3MDggYyA3LjUwNTI1LDAgMTMuNTg5MzIsLTYuMDg0MDcgMTMuNTg5MzIsLTEzLjU4OTMyIDAsLTcuNTA1MjUgLTYuMDg0MDcsLTEzLjU4OTMzIC0xMy41ODkzMiwtMTMuNTg5MzMgLTcuNTA1MjUsMCAtMTMuNTg5MjUsNi4wODQwOCAtMTMuNTg5MzMsMTMuNTg5MzMgLTEuNWUtNCw3LjUwNTI1IDYuMDg0MDgsMTMuNTg5MzIgMTMuNTg5MzMsMTMuNTg5MzIgeiIKICAgICAgICAgICBpZD0icGF0aDQ1OTAiIC8+CiAgICAgICAgPHBhdGgKICAgICAgICAgICBzdHlsZT0ib3BhY2l0eToxO3ZlY3Rvci1lZmZlY3Q6bm9uZTtmaWxsOiMxNGE2ZmY7ZmlsbC1vcGFjaXR5OjE7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjAuMzA4NDA4MTc7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MTttYXJrZXI6bm9uZSIKICAgICAgICAgICBkPSJtIDUxNS4xNTM2OCw0MzcuMTc3OTUgYyAtMS40NDExMiwwIC0yLjkwNTU3LC0wLjE4MzMgLTQuMzY1MjIsLTAuNTYxIC05LjM0MTkzLC0yLjQxNzEgLTE0Ljk1NDcsLTExLjk0OTYgLTEyLjUzNzYsLTIxLjI5MTUyIDAuMjc5OTcsLTEuMDgyMSAwLjY2MjAyLC0yLjEzNiAxLjE0MjU1LC0zLjE0NDk4IGwgMTguMzY5MTUsLTM4LjUxOTU1IGMgNy4xMjI2LDUuMTY3NzMgMTUuNzAxODUsOC40NDEwMyAyNS4wMDc4NSw5LjA5NjY4IGwgLTEwLjY5MDQzLDQxLjMyMDM1IGMgLTIuMDM5MTcsNy44ODIzNSAtOS4xNDQzLDEzLjExMDYgLTE2LjkyNjMsMTMuMTAwMDIgeiIKICAgICAgICAgICBpZD0icGF0aDQ5MzMiIC8+CiAgICAgIDwvZz4KICAgIDwvZz4KICA8L2c+Cjwvc3ZnPgo=';

class Scratch3Robobo {
    constructor(runtime) {
        this.runtime = runtime;
        this.onClap = false;
        this.extensionId = 'robobo';  // The ID you specified in scratch-gui  
        this.runtime.on('ROBOBO_CONNECT_BUTTON_CLICK', this.connect.bind(this));
        this.runtime.on('ROBOBO_DISCONNECT_BUTTON_CLICK', this.disconnect.bind(this));
    }
    getInfo() {
        return {
            id: this.extensionId,
            //TO DO: changing Name changes the title on the side and above the blocks without breaking blocks
            name: 'Robobo',

            // All three colors should have the same hue but decreasing brightness!
            // If only color1 is specified, color2 and color3 will be picked automatically
            color1: '#5A73F2', // Fill color 
            color2: '#4C61CD', // Fill color for droppable menu (darker than color1)
            // color3: // Stroke color (Darkest color)

            // To add an icon to the side of all blocks in the extension:
            // blockIconURI: 'adfajsf',
            // this will also add an icon to the side menu, unless otherwise specified with menuIconURI


            //maybe also add docsURI? not sure what it does tho

            // maybe could add func attribute and use global functions instead of opcodes/methods?

            // // This adds the little exclaimation mark next to robobo header
            // // but I don't know if I can actually change the content of the popup window
            // TODO: look at connectin-modal to see if can change?
            // showStatusButton: true,
            // Add an icon to the left hand menu
            menuIconURI: RoboboIconURI,
    
            blocks: [
                {
                    opcode: 'baseActuationTitle',
                    text: 'BASE ACTUATION BLOCKS',
                    // TODO: If you change blocktype to an invalid one, it makes a hat block that can't attach anything to it
                    blockType: BlockType.HAT,
                    arguments: {
                    }
                },
                {
                    opcode: 'stopMotors',
                    text: 'Stop [MOTOR] motors',
                    blockType: BlockType.COMMAND,
                    arguments: {
                        MOTOR: {
                            type: ArgumentType.STRING,
                            defaultValue: 'all',
                            menu: 'stopmotorsmenu',
                        },
                    }
                },
                {
                    opcode: 'moveWheels',
                    text: 'Move wheels with speed R:[SPEEDR] L:[SPEEDL]',
                    blockType: BlockType.COMMAND,
                    arguments: {
                        SPEEDR: {
                            type: ArgumentType.STRING,
                            defaultValue: '10'
                        },
                        SPEEDL: {
                            type: ArgumentType.STRING,
                            defaultValue: '10'
                        }
                    }
                },
                {
                    opcode: 'moveWheelsByTime',
                    text: 'Move wheels with speed R:[SPEEDR] L:[SPEEDL] for [TIME] seconds and wait: [WAIT]',
                    blockType: BlockType.COMMAND,
                    arguments: {
                        SPEEDR: {
                            type: ArgumentType.STRING,
                            defaultValue: '10'
                        },
                        SPEEDL: {
                            type: ArgumentType.STRING,
                            defaultValue: '10'
                        },
                        TIME: {
                            type: ArgumentType.STRING,
                            defaultValue: '1'
                        },
                        WAIT: {
                            type: ArgumentType.STRING,
                            menu: 'booleanmenu',
                            defaultValue: 'true'
                        }
                    }
                },
                {
                    opcode: 'moveWheelsByDegrees',
                    text: 'Move wheels [WHEELS] with speed [SPEED] by [DEGREES] degrees',
                    blockType: BlockType.COMMAND,
                    arguments: {
                        WHEELS: {
                            type: ArgumentType.STRING,
                            menu: 'wheeldegreesmenu',
                            defaultValue: 'both'
                        },
                        SPEED: {
                            type: ArgumentType.STRING,
                            defaultValue: '10'
                        },
                        DEGREES: {
                            type: ArgumentType.STRING,
                            defaultValue: '180'
                        }
                    }
                },
                {
                    opcode: 'movePanTo',
                    text: 'Move pan to position [POSITION] with speed [SPEED] and wait [WAIT]',
                    blockType: BlockType.COMMAND,
                    arguments: {
                        POSITION: {
                            type: ArgumentType.STRING,
                            defaultValue: '0'
                        },
                        SPEED: {
                            type: ArgumentType.STRING,
                            defaultValue: '10'
                        },
                        WAIT: {
                            type: ArgumentType.STRING,
                            menu: 'booleanmenu',
                            defaultValue: 'true'
                        }
                    }
                },
                {
                    opcode: 'moveTiltTo',
                    text: 'Move tilt to position [POSITION] with speed [SPEED] and wait [WAIT]',
                    blockType: BlockType.COMMAND,
                    arguments: {
                        POSITION: {
                            type: ArgumentType.STRING,
                            defaultValue: '90'
                        },
                        SPEED: {
                            type: ArgumentType.STRING,
                            defaultValue: '10'
                        },
                        WAIT: {
                            type: ArgumentType.STRING,
                            menu: 'booleanmenu',
                            defaultValue: 'true'
                        }
                    }
                },
                {
                    opcode: 'setLedColorTo',
                    text: 'Set led [LED] to color [COLOR]',
                    blockType: BlockType.COMMAND,
                    arguments: {
                        LED: {
                            type: ArgumentType.STRING,
                            defaultValue: 'all',
                            menu: 'ledsmenu',
                        },
                        COLOR: {
                            type: ArgumentType.STRING,
                            defaultValue: 'blue',
                            menu: 'colormenu',
                        }
                    }
                },
                '---',
                {
                    opcode: 'baseSensingTitle',
                    text: 'BASE SENSING BLOCKS',
                    blockType: BlockType.HAT,
                    arguments: {
                    }
                },
                {
                    opcode: 'readWheelPosition',
                    text: 'Read [WHEEL] wheel position',
                    blockType: BlockType.REPORTER,
                    arguments: {
                        WHEEL: {
                            type: ArgumentType.STRING,
                            defaultValue: 'right',
                            menu: 'wheelmenu',
                        },
                        TIME: {
                            type: ArgumentType.STRING,
                            defaultValue: '1'
                        },

                        WAIT: {
                            type: ArgumentType.STRING,
                            menu: 'booleanmenu',
                            defaultValue: 'true'
                        }
                    }
                },
                {
                    opcode: 'readWheelSpeed',
                    text: 'Read [WHEEL] wheel speed',
                    blockType: BlockType.REPORTER,
                    arguments: {
                        WHEEL: {
                            type: ArgumentType.STRING,
                            defaultValue: 'right',
                            menu: 'wheelmenu',
                        },

                    }
                },
                {
                    opcode: 'resetWheelEncoders',
                    text: 'Reset wheel encoders',
                    blockType: BlockType.COMMAND,

                },
                {
                    opcode: 'readPanPosition',
                    text: 'Read pan position',
                    blockType: BlockType.REPORTER,

                },
                {
                    opcode: 'readTiltPosition',
                    text: 'Read tilt position',
                    blockType: BlockType.REPORTER,

                },
                {
                    opcode: 'readIRSensor',
                    text: 'Read ir [SENSOR] sensor value',
                    blockType: BlockType.REPORTER,
                    arguments: {
                        SENSOR: {
                            type: ArgumentType.STRING,
                            defaultValue: 'Front-C',
                            menu: 'irmenu',
                        },
                    }
                },
                '---',
                {
                    opcode: 'smartphoneActuationTitle',
                    text: 'SMARTPHONE ACTUATION BLOCKS',
                    blockType: BlockType.HAT,
                    arguments: {
                    }
                },
                {
                    opcode: 'setEmotionTo',
                    text: 'Set Robobo emotion to [EMOTION]',
                    blockType: BlockType.COMMAND,
                    arguments: {
                        EMOTION: {
                            type: ArgumentType.STRING,
                            defaultValue: 'normal',
                            menu: 'emotionsmenu',
                        },

                    }
                },
                {
                    opcode: 'sayText',
                    text: 'Say [TEXT] and wait [WAIT]',
                    blockType: BlockType.COMMAND,
                    arguments: {
                        TEXT: {
                            type: ArgumentType.STRING,
                            defaultValue: 'Hola mundo'
                        },

                        WAIT: {
                            type: ArgumentType.STRING,
                            menu: 'booleanmenu',
                            defaultValue: 'true'
                        }
                    }
                },
                {
                    opcode: 'playSound',
                    text: 'Play [SOUND] sound',
                    blockType: BlockType.COMMAND,
                    arguments: {
                        SOUND: {
                            type: ArgumentType.STRING,
                            defaultValue: 'purr',
                            menu: 'soundmenu',
                        },
                    }
                },
                {
                    opcode: 'playNote',
                    text: 'Play note [NOTE] for [TIME] seconds and wait [WAIT]',
                    blockType: BlockType.COMMAND,
                    arguments: {
                        NOTE: {
                            type: ArgumentType.NOTE,
                            defaultValue: '40'
                        },
                        TIME: {
                            type: ArgumentType.STRING,
                            defaultValue: '1'
                        },

                        WAIT: {
                            type: ArgumentType.STRING,
                            menu: 'booleanmenu',
                            defaultValue: 'true'
                        }
                    }
                },
                '---',
                {
                    opcode: 'smartphoneSensingTitle',
                    text: 'SMARTPHONE SENSING BLOCKS',
                    blockType: BlockType.HAT,
                    arguments: {
                    }
                },
                {
                    opcode: 'readBatteryLevel',
                    text: 'Read  [BATTERY] battery level',
                    blockType: BlockType.REPORTER,
                    arguments: {
                        BATTERY: {
                            type: ArgumentType.STRING,
                            defaultValue: 'base',
                            menu: 'batterymenu',
                        },

                    }
                },
                {
                    opcode: 'readFaceSensor',
                    text: 'Read  face sensor [TYPE]',
                    blockType: BlockType.REPORTER,
                    arguments: {
                        TYPE: {
                            type: ArgumentType.STRING,
                            defaultValue: 'x',
                            menu: 'facemenu',
                        },
                    }
                },
                // {
                //     opcode: 'resetFaceSensor',
                //     text: 'Reset face sensor',
                //     blockType: BlockType.COMMAND,

                // },
                {
                    opcode: 'readClapCounter',
                    text: 'Read  clap counter',
                    blockType: BlockType.REPORTER,
                },
                {
                    opcode: 'resetClapCounter',
                    text: 'Reset clap counter',
                    blockType: BlockType.COMMAND,
                },
                {
                    opcode: 'readLastNote',
                    text: 'Read  last note [TYPE] ',
                    blockType: BlockType.REPORTER,
                    arguments: {
                        TYPE: {
                            type: ArgumentType.STRING,
                            defaultValue: 'note',
                            menu: 'notemenu',
                        },
                    }
                },
                {
                    opcode: 'resetLastNote',
                    text: 'Reset last note',
                    blockType: BlockType.COMMAND,

                },
                {
                    opcode: 'readColorBlob',
                    text: 'Read  [COLOR] blob [TYPE]',
                    blockType: BlockType.REPORTER,
                    arguments: {

                        COLOR: {
                            type: ArgumentType.STRING,
                            defaultValue: 'green',
                            menu: 'blobcolormenu',
                        },
                        TYPE: {
                            type: ArgumentType.STRING,
                            defaultValue: 'x',
                            menu: 'blobmenu',
                        },

                    }
                },
                // {
                //     opcode: 'resetColorBlobs',
                //     text: 'Reset color blobs',
                //     blockType: BlockType.COMMAND,

                // },
                {
                    opcode: 'setColorBlobDetectionActive',
                    text: 'Set active blobs R:[RED], G:[GREEN], B:[BLUE], C:[CUSTOM]',
                    blockType: BlockType.COMMAND,
                    arguments: {

                        RED: {
                            type: ArgumentType.STRING,
                            defaultValue: 'false',
                            menu: 'booleanmenu',
                        },
                        GREEN: {
                            type: ArgumentType.STRING,
                            defaultValue: 'true',
                            menu: 'booleanmenu',
                        },
                        BLUE: {
                            type: ArgumentType.STRING,
                            defaultValue: 'false',
                            menu: 'booleanmenu',
                        },
                        CUSTOM: {
                            type: ArgumentType.STRING,
                            defaultValue: 'false',
                            menu: 'booleanmenu',
                        },
                    }
                },
                {
                    opcode: 'readFlingSensor',
                    text: 'Read fling sensor',
                    blockType: BlockType.REPORTER,

                },
                {
                    opcode: 'resetFlingSensor',
                    text: 'Reset fling sensor',
                    blockType: BlockType.COMMAND,

                },
                {
                    opcode: 'readTapSensor',
                    text: 'Read  tap on [TYPE]',
                    blockType: BlockType.REPORTER,
                    arguments: {


                        TYPE: {
                            type: ArgumentType.STRING,
                            defaultValue: 'x',
                            menu: 'tapmenu',
                        },
                    }
                },
                {
                    opcode: 'resetTapSensor',
                    text: 'Reset tap sensor',
                    blockType: BlockType.COMMAND,

                },
                {
                    opcode: 'readAccelerationSensor',
                    text: 'Read  acceleration on [TYPE] axis',
                    blockType: BlockType.REPORTER,
                    arguments: {
                        TYPE: {
                            type: ArgumentType.STRING,
                            defaultValue: 'x',
                            menu: 'accelerationmenu',
                        },
                    }
                },
                {
                    opcode: 'readOrientationSensor',
                    text: 'Read  orientation on [TYPE] axis',
                    blockType: BlockType.REPORTER,
                    arguments: {
                        TYPE: {
                            type: ArgumentType.STRING,
                            defaultValue: 'yaw',
                            menu: 'orientationmenu',
                        },

                    }
                },
                {
                    opcode: 'readBrightnessSensor',
                    text: 'Read brightness sensor',
                    blockType: BlockType.REPORTER,

                },
                {
                    opcode: 'readQR',
                    text: 'Read  QR [TYPE]',
                    blockType: BlockType.REPORTER,
                    arguments: {
                        TYPE: {
                            type: ArgumentType.STRING,
                            defaultValue: 'id',
                            menu: 'qrmenu',
                        },

                    }
                },
                // {
                //     opcode: 'resetQR',
                //     text: 'Reset QR',
                //     blockType: BlockType.COMMAND,

                // },
                {
                    opcode: 'readDetectedObject',
                    text: 'Read [OBJECT] object [PROPERTY]',
                    blockType: BlockType.REPORTER,
                    arguments: {
                        OBJECT: {
                            type: ArgumentType.STRING,
                            // TODO: change default to 'bottle' once sim is fixed
                            defaultValue: 'apple',
                            menu: 'objectmenu',
                        },
                        PROPERTY: {
                            type: ArgumentType.STRING,
                            defaultValue: 'x',
                            menu: 'detectedobjectmenu',
                        }
                    }
                },
                // {
                //     // Functions the same as the previous block except no dropdown so can use
                //     // with variables
                //     // "" is treated as "any" b/c otherwise it would pull the values for "no object detected"
                //     opcode: 'readDetectedObjectOpen',
                //     text: 'Read [OBJECT] object [PROPERTY]',
                //     blockType: BlockType.REPORTER,
                //     arguments: {
                //         OBJECT: {
                //             type: ArgumentType.STRING,
                //             defaultValue: 'my var',
                //         },
                //         PROPERTY: {
                //             type: ArgumentType.STRING,
                //             defaultValue: 'x',
                //             menu: 'detectedobjectmenu'
                //         }
                //     }

                // },
                {
                  opcode: 'startObjectDetection',
                  text: 'Activate object recognition',
                  blockType: BlockType.COMMAND,
                },
                {
                    opcode: 'stopObjectDetection',
                    // TODO: say turn off or just stop?
                    text: "Turn off object recognition",
                    blockType: BlockType.COMMAND,
                },
                '---',
                {
                    opcode: 'onClapDetected',
                    text: 'When clap is detected',
                    blockType: BlockType.HAT,
                },
                /*                
                                {
                                    opcode: 'onTalkEnded',
                                    text: 'When speech ends',
                                    blockType: BlockType.HAT,                   
                                },
                */
                {
                    opcode: 'onBlobDetected',
                    text: 'When a color blob is detected',
                    blockType: BlockType.HAT,
                },
                /*                
                                {
                                    opcode: 'onLowBaseBattDetected',
                                    text: 'When low base battery leve is detected',
                                    blockType: BlockType.HAT,                   
                                },
                                {
                                    opcode: 'onLowPhoneBattDetected',
                                    text: 'When low phone battery leve is detected',
                                    blockType: BlockType.HAT,                   
                                },
                */
                {
                    opcode: 'onLostFaceDetected',
                    text: 'When a face is lost',
                    blockType: BlockType.HAT,
                },
                {
                    opcode: 'onNewFaceDetected',
                    text: 'When a face is detected',
                    blockType: BlockType.HAT,
                },
                {
                    opcode: 'onTapDetected',
                    text: 'When a tap is detected',
                    blockType: BlockType.HAT,
                },
                {
                    opcode: 'onFlingDetected',
                    text: 'When a fling is detected',
                    blockType: BlockType.HAT,
                },
                {
                    opcode: 'onNoteDetected',
                    text: 'When a note is detected',
                    blockType: BlockType.HAT,
                },
                {
                    opcode: 'onQrDetected',
                    text: 'When a QR code is detected',
                    blockType: BlockType.HAT,
                },
                {
                    opcode: 'onQrAppear',
                    text: 'When a QR code appears',
                    blockType: BlockType.HAT,
                },
                {
                    opcode: 'onQrDisappear',
                    text: 'When a QR code disappears',
                    blockType: BlockType.HAT,
                },
                // {
                //     opcode: 'onObjectDetected',
                //     // Todo: is the text too wordy?
                //     // Right now, this continually triggers when any object is detected
                //     text: 'When [OBJECT] object is detected',
                //     blockType: BlockType.HAT,
                //     arguments: {
                //         OBJECT: {
                //             type: ArgumentType.STRING,
                //             defaultValue: 'apple',
                //             menu: 'objectmenu',
                //         }
                //     }
                // },
                {   // This block will only trigger if the label of an object
                    // is different from the label of the previous detected object
                    opcode: 'onNewObjectAppears',
                    text: 'When a new object appears',
                    blockType: BlockType.HAT,
                },
            ],
            menus: {
                // Required: an identifier for this menu, unique within this extension.
                booleanmenu: [
                    'true', 'false'
                ],
                ledsmenu: [
                    'Front-C', 'Front-L', 'Front-LL', 'Front-R', 'Front-RR', 'Back-L', 'Back-R', 'all'
                ],
                colormenu: [
                    'off', 'white', 'red', 'blue', 'cyan', 'magenta', 'yellow', 'green', 'orange'
                ],
                emotionsmenu: [
                    'happy', 'laughing', 'surprised', 'sad', 'angry', 'normal', 'sleeping', 'tired', 'afraid'
                ],
                soundmenu: [
                    'moan', 'purr', "angry", "approve", "disapprove", "discomfort", "doubtful", "laugh", "likes", "mumble", "ouch", "thinking"
                ],
                stopmotorsmenu: [
                    'all', 'wheels', 'pan', 'tilt'
                ],
                wheelmenu: [
                    'right', 'left'
                ],
                wheeldegreesmenu: [
                    'both', 'left', 'right'
                ],
                irmenu: [
                    'Front-C', 'Front-L', 'Front-LL', 'Front-R', 'Front-RR', 'Back-C', 'Back-L', 'Back-R'
                ],
                batterymenu: [
                    'base', 'phone'
                ],
                facemenu: [
                    'x', 'y', 'size', 'distance'
                ],
                blobmenu: [
                    'x', 'y', 'area'
                ],
                notemenu: [
                    'note', 'duration'
                ],
                blobcolormenu: [
                    'red', 'green', 'blue', 'custom'
                ],
                tapmenu: [
                    'x', 'y', 'zone'
                ],
                accelerationmenu: [
                    'x', 'y', 'z'
                ],
                orientationmenu: [
                    'yaw', 'pitch', 'roll'
                ],
                qrmenu: [
                    'id', 'x', 'y', 'size'
                ],
                // objectmenu: [
                //     // TODO: make sure it's up to date with sim
                //     'apple','orange', 'bottle', 'cup', 'bowl', 'dog', 'book', 'person', 'robobo', 'most confident', 'biggest', 'most relevant', 'latest'
                // ],
                objectmenu: {
                    acceptReporters: true,
                    items: ['apple','orange', 'bottle', 'cup', 'bowl', 'dog', 'book', 'person', 'robobo', 'most confident', 'biggest', 'most relevant', 'latest']
                },
                detectedobjectmenu: [
                    'x', 'y', 'size', 'confidence', 'label'
                ],

            },
        };
    }
    exponent(args, util) {
        const { BASE, POWER } = args;
        return Math.pow(BASE, POWER);
    }

    /**
     * This method is executed when a connection click event is trigger 
     */
    connect(args, util) {
        this.ip = this.runtime.roboboIP;
        this.remote = new Remote(this.ip, '');

        return new Promise(resolve => {
            this.remote.registerCallback('onConnectionChanges', arg => {
                this.connectionState = arg;
                console.log('conection changed: ');
                console.log(arg);
                if (arg == 2) {
                    this.runtime.roboboConnectionStablished();
                } else {
                    this.runtime.roboboDisconnectButtonClick();
                }
                resolve();
            })
            this.remote.registerCallback('talkCallback', () => { this.talkEnded = true; });
            this.remote.registerCallback('onNewClap', () => { this.clapDetected = true; });
            this.remote.registerCallback('onNewBlob', () => { this.blobDetected = true; });
            this.remote.registerCallback('onLowBatt', () => { this.lowBaseBattDetected = true; });
            this.remote.registerCallback('onLowOboBatt', () => { this.lowPhoneBattDetected = true; });
            this.remote.registerCallback('onLostFace', () => { this.lostFaceDetected = true; });
            this.remote.registerCallback('onNewFace', () => { this.newFaceDetected = true; });
            this.remote.registerCallback('onFall', () => { this.fallDetected = true; });
            this.remote.registerCallback('onGap', () => { this.gapDetected = true; });
            this.remote.registerCallback('onNewTap', () => { this.tapDetected = true; });
            this.remote.registerCallback('onNewFling', () => { this.flingDetected = true; });
            this.remote.registerCallback('onError', () => { });
            this.remote.registerCallback('onPhrase', () => { });
            this.remote.registerCallback('onNewNote', () => { this.noteDetected = true; });
            this.remote.registerCallback('onQR', () => { this.qrDetected = true; });
            this.remote.registerCallback('onQRAppear', () => { this.qrAppear = true; });
            this.remote.registerCallback('onQRDisappear', () => { this.qrDisappear = true; });
            // this.remote.registerCallback('onObject', () => { this.objectDetected = true; });
            this.remote.registerCallback('onObjectAppear', () => { this.objectAppear = true; });
            this.remote.connect();

            //Subscribes to "PROJECT_STOP_ALL" event (stop button on gui)
            // When the stop button is pressed, the Robobo motors will be stopped      
            this.runtime.on('PROJECT_STOP_ALL', this.stopAllMotors.bind(this));
        });
    }

    disconnect(args, util) {
        return new Promise(resolve => {
            this.remote.registerCallback('onConnectionChanges', arg => {
                this.connectionState = arg;
                resolve();
            })
            this.remote.closeConnection();
        });
    }

    isConnected() {
        return this.remote.isConnected();
    }


    // TODO: move these to where they should actually go in stack
    // TODO: Add proper docstrings
    readDetectedObject(args, util) {
        //TODO: clean up the special cases!!!
        // and change this "let" back to "const" if I move stuff to backend
        let { OBJECT, PROPERTY } = args;
        //'most confident', 'biggest', 'most relevant'
        if (OBJECT == 'most confident') {
            OBJECT = this.remote.findObjectByMetric(this.remote.compConfidence)['label']
        }
        else if (OBJECT == 'biggest') {
            OBJECT = this.remote.findObjectByMetric(this.remote.compSize)['label']
        }
        else if (OBJECT == 'most relevant') {
            OBJECT = this.remote.findObjectByMetric(this.remote.compRelevance)['label']
        };

        return this.getDetectedObjectProperties(OBJECT, PROPERTY)
    }

    // readDetectedObjectOpen(args, util) {
    //     let { OBJECT, PROPERTY } = args;
    //     OBJECT = OBJECT.toLowerCase()
    //     return this.getDetectedObjectProperties(OBJECT, PROPERTY)
    // }

    getDetectedObjectProperties(OBJECT, PROPERTY) {
        // helper function for the two read object fncns
        switch (PROPERTY) {
            case 'label':
                return this.remote.getObjectLabel(OBJECT);

                // Test functions
                //return this.remote.readDetectedObject()
                //return this.remote.readObjectList();
                //return this.remote.readObjectDict();
            case 'x':
                return this.remote.getObjectCoord(OBJECT, PROPERTY);
            case 'y':
                return this.remote.getObjectCoord(OBJECT, PROPERTY);
            case 'size':
                return this.remote.getObjectSize(OBJECT);
            case 'confidence':
                return this.remote.getObjectConfidence(OBJECT);
            default:
                return this.remote.getObjectCoord(OBJECT, 'x');
        }        
    }

    startObjectDetection(args, util){
        // Do I need args and util for this???
        this.remote.startObjectDetection();
    }

    stopObjectDetection(args, util){
        this.remote.stopObjectDetection();

    }

    // onObjectDetected(args) {
    //     // TODO: it's kind of messy that I have filtering here for this block but 
    //     // filtering in remotelib for readDetectedObject (also having to use 'any' to read
    //     // the current label stored in statusmap); should I make the blocks more constent?
    //     const { OBJECT } = args;

    //     if (this.objectDetected) {
    //         // always reset the object detection
    //         this.objectDetected = false;
    //         // but only return True if the detected object actually matches the target
    //         // or if any object is okay
    //         if ((this.remote.getObjectConfidence(OBJECT) > 0) || (OBJECT == 'any')) {
    //             return true;
    //         } else {
    //             return false;
    //         }
    //     } else {
    //         return false;
    //     } // Trigger as long as object is in frame
    // } 

    onNewObjectAppears() {
        if (this.objectAppear) {
            this.objectAppear = false;
            return true;
        } else {
            return false;
        }
    }
    /// End object detection blocks




    baseActuationTitle(args, util) {

    }

    baseSensingTitle(args, util) {

    }

    smartphoneActuationTitle(args, util) {

    }

    smartphoneSensingTitle(args, util) {

    }

    /**
     * This method is called when the 'PROJECT_STOP_ALL' event is triggered
     */
    stopAllMotors() {
        this.remote.stopWheels();
        this.remote.stopPan();
        this.remote.stopTilt();
    }

    /** Stops the movement of the motors
     */
    stopMotors(args, util) {
        const { MOTOR } = args;
        switch (MOTOR) {
            case 'wheels':
                this.remote.stopWheels();
                break;
            case 'pan':
                this.remote.stopPan();
                break;
            case 'tilt':
                this.remote.stopTilt();
                break;
            default:
                this.remote.stopWheels();
                this.remote.stopPan();
                this.remote.stopTilt();
                break;
        }
    }

    /** Starts moving the wheels of the robot at the specified speed.
     * 
     * @param {integer} speedR Speed factor for the right wheel [-100 - 100]
     * @param {integer} speedL Speed factor for the right wheel [-100 - 100]
    */
    moveWheels(args, util) {
        const { SPEEDR, SPEEDL } = args;

        this.remote.moveWheelsSeparated(SPEEDL, SPEEDR, 2147483647);
    }

    /** Moves the wheels of the robot at the specified speeds during the specified time.
     * This functions is blocking, it doesn't returns the control until the movement
     * is finished.
     * 
     * @param {integer} speedR Speed factor for the right wheel [-100..100]
     * @param {integer} speedL Speed factor for the right wheel [-100..100]
     * @param {integer} time Time duration of the movement in seconds
     */
    moveWheelsByTime(args, util) {
        const { SPEEDR, SPEEDL, TIME, WAIT } = args;

        /** prueba sobre target --> sprite seleccionado */
        const steps = 20;
        const radians = MathUtil.degToRad(90 - util.target.direction);
        const dx = steps * Math.cos(radians);
        const dy = steps * Math.sin(radians);
        util.target.setXY(util.target.x + dx, util.target.y + dy);
        /** */

        if (WAIT == 'true') {
            return new Promise(resolve => {

                this.remote.moveWheelsSeparatedWait(SPEEDL, SPEEDR, TIME, resolve);

                unlock = false;
            })
        }
        else {
            this.remote.moveWheelsSeparated(SPEEDL, SPEEDR, TIME);
        }
    }

    /** Moves the wheels of the robot by some degress at the specified speed.
     * This functions is blocking, it doesn't returns the control until the movement
     * is finished.
     * 
     * @param {string} wheel - Wheels to move [left | right | both]
     * @param {string} speed  - Speed factor [-100..100]
     * @param {string} degrees - Degress to move the wheel
     * 
     */
    moveWheelsByDegrees(args, util) {
        const { WHEELS, SPEED, DEGREES } = args;
        return new Promise(resolve => {
            this.remote.moveWheelsByDegree(WHEELS, DEGREES, SPEED, resolve);
            unlock = false;
        })
    }

    /** Moves the PAN of the base to the specified position at the specified speed
     * 
     * @param {integer} position Position in degress of the PAN [-160..160]
     * @param {integer} speed  Speed factor [0..100]
     */
    movePanTo(args, util) {
        const { POSITION, SPEED, WAIT } = args;

        if (WAIT == 'true') {
            return new Promise(resolve => {
                this.remote.movePanWait(Number(POSITION), SPEED, resolve);
            });
        }
        else {
            this.remote.movePan(Number(POSITION), SPEED);
        }
    }

    /** Moves the TILT of the base to the specified position at the specified speed and
     * waits until the movement has finished.
     * 
     * @param {integer} position Position in degress of the TILT [5..105]
     * @param {integer} speed  Speed factor [0..100]
     */
    moveTiltTo(args, util) {
        const { POSITION, SPEED, WAIT } = args;

        if (WAIT == 'true') {
            return new Promise(resolve => {
                this.remote.moveTiltWait(POSITION, SPEED, resolve);
            });
        }
        else {
            this.remote.moveTilt(POSITION, SPEED);
        }
    }


    /** Changes the color of a LED of the base
     * 
     * @param {string} led The ID of the led ['Front-C','Front-L','Front-LL','Front-R','Front-RR','Back-L','Back-R','all']
     * @param {string} color The new color ['off','white','red','blue','cyan','magenta','yellow','green','orange']
     */
    setLedColorTo(args, util) {
        const { LED, COLOR } = args;

        this.remote.setLedColor(`${LED}`, COLOR);
    }

    /** Changes the emotion of showed by the face of Robobo
     *  
     * @param {string} emotion One of ['happy','laughing','surprised','sad','angry','normal','sleeping','tired','afraid']
     */
    setEmotionTo(args, util) {
        const { EMOTION } = args;

        this.remote.changeEmotion(EMOTION);
    }


    /** Commands the robot say the specified text 
     * 
     * @param {string} text The text to say
     */
    sayText(args, util) {
        const { TEXT, WAIT } = args;

        if (WAIT == 'true') {
            return new Promise(resolve => {
                this.remote.talk(TEXT, resolve);
            });
        } else {
            this.remote.talk(TEXT, () => (a = 1));

        }
    }

    /** Commands the robot to play the specified emotion sound
     * 
     * @param {string} sound One of ['moan','purr',"angry","approve","disapprove","discomfort","doubtful","laugh","likes","mumble","ouch","thinking","various"]
     */
    playSound(args, util) {
        const { SOUND } = args;

        this.remote.playEmotionSound(SOUND);
    }

    /** Commands the robot to play a musical note
     *  
     * @param {integer} note Musical note index [48..72]. Anglo-Saxon notation is used and there are 25 possible notes with the following basic correspondence. Any integer between 48 and 72.
     * @param {integer} time Duration of the note in seconds (decimals can be used to used, like 0.2 or 0.5) 
     */
    playNote(args, util) {
        const { NOTE, TIME, WAIT } = args;
        console.log(args);
        if (WAIT == 'true') {
            return new Promise(resolve => {
                this.remote.playNote(NOTE, TIME * 1000);
                setTimeout(resolve, TIME * 1000)
            })
        }
        else {
            this.remote.playNote(NOTE, TIME * 1000);
            //the Robobo remote expects millis        
        }
    }

    /** Returns the position of the wheel in degrees
 *  
 * @param {string} wheel - One of [left, right]
 * @returns the position of the wheel in degress
 */
    readWheelPosition(args, util) {
        const { WHEEL } = args;
        return this.remote.getWheel(WHEEL, 'position');
    }

    /** Returns the position of the wheel in degrees
 *  
 * @param {string} wheel - One of [left, right]
 * @returns the speed of the wheel 
 */
    readWheelSpeed(args, util) {
        const { WHEEL } = args;

        return this.remote.getWheel(WHEEL, 'speed');
    }


    /**
     * Resets the encoders of the wheels
     */
    resetWheelEncoders(args, util) {
        this.remote.resetEncoders();
    }


    /** Returns the current position of the PAN
     * 
     * @returns the current position of the pan
     */
    readPanPosition(args, util) {
        return this.remote.getPan();
    }

    /** Returns the current position of the TILT
     * 
     * @returns the current position of the tilt
     */
    readTiltPosition(args, util) {
        return this.remote.getTilt();
    }

    /** Returns the current value sensed by the specified IR
     *  
     * @param {string} sensor One of ['Front-C','Front-L','Front-LL','Front-R','Front-RR','Back-C','Back-L','Back-R'] 
     * @returns {integer} the current value of the IR
     */
    readIRSensor(args, util) {
        const { SENSOR } = args;
        return this.remote.getIRValue(SENSOR);
    }

    /** Returns the battery level of the base or the smartphone
     *  
     * @param {string} device One of 'base' or 'smartphone'
     * @returns {integer} the battery level of the base or the smartphone
     */
    readBatteryLevel(args, util) {
        const { BATTERY } = args;
        if (BATTERY == 'base') {
            return this.remote.checkBatt();
        } else {
            return this.remote.checkOboBatt();
        }
    }

    /** Returns the position and distance of the last face detected by the robot
     * 
     * Example of use:
     * let face = robobo.readFaceSensor();
     * console.log(face.distance); //the distance to the person
     * console.log(face.x); //the position of the face in X axis
     * console.log(fase.y); //the position of the face in Y axis
     * 
     * @returns the position and distance of the last face detected by the robot
     */
    readFaceSensor(args, util) {
        const { TYPE } = args;

        if (TYPE == 'distance') {
            return this.remote.getFaceDist();
        } else if (TYPE == 'size') {
            return this.remote.getFaceSize();
        } else if (TYPE == 'x') {
            return this.remote.getFaceCoord('x');
        } else {
            return this.remote.getFaceCoord('y');
        }

    }

    /** Resets the face sensor.
     * After this function, and until a new face is detected, the face sensor
     * will return 0 as values for distance, x and y position.
     */
    // resetFaceSensor(args, util) {
    //     this.remote.resetFaceSensor();
    // }

    /** Returns the number of claps registered since the last reset
     *
     *
     * @returns {Integer} Clap counter
     * @memberof Robobo
     */
    readClapCounter(args, util) {
        return this.remote.getClaps();
    }
    /** Resets the clap counter
     *
     *
     * @memberof Robobo
     */
    resetClapCounter(args, util) {
        this.remote.resetClapSensor();
    }

    /** Returns the last note detected by the note sensor
     *
     *
     * @returns Name (note) and duration (duration) of the last note
     * @memberof Robobo
     */
    readLastNote(args, util) {
        const { TYPE } = args;

        if (TYPE == 'note') {
            return this.remote.getLastNote()
        }
        else {
            return this.remote.getLastNoteDuration()
        }
    }

    /** Resets the last note registered by the note sensor
     *
     *
     * @memberof Robobo
     */
    resetLastNote() {
        this.remote.resetNoteSensor();
    }

    /** Reads the last detected blob of color of the indicated color
 *
 *
 * @param {*} color Color of the blob
 * @returns The position of the blob (x,y) and the area (area)
 * @memberof Robobo
 */
    readColorBlob(args, util) {
        const { COLOR, TYPE } = args;

        if (TYPE == 'x') {
            return this.remote.getBlobCoord(COLOR, 'x')
        } else if (TYPE == 'y') {
            return this.remote.getBlobCoord(COLOR, 'y')
        } else {
            return this.remote.getBlobSize(COLOR)
        }
    }
    /**
    * Resets the color blob detector
    *
    * @memberof Robobo
    */
    // resetColorBlobs() {
    //     this.remote.resetBlobSensor();
    // }
    /**
     * Activates the individual tracking of each color. 
     * Warning: Color tracking is a computionally intensive task,
     * activating all the colors may impact performance
     *
     * @param {Boolean} red Enables red blob tracking
     * @param {Boolean} green Enables green blob tracking
     * @param {Boolean} blue Enables blue blob tracking
     * @param {Boolean} custom Enables custom blob tracking
     * @memberof Robobo
     */
    setColorBlobDetectionActive(args, util) {
        const { RED, GREEN, BLUE, CUSTOM } = args;

        this.remote.configureBlobDetection(RED, GREEN, BLUE, CUSTOM);
    }

    /**
     * Reads the data of the fling sensor
     *
     * @returns Last angle detected on the sensor
     * @memberof Robobo
     */
    readFlingSensor(args, util) {
        return this.remote.checkFlingAngle();
    }

    /**
     * Resets the state of the Fling sensor
     *
     * @memberof Robobo
     */
    resetFlingSensor(args, util) {
        this.remote.resetFlingSensor();
    }

    /**
     * Reads the data on the tap sensor
     *
     * @returns Coordinates of the last registered tap (x, y) and the zone of the face
     * @memberof Robobo
     */
    readTapSensor(args, util) {
        const { TYPE } = args;

        if (TYPE == 'x') {
            return this.remote.getTapCoord('x')
        } else if (TYPE == 'y') {
            return this.remote.getTapCoord('y')

        } else {
            return this.remote.getTapZone()
        }
    }

    /**
     * Resets the tap sensor value
     *
     * @memberof Robobo
     */
    resetTapSensor() {
        this.remote.resetTapSensor();
    }

    /**
     * Reads the orientation sensor
     * Warning: This sensor may not be available on all the devices
     *
     * @returns The orientation of the smartphone (yaw, pitch and roll)
     * @memberof Robobo
     */
    readOrientationSensor(args, util) {
        const { TYPE } = args;

        return this.remote.getOrientation(TYPE)
    }
    /**
     * Reads the acceleration sensor
     *
     * @returns The current acceleration of the smartphone (x, y, z)
     * @memberof Robobo
     */
    readAccelerationSensor(args, util) {
        const { TYPE } = args;

        return this.remote.getAcceleration(TYPE)
    }

    /**
     * Reads the brightness detected by the smartphone light sensor
     *
     * @returns The current brightness value
     * @memberof Robobo
     */
    readBrightnessSensor() {
        return this.remote.getBrightness();
    }


    /** Reads the last detected qr
     *
     * @returns The QR id
     * @memberof Robobo
     */
    readQR(args, util) {
        const { TYPE } = args;
        switch (TYPE) {
            case "id":
                return this.remote.getQRId();
            case "x":
                return this.remote.getQRCoord('x');
            case "y":
                return this.remote.getQRCoord('y');
            case "size":
                return this.remote.getQRDist();
            default:
                return this.remote.getQRId();
        }
    }

    /**
    * Resets the color blob detector
    *
    * @memberof Robobo
    */
    // resetQR() {
    //     this.remote.resetQRSensor();
    // }

    onClapDetected() {
        if (this.clapDetected) {
            this.clapDetected = false;
            return true;
        } else {
            return false;
        }
    }

    onTalkEnded() {
        if (this.talkEnded) {
            this.talkEnded = false;
            return true;
        } else {
            return false;
        }
    }

    onBlobDetected() {
        if (this.blobDetected) {
            this.blobDetected = false;
            return true;
        } else {
            return false;
        }
    }

    onLowBaseBattDetected() {
        if (this.lowBaseBattDetected) {
            this.lowBaseBattDetected = false;
            return true;
        } else {
            return false;
        }
    }

    onLowPhoneBattDetected() {
        if (this.lowPhoneBattDetected) {
            this.lowPhoneBattDetected = false;
            return true;
        } else {
            return false;
        }
    }
    onLostFaceDetected() {
        if (this.lostFaceDetected) {
            this.lostFaceDetected = false;
            return true;
        } else {
            return false;
        }
    }
    onNewFaceDetected() {
        if (this.newFaceDetected) {
            this.newFaceDetected = false;
            return true;
        } else {
            return false;
        }
    }

    onTapDetected() {
        if (this.tapDetected) {
            this.tapDetected = false;
            return true;
        } else {
            return false;
        }
    }

    onFlingDetected() {
        if (this.flingDetected) {
            this.flingDetected = false;
            return true;
        } else {
            return false;
        }
    }

    onNoteDetected() {
        if (this.noteDetected) {
            this.noteDetected = false;
            return true;
        } else {
            return false;
        }
    }
    onQrDetected() {
        if (this.qrDetected) {
            this.qrDetected = false;
            return true;
        } else {
            return false;
        }
    }
    onQrAppear() {
        if (this.qrAppear) {
            this.qrAppear = false;
            return true;
        } else {
            return false;
        }
    }
    onQrDisappear() {
        if (this.qrDisappear) {
            this.qrDisappear = false;
            return true;
        } else {
            return false;
        }
    }


}
module.exports = Scratch3Robobo;
