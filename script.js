/* ===== Srividhya S — interactions ===== */
document.addEventListener('DOMContentLoaded', () => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 🖼️ Image fallback: if a picture is not found, try the next folder in this list.
     Add or remove folder names here if you move your photos. */
  const FOLDERS = ['images/project2/', 'images/project1/', 'images/project_1/', 'images/'];
  window.imgFail = (img) => {
    const name = img.dataset.name || (img.dataset.name = img.getAttribute('src').split('/').pop());
    const n = +(img.dataset.n || 0);
    if (n >= FOLDERS.length) { img.onerror = null; return; }
    img.dataset.n = n + 1;
    img.src = FOLDERS[n] + name;
  };
  /* keeps the blurred backdrop of the big gallery picture in sync with the picture that loaded */
  window.imgLoad = (img) => {
    const g = img.closest('.gal-main');
    if (g) g.style.setProperty('--bgimg', `url("${img.currentSrc || img.src}")`);
  };

  /* ✏️ 1. PROJECT DATA — edit, add or remove items here.
     type: 'project' | 'hackathon'. Add photos in images: [{src, title, caption}] */
  const items = [
    { id: 'p1', type: 'project', tag: 'Project 01', cat: 'Sensors', emoji: '📡', c1: '#ff7eb6', c2: '#a78bfa',
      title: 'Sensors: Hands-on Study',
      desc: 'Hands-on study of sensors: photos, working principle and main parts of each one. Tap to explore.',
      tagline: 'Each card is one sensor. Tap a sensor to see its photos, how it works and its main parts.',
      unit: 'sensors',
      images: [{ src: 'images/project_1/ultrasonic_1.jpeg', fb: 'images/ultrasonic_1.jpeg' }],
      subitems: [
        { title: 'Ultrasonic Sensor (HC-SR04)', cat: 'Sensor 1', emoji: '📡',
          images: [
            { src: 'images/project_1/ultrasonic.JPG.jpeg', fb: 'images/ultrasonic.JPG.jpeg', title: 'Ultrasonic Sensor (HC-SR04) (photo 1)', caption: 'Photo 1 of the ultrasonic sensor used in the project.' },
            { src: 'images/project_1/ultrasonic_1.jpeg', fb: 'images/ultrasonic_1.jpeg', title: 'Ultrasonic Sensor (HC-SR04) (photo 2)', caption: 'Photo 2 of the ultrasonic sensor used in the project.' }],
          brief: 'The HC-SR04 ultrasonic sensor measures distance using sound that humans cannot hear. A short 10 microsecond pulse on the Trig pin makes the transmitter send out a burst of 40 kHz sound waves. When the sound hits an object and bounces back, the receiver picks up the echo, and the Echo pin stays HIGH for the whole round-trip time. The microcontroller measures that time and calculates distance = (time x speed of sound) / 2, which works from about 2 cm to 400 cm.',
          parts: [
            ['Transmitter (T)', 'Sends out the 40 kHz ultrasonic pulse.'],
            ['Receiver (R)', 'Listens for the echo that bounces back from the object.'],
            ['Trig pin', 'Receives the short start pulse from the microcontroller.'],
            ['Echo pin', 'Outputs a pulse whose length equals the echo travel time.'],
            ['VCC and GND pins', 'Supply 5 V power to the module.']] },
        { title: 'Infrared Obstacle Sensor', cat: 'Sensor 2', emoji: '🔴',
          images: [
            { src: 'images/project_1/ir_1.jpeg', fb: 'images/ir_1.jpeg', title: 'Infrared Obstacle Sensor (photo 1)', caption: 'Photo 1 of the infrared obstacle sensor used in the project.' },
            { src: 'images/project_1/ir2.JPG.jpeg', fb: 'images/ir2.JPG.jpeg', title: 'Infrared Obstacle Sensor (photo 2)', caption: 'Photo 2 of the infrared obstacle sensor used in the project.' }],
          brief: 'An infrared obstacle sensor detects objects without touching them. An IR LED sends out invisible infrared light, and a photodiode next to it watches for light bouncing back. When an obstacle is in front, light reflects into the photodiode, and the onboard LM393 comparator switches the output pin from HIGH to LOW. A small potentiometer sets the sensitivity, so the detection distance can be adjusted from about 2 cm to 30 cm. Light-coloured surfaces reflect well, while black surfaces absorb the light and are harder to detect.',
          parts: [
            ['IR LED (emitter)', 'Sends out the invisible infrared light.'],
            ['Photodiode (receiver)', 'Detects the infrared light that reflects back from an obstacle.'],
            ['LM393 comparator', 'Turns the weak analog signal into a clean digital output.'],
            ['Potentiometer', 'Adjusts the sensitivity and detection distance.'],
            ['Indicator LEDs', 'One shows power and one lights up when an obstacle is detected.'],
            ['Pins (VCC, GND, OUT)', 'Power supply and the digital output signal.']] },
        { title: 'Touch Sensor (TTP223)', cat: 'Sensor 3', emoji: '👆',
          images: [
            { src: 'images/project_1/Touch_1.jpeg', fb: 'images/Touch_1.jpeg', title: 'Touch Sensor (TTP223) (photo 1)', caption: 'Photo 1 of the touch sensor used in the project.' },
            { src: 'images/project_1/Touch_2.jpeg', fb: 'images/Touch_2.jpeg', title: 'Touch Sensor (TTP223) (photo 2)', caption: 'Photo 2 of the touch sensor used in the project.' }],
          brief: 'A capacitive touch sensor replaces a push button with a touch pad. The TTP223 chip constantly monitors the tiny electrical charge (capacitance) of the metal pad. When a finger comes close, the capacitance changes, and the chip switches its output pin to HIGH. It works with a 2 V to 5.5 V supply, reacts in a fraction of a second, and has no moving parts to wear out.',
          parts: [
            ['Touch pad', 'The metal area that senses the change in capacitance when touched.'],
            ['TTP223 chip', 'Detects the touch and produces a clean digital pulse.'],
            ['Output pin', 'Goes HIGH when the pad is touched.'],
            ['Mode jumper pads', 'On most modules these set toggle or active-low behaviour.'],
            ['VCC and GND pins', 'Power supply for the module.']] },
        { title: 'Infrared PIR Motion Sensor (HC-SR501)', cat: 'Sensor 4', emoji: '🚶',
          images: [
            { src: 'images/project_1/Infrared_sr501_1.jpeg', fb: 'images/Infrared_sr501_1.jpeg', title: 'Infrared PIR Motion Sensor (HC-SR501) (photo 1)', caption: 'Photo 1 of the infrared pir motion sensor used in the project.' },
            { src: 'images/project_1/Infrared_sr501_2.jpeg', fb: 'images/Infrared_sr501_2.jpeg', title: 'Infrared PIR Motion Sensor (HC-SR501) (photo 2)', caption: 'Photo 2 of the infrared pir motion sensor used in the project.' }],
          brief: 'The HC-SR501 detects motion by sensing infrared heat from people and animals. Inside it is a pyroelectric sensor behind a white dome-shaped Fresnel lens, which splits the view into zones. When a warm body moves from one zone to another, the infrared level changes and the output pin goes HIGH. Two potentiometers set the detection distance (roughly 3 to 7 m) and how long the output stays HIGH, and the sensor needs about a minute to settle after power is switched on.',
          parts: [
            ['Fresnel lens (white dome)', 'Focuses infrared heat from many zones onto the sensor.'],
            ['Pyroelectric sensor', 'Produces a signal when the infrared level changes.'],
            ['Sensitivity potentiometer', 'Sets how far the sensor can detect motion.'],
            ['Time-delay potentiometer', 'Sets how long the output stays HIGH after motion.'],
            ['Trigger-mode jumper', 'Chooses between single and repeat triggering.'],
            ['Pins (VCC, OUT, GND)', 'Power supply and the digital output signal.']] },
        { title: 'Line Tracking Module', cat: 'Sensor 5', emoji: '🛣️',
          images: [
            { src: 'images/project_1/Tracking_module_1.jpeg', fb: 'images/Tracking_module_1.jpeg', title: 'Line Tracking Module (photo 1)', caption: 'Photo 1 of the line tracking module used in the project.' },
            { src: 'images/project_1/Tracking_modul_2e.jpeg', fb: 'images/Tracking_modul_2e.jpeg', title: 'Line Tracking Module (photo 2)', caption: 'Photo 2 of the line tracking module used in the project.' },
            { src: 'images/project_1/Tracking_module_3.jpeg', fb: 'images/Tracking_module_3.jpeg', title: 'Line Tracking Module (photo 3)', caption: 'Photo 3 of the line tracking module used in the project.' }],
          brief: 'A line tracking module tells a robot whether it is above a dark line or a light surface. It has an infrared LED and an infrared receiver side by side, facing down. A light surface reflects most of the infrared light back to the receiver, while a black line absorbs it. The onboard comparator turns this difference into a clean digital signal, and a potentiometer adjusts the threshold. Line-following robots use it to stay on their path.',
          parts: [
            ['IR emitter LED', 'Shines infrared light down onto the surface.'],
            ['IR receiver', 'Measures how much light comes back from the surface.'],
            ['LM393 comparator', 'Converts the measured light level into a digital signal.'],
            ['Potentiometer', 'Sets the threshold between a dark line and a light surface.'],
            ['Pins (VCC, GND, OUT)', 'Power supply and the digital output signal.']] },
        { title: 'Speed Sensor', cat: 'Sensor 6', emoji: '⚙️',
          images: [
            { src: 'images/project_1/Speed_1.jpeg', fb: 'images/Speed_1.jpeg', title: 'Speed Sensor (photo 1)', caption: 'Photo 1 of the speed sensor used in the project.' },
            { src: 'images/project_1/Speed_2.jpeg', fb: 'images/Speed_2.jpeg', title: 'Speed Sensor (photo 2)', caption: 'Photo 2 of the speed sensor used in the project.' }],
          brief: 'The speed sensor uses a U-shaped slot with an infrared LED on one side and a light detector on the other. A slotted disc fixed to a motor shaft passes through the slot. Each time a slot lets the light through and a solid part blocks it, the output makes a pulse. The microcontroller counts the pulses per second and, knowing how many slots are on the disc, calculates the speed in RPM. An LM393 comparator on the board makes the signal clean and digital.',
          parts: [
            ['U-shaped optical slot', 'The gap that the slotted disc spins through.'],
            ['IR LED and light detector', 'Sit on opposite sides of the slot and sense when the beam is blocked.'],
            ['LM393 comparator', 'Converts the signal into clean digital pulses.'],
            ['Output pin (D0)', 'Sends the pulses to the microcontroller for counting.'],
            ['VCC and GND pins', 'Power supply for the module.']] },
        { title: 'Laser Sensor Module', cat: 'Sensor 7', emoji: '🔦',
          images: [
            { src: 'images/project_1/Lazer_1.jpeg', fb: 'images/Lazer_1.jpeg', title: 'Laser Sensor Module (photo 1)', caption: 'Photo 1 of the laser sensor module used in the project.' },
            { src: 'images/project_1/Lazer_2.jpeg', fb: 'images/Lazer_2.jpeg', title: 'Laser Sensor Module (photo 2)', caption: 'Photo 2 of the laser sensor module used in the project.' }],
          brief: 'A laser sensor module produces a narrow, bright red beam of light from a small laser diode. Because the beam stays tightly focused over long distances, it is useful for tripwire alarms, object counting and alignment. When the beam is pointed at a light detector such as an LDR or photodiode, anything that crosses the beam cuts the light and the receiver output changes. A small resistor on the board limits the current so the laser diode is not damaged.',
          parts: [
            ['Laser diode with lens', 'Produces the narrow red beam of light.'],
            ['Current-limiting resistor', 'Protects the laser diode from too much current.'],
            ['Signal pin (S)', 'Switches the laser on and off from the microcontroller.'],
            ['VCC and GND pins', 'Power supply for the module.'],
            ['Safety note', 'Never point the laser beam at eyes.']] },
        { title: 'Temperature Sensor', cat: 'Sensor 8', emoji: '🌡️',
          images: [
            { src: 'images/project_1/Temperature_1.jpeg', fb: 'images/Temperature_1.jpeg', title: 'Temperature Sensor (photo 1)', caption: 'Photo 1 of the temperature sensor used in the project.' },
            { src: 'images/project_1/Temperature_2.jpeg', fb: 'images/Temperature_2.jpeg', title: 'Temperature Sensor (photo 2)', caption: 'Photo 2 of the temperature sensor used in the project.' }],
          brief: 'A temperature sensor converts heat into an electrical signal. As the temperature rises, the sensing element changes its output: an analog sensor such as the LM35 raises its output voltage by about 10 mV for each degree Celsius, a thermistor changes its resistance, and digital sensors send the reading as data. The microcontroller reads this signal and converts it into degrees Celsius, so it can display the temperature or switch a fan or heater.',
          parts: [
            ['Sensing element', 'The part whose output changes with temperature.'],
            ['Signal pin (OUT or DATA)', 'Sends the temperature signal to the microcontroller.'],
            ['VCC and GND pins', 'Power supply for the sensor.']] },
        { title: 'Vibration Sensor', cat: 'Sensor 9', emoji: '📳',
          images: [
            { src: 'images/project_1/Vibration_1.jpeg', fb: 'images/Vibration_1.jpeg', title: 'Vibration Sensor (photo 1)', caption: 'Photo 1 of the vibration sensor used in the project.' },
            { src: 'images/project_1/Vibration_2.jpeg', fb: 'images/Vibration_2.jpeg', title: 'Vibration Sensor (photo 2)', caption: 'Photo 2 of the vibration sensor used in the project.' }],
          brief: 'A vibration sensor detects shaking, knocks and movement. The SW-420 type contains a small spring and contact that briefly open or close when the module vibrates. The LM393 comparator on the board turns this into a clean digital signal, and a potentiometer sets how strong the vibration must be before the output changes. It is used in alarms, anti-theft devices and earthquake detectors.',
          parts: [
            ['Vibration switch (SW-420)', 'Opens and closes its contact when it is shaken.'],
            ['LM393 comparator', 'Turns the switch signal into a clean digital output.'],
            ['Sensitivity potentiometer', 'Sets how strong a vibration must be to trigger the output.'],
            ['Indicator LED', 'Lights up to show power or detected vibration.'],
            ['Pins (VCC, GND, DO)', 'Power supply and the digital output signal.']] },
        { title: 'Voltage Sensor Module', cat: 'Sensor 10', emoji: '🔋',
          images: [
            { src: 'images/project_1/Voltage_1.jpeg', fb: 'images/Voltage_1.jpeg', title: 'Voltage Sensor Module (photo 1)', caption: 'Photo 1 of the voltage sensor module used in the project.' },
            { src: 'images/project_1/Voltage_2.jpeg', fb: 'images/Voltage_2.jpeg', title: 'Voltage Sensor Module (photo 2)', caption: 'Photo 2 of the voltage sensor module used in the project.' }],
          brief: 'The voltage sensor module lets a microcontroller measure voltages higher than its own input limit. It is built from two resistors that form a voltage divider with a 5 to 1 ratio, so an input of up to 25 V is reduced to a safe 0 to 5 V at the signal pin. The microcontroller reads this small voltage on an analog pin and multiplies it by 5 to find the real voltage. It is used to monitor batteries and power supplies.',
          parts: [
            ['Input terminal', 'Where the voltage to be measured is connected.'],
            ['Voltage divider resistors', 'Reduce the input voltage to a safe level.'],
            ['Signal pin (S)', 'Gives the reduced voltage to an analog input.'],
            ['Power pins (+ and -)', 'Supply and ground connections to the microcontroller.']] },
        { title: 'Angle Tilt Sensor', cat: 'Sensor 11', emoji: '📐',
          images: [
            { src: 'images/project_1/angle%20tilt.JPG.jpeg', fb: 'images/angle%20tilt.JPG.jpeg', title: 'Angle Tilt Sensor (photo 1)', caption: 'Photo 1 of the angle tilt sensor used in the project.' },
            { src: 'images/project_1/angle%20tilt%20(2).JPG.jpeg', fb: 'images/angle%20tilt%20(2).JPG.jpeg', title: 'Angle Tilt Sensor (photo 2)', caption: 'Photo 2 of the angle tilt sensor used in the project.' }],
          brief: 'An angle tilt sensor detects when something is tilted. Inside is a small metal ball that rolls freely in a cylinder. When the sensor is upright, the ball connects two contacts and the circuit is closed. When it is tilted past a certain angle, the ball rolls away and the circuit opens. The module turns this on or off state into a digital signal for the microcontroller, which is useful for balancing robots, alarms and orientation detection.',
          parts: [
            ['Tilt switch (ball and contacts)', 'Opens or closes the circuit depending on the angle.'],
            ['Output pin', 'Sends the on or off signal to the microcontroller.'],
            ['VCC and GND pins', 'Power supply for the module.']] },
        { title: 'Linear Magnetic Hall Sensor', cat: 'Sensor 12', emoji: '🧲',
          images: [
            { src: 'images/project_1/magnetuc%20hallineear.JPG.jpeg', fb: 'images/magnetuc%20hallineear.JPG.jpeg', title: 'Linear Magnetic Hall Sensor (photo 1)', caption: 'Photo 1 of the linear magnetic hall sensor used in the project.' }],
          brief: 'A linear magnetic Hall sensor measures the strength of a magnetic field. It works on the Hall effect: when a magnetic field passes through a thin, current-carrying semiconductor, a small voltage appears across it. In a linear Hall sensor this voltage changes smoothly with the field, so the analog output sits near half the supply voltage with no magnet and moves up or down as a magnet gets closer, depending on which pole faces it. It is used to measure position, speed and current.',
          parts: [
            ['Hall element (sensor chip)', 'Produces a voltage that follows the magnetic field strength.'],
            ['Analog output pin', 'Gives a voltage that rises or falls with the field.'],
            ['VCC and GND pins', 'Power supply for the sensor.']] },
        { title: 'Soil Moisture Sensor', cat: 'Sensor 13', emoji: '🌱',
          images: [
            { src: 'images/project_1/soil%20moistture.JPG.jpeg', fb: 'images/soil%20moistture.JPG.jpeg', title: 'Soil Moisture Sensor (photo 1)', caption: 'Photo 1 of the soil moisture sensor used in the project.' },
            { src: 'images/project_1/soilmoisture.JPG.jpeg', fb: 'images/soilmoisture.JPG.jpeg', title: 'Soil Moisture Sensor (photo 2)', caption: 'Photo 2 of the soil moisture sensor used in the project.' }],
          brief: 'A soil moisture sensor measures how wet the soil is. Two exposed metal probes are pushed into the soil, and a small current flows between them. Wet soil conducts electricity better than dry soil, so the resistance between the probes falls as moisture rises. The module gives an analog output (AO) that shows the moisture level and, through an LM393 comparator and potentiometer, a digital output (DO) that switches at a set dryness. It is used for automatic plant watering systems.',
          parts: [
            ['Two probes', 'Pushed into the soil to measure how well it conducts.'],
            ['LM393 comparator module', 'Converts the probe signal into analog and digital outputs.'],
            ['Potentiometer', 'Sets the dryness level at which the digital output switches.'],
            ['Pins (VCC, GND, AO, DO)', 'Power supply and the analog and digital outputs.']] },
       { title: 'Pressure Sensor', cat: 'Sensor 14', emoji: '🗜️',
          images: [
            { src: 'images/project_1/pressuresensor_1.jpeg', fb: 'images/pressuresensor_1.jpeg', title: 'Pressure Sensor (photo 1)', caption: 'Photo 1 of the pressure sensor used in the project.' },
            { src: 'images/project_1/pressuresensor_2.jpeg', fb: 'images/pressuresensor_2.jpeg', title: 'Pressure Sensor (photo 2)', caption: 'Photo 2 of the pressure sensor used in the project.' }],
          brief: 'A pressure sensor turns the force or pressure pushed onto it into an electrical signal. In a resistive pressure sensor, the sensing material changes its resistance as it is pressed: the harder the press, the lower the resistance. Placed in a voltage divider with a fixed resistor, this change becomes a voltage that the microcontroller reads on an analog pin and converts into a pressure or force level. It is used in touch pads, weighing devices, seat sensors and robot grippers.',
          parts: [
            ['Sensing area', 'The pressure-sensitive surface whose resistance changes when it is pressed.'],
            ['Connector pins or leads', 'Carry the signal from the sensing area to the circuit.'],
            ['Fixed resistor (in the circuit)', 'Forms a voltage divider with the sensor so the change can be read as a voltage.'],
            ['Signal pin', 'Gives the changing voltage to an analog input.'],
            ['VCC and GND pins', 'Power supply for the circuit.']] },
        { title: 'LM393 Comparator Module', cat: 'Sensor 15', emoji: '🔀',
          images: [
            { src: 'images/project_1/LM393_1.jpeg', fb: 'images/LM393_1.jpeg', title: 'LM393 Comparator Module (photo 1)', caption: 'Photo 1 of the LM393 comparator module used in the project.' },
            { src: 'images/project_1/LM393_2.jpeg', fb: 'images/LM393_2.jpeg', title: 'LM393 Comparator Module (photo 2)', caption: 'Photo 2 of the LM393 comparator module used in the project.' }],
          brief: 'The LM393 is a dual voltage comparator chip. It compares two input voltages and gives a clean digital output: if the voltage on the positive input is higher than the voltage on the negative input, the output switches one way, and if it is lower, it switches the other way. On sensor boards, one input comes from the sensor and the other comes from a potentiometer that sets the threshold. This is why many modules in this project, such as the IR, vibration and soil moisture sensors, use an LM393 to turn a weak analog signal into a digital HIGH or LOW.',
          parts: [
            ['LM393 chip', 'Compares the two input voltages and switches its output.'],
            ['Potentiometer', 'Sets the reference voltage, so it sets the threshold of the comparison.'],
            ['Sensor input', 'Brings in the analog signal that is to be compared.'],
            ['Indicator LEDs', 'Show that the board is powered and when the output has switched.'],
            ['Pins (VCC, GND, OUT)', 'Power supply and the digital output signal.']] },
        { title: 'Hall Magnetic Sensor', cat: 'Sensor 16', emoji: '🧲',
          images: [
            { src: 'images/project_1/hallmagneticsensor_1.jpeg', fb: 'images/hallmagneticsensor_1.jpeg', title: 'Hall Magnetic Sensor (photo 1)', caption: 'Photo 1 of the Hall magnetic sensor used in the project.' }],
          brief: 'A Hall magnetic sensor detects a magnet without touching it. It works on the Hall effect: when a magnetic field passes through a thin, current-carrying semiconductor, a small voltage appears across it. On this type of module, a comparator turns that voltage into a digital output, so the output changes state when a magnet comes close enough to the sensor. A potentiometer can adjust how strong the field must be. Hall sensors are used to count rotations, detect door positions and measure motor speed.',
          parts: [
            ['Hall element (sensor chip)', 'Produces a voltage that follows the magnetic field strength.'],
            ['Comparator and potentiometer', 'Turn the signal into a digital output and set the switching point.'],
            ['Indicator LED', 'Lights up when a magnet is detected.'],
            ['Pins (VCC, GND, OUT)', 'Power supply and the output signal.']] },
        { title: 'Microphone Sensor', cat: 'Sensor 17', emoji: '🎤',
          images: [
            { src: 'images/project_1/microphonesensor_1.jpeg', fb: 'images/microphonesensor_1.jpeg', title: 'Microphone Sensor (photo 1)', caption: 'Photo 1 of the microphone sensor used in the project.' },
            { src: 'images/project_1/microphonesensor_2.jpeg', fb: 'images/microphonesensor_2.jpeg', title: 'Microphone Sensor (photo 2)', caption: 'Photo 2 of the microphone sensor used in the project.' }],
          brief: 'A microphone sensor detects sound. A small microphone turns sound waves into a tiny electrical signal that changes with the loudness of the sound. An amplifier stage makes this signal stronger, and an LM393 comparator gives a digital output that switches when the sound is louder than a level set by a potentiometer. Many modules also have an analog output that follows the sound level. It is used in clap switches, sound-activated lights and noise alarms.',
          parts: [
            ['Microphone', 'Converts sound waves into a small electrical signal.'],
            ['Amplifier stage', 'Makes the weak microphone signal stronger.'],
            ['LM393 comparator', 'Produces a digital output when the sound is above the set level.'],
            ['Potentiometer', 'Sets how loud a sound must be to trigger the output.'],
            ['Indicator LEDs', 'Show power and when a sound is detected.'],
            ['Pins (VCC, GND, AO, DO)', 'Power supply and the analog and digital outputs.']] },
        { title: 'Photosensitive Sensor (LDR)', cat: 'Sensor 18', emoji: '💡',
          images: [
            { src: 'images/project_1/photosensitivesensor_1.jpeg', fb: 'images/photosensitivesensor_1.jpeg', title: 'Photosensitive Sensor (photo 1)', caption: 'Photo 1 of the photosensitive sensor used in the project.' },
            { src: 'images/project_1/photosensitivesensor_2.jpeg', fb: 'images/photosensitivesensor_2.jpeg', title: 'Photosensitive Sensor (photo 2)', caption: 'Photo 2 of the photosensitive sensor used in the project.' },
            { src: 'images/project_1/photosensitivesensor_3.jpeg', fb: 'images/photosensitivesensor_3.jpeg', title: 'Photosensitive Sensor (photo 3)', caption: 'Photo 3 of the photosensitive sensor used in the project.' }],
          brief: 'A photosensitive sensor measures how bright the light is. Its main part is a light dependent resistor (LDR), whose resistance is high in the dark and falls when light shines on it. The module uses this change to make a voltage, which is given as an analog output, and an LM393 comparator with a potentiometer turns it into a digital output that switches at a chosen brightness. It is used in automatic street lights, light meters and day-night switches.',
          parts: [
            ['Light dependent resistor (LDR)', 'Changes its resistance with the amount of light falling on it.'],
            ['LM393 comparator', 'Converts the light level into a digital output.'],
            ['Potentiometer', 'Sets the brightness level at which the output switches.'],
            ['Indicator LEDs', 'Show power and the output state.'],
            ['Pins (VCC, GND, AO, DO)', 'Power supply and the analog and digital outputs.']] },
        { title: 'Raindrop Sensor', cat: 'Sensor 19', emoji: '🌧️',
          images: [
            { src: 'images/project_1/raindropsensor_1.jpeg', fb: 'images/raindropsensor_1.jpeg', title: 'Raindrop Sensor (photo 1)', caption: 'Photo 1 of the raindrop sensor used in the project.' },
            { src: 'images/project_1/raindropsensor_2.jpeg', fb: 'images/raindropsensor_2.jpeg', title: 'Raindrop Sensor (photo 2)', caption: 'Photo 2 of the raindrop sensor used in the project.' },
            { src: 'images/project_1/raindropsensor_3.jpeg', fb: 'images/raindropsensor_3.jpeg', title: 'Raindrop Sensor (photo 3)', caption: 'Photo 3 of the raindrop sensor used in the project.' }],
          brief: 'A raindrop sensor detects water falling on it. The sensing board is covered with thin parallel metal tracks that are not connected to each other when dry. When raindrops land on the board, the water joins the tracks together, and the resistance between them falls. A separate control board with an LM393 comparator turns this change into an analog output that shows how wet the board is and a digital output that switches at a set wetness. It is used in automatic wipers, rain alarms and window-closing systems.',
          parts: [
            ['Sensing board with metal tracks', 'The surface where raindrops connect the tracks and change the resistance.'],
            ['Control board', 'Reads the sensing board and prepares the output signals.'],
            ['LM393 comparator', 'Gives the digital output when the board is wet enough.'],
            ['Potentiometer', 'Sets how wet the board must be to switch the output.'],
            ['Pins (VCC, GND, AO, DO)', 'Power supply and the analog and digital outputs.']] },
        { title: 'Tracking Sensor Module', cat: 'Sensor 20', emoji: '🛤️',
          images: [
            { src: 'images/project_1/trackingmodule_1.jpeg', fb: 'images/trackingmodule_1.jpeg', title: 'Tracking Sensor Module (photo 1)', caption: 'Photo 1 of the tracking sensor module used in the project.' }],
          brief: 'A tracking sensor module checks the colour of the surface below it using infrared light. An infrared LED shines down onto the surface and a receiver measures how much light returns. A white or light surface reflects most of the light, while a black line absorbs it, so the output changes when the module passes over a line. A comparator and potentiometer make the output digital and let the sensitivity be adjusted. Robots use these modules to follow a line or to avoid driving off a table edge.',
          parts: [
            ['IR emitter LED', 'Shines infrared light onto the surface.'],
            ['IR receiver', 'Measures the light that is reflected back.'],
            ['Comparator', 'Turns the measured level into a digital signal.'],
            ['Potentiometer', 'Adjusts the sensitivity of the module.'],
            ['Pins (VCC, GND, OUT)', 'Power supply and the digital output signal.']] },
        { title: 'Water Level Sensor', cat: 'Sensor 21', emoji: '💧',
          images: [
            { src: 'images/project_1/water%20level%20sensor.jpeg', fb: 'images/water%20level%20sensor.jpeg', title: 'Water Level Sensor (photo 1)', caption: 'Photo 1 of the water level sensor used in the project.' },
            { src: 'images/project_1/water%20level%20sensor_2.jpeg', fb: 'images/water%20level%20sensor_2.jpeg', title: 'Water Level Sensor (photo 2)', caption: 'Photo 2 of the water level sensor used in the project.' }],
          brief: 'A water level sensor measures how deep the water is. The board has a set of exposed parallel metal traces, some for power and some for sensing. The more of the board that is under water, the more the water connects these traces, and the better the board conducts. This changes the analog output voltage, which the microcontroller reads and converts into a water level. It is used in tank level monitors, flood alarms and automatic pump controllers. Only the traces should go under water, not the connector side.',
          parts: [
            ['Exposed metal traces', 'Touch the water and conduct more as the water gets deeper.'],
            ['Power and sense traces', 'Alternate across the board so the water links them together.'],
            ['Analog output pin (S)', 'Gives a voltage that rises with the water level.'],
            ['VCC and GND pins', 'Power supply for the sensor.']] },
        { title: 'Clippers', cat: 'Circuit 23', emoji: '✂️',
          images: [
            { src: 'images/project2/clipper_1.jpeg', fb: 'images/clipper_1.jpeg', title: 'Clipper circuit (photo 1 of 10)', caption: 'Photo 1 of the clipper circuit built in the project.' },
            { src: 'images/project2/clipper_2.jpeg', fb: 'images/clipper_2.jpeg', title: 'Clipper circuit (photo 2 of 10)', caption: 'Photo 2 of the clipper circuit built in the project.' },
            { src: 'images/project2/clipper_3.jpeg', fb: 'images/clipper_3.jpeg', title: 'Clipper circuit (photo 3 of 10)', caption: 'Photo 3 of the clipper circuit built in the project.' },
            { src: 'images/project2/clipper_4.jpeg', fb: 'images/clipper_4.jpeg', title: 'Clipper circuit (photo 4 of 10)', caption: 'Photo 4 of the clipper circuit built in the project.' },
            { src: 'images/project2/clipper_5.jpeg', fb: 'images/clipper_5.jpeg', title: 'Clipper circuit (photo 5 of 10)', caption: 'Photo 5 of the clipper circuit built in the project.' },
            { src: 'images/project2/clipper_6.jpeg', fb: 'images/clipper_6.jpeg', title: 'Clipper circuit (photo 6 of 10)', caption: 'Photo 6 of the clipper circuit built in the project.' },
            { src: 'images/project2/clipper_7.jpeg', fb: 'images/clipper_7.jpeg', title: 'Clipper circuit (photo 7 of 10)', caption: 'Photo 7 of the clipper circuit built in the project.' },
            { src: 'images/project2/clipper_8.jpeg', fb: 'images/clipper_8.jpeg', title: 'Clipper circuit (photo 8 of 10)', caption: 'Photo 8 of the clipper circuit built in the project.' },
            { src: 'images/project2/clipper_9.jpeg', fb: 'images/clipper_9.jpeg', title: 'Clipper circuit (photo 9 of 10)', caption: 'Photo 9 of the clipper circuit built in the project.' },
            { src: 'images/project2/clipper_10.jpeg', fb: 'images/clipper_10.jpeg', title: 'Clipper circuit (photo 10 of 10)', caption: 'Photo 10 of the clipper circuit built in the project.' }],
          brief: 'A clipper circuit cuts off the part of an input signal that goes above or below a chosen voltage level, and lets the rest of the waveform pass through unchanged. It is built from a diode and a resistor, and often a DC bias source such as a battery or a Zener diode that sets the clipping level. A silicon diode starts to conduct at about 0.7 V, so it acts like a switch: when it conducts it holds the output at that level, and when it does not conduct the signal passes. A positive clipper removes the positive peaks, a negative clipper removes the negative peaks, a biased clipper clips at a set level, and a combinational clipper clips both peaks. Clippers are used to shape waveforms, make square-like waves, protect circuits from voltage spikes and limit noise in radio receivers.',
          parts: [
            ['Diode', 'Conducts above its knee voltage and cuts off the part of the signal that goes past the limit.'],
            ['Resistor', 'Limits the current through the diode and sets the output voltage.'],
            ['DC bias source or Zener diode', 'Sets the level at which the signal is clipped (not present in a simple unbiased clipper).'],
            ['Input signal', 'The AC waveform, usually from a function generator, that goes into the circuit.'],
            ['Output', 'The clipped waveform, which can be viewed on an oscilloscope.']] }
      ] },
    { id: 'p2', type: 'project', tag: 'Project 02', cat: 'Opened electrical items', emoji: '🔌', c1: '#5eead4', c2: '#a78bfa',
      title: 'Opened Electrical Items',
      desc: 'Five everyday electrical items opened, studied and labelled. Tap to explore all five.',
      tagline: 'Five items opened up to understand how they work inside. Tap an item to see its photos and a short explanation.',
      unit: 'items',
      images: [{ src: 'images/project_1/clampmeter-1.jpeg', fb: 'images/clampmeter-1.jpeg' }],
      subitems: [
        { title: 'Digital Clamp Meter', cat: 'Item 1', emoji: '🔌',
          images: [
            { src: 'images/project_1/clampmeter-1.jpeg', fb: 'images/clampmeter-1.jpeg', title: 'Both halves opened', caption: 'The yellow jaw half (left) and the main board half (right), with the wrist strap still attached.' },
            { src: 'images/project_1/clampmeter-2.jpeg', fb: 'images/clampmeter-2.jpeg', title: 'Main board and jaw side', caption: 'The M266 green PCB with the buzzer, controller chip, battery clip and input sockets, next to the jaw with its spring and red wires.' },
            { src: 'images/project_1/clampmeter-3.jpeg', fb: 'images/clampmeter-3.jpeg', title: 'Battery and screws removed', caption: 'The 9V battery and the four case screws taken out before opening the housing.' }],
          brief: 'A clamp meter measures electric current without cutting the wire. The yellow jaw clamps around one wire and picks up the magnetic field made by the current. A small signal travels through the red wires to the main board, where the black controller chip converts it into a digital reading. The same board also measures voltage and resistance through the red and black input sockets. A 9V battery powers it, and a buzzer gives a beep for continuity testing.',
          parts: [
            ['Jaw and trigger', 'Opens to clamp around a wire; a spring closes it again.'],
            ['Current sensor wires', 'Red wires with a white connector carry the sensor signal to the board.'],
            ['Main PCB (M266)', 'Holds all the electronics of the meter.'],
            ['Controller chip (black blob)', 'Converts the analog signal into the digital reading.'],
            ['Buzzer', 'Gives the beep for continuity testing.'],
            ['Input sockets', 'Red and black sockets for the test leads (the black one is common).'],
            ['9V battery and clip', 'Powers the whole meter.'],
            ['Hold button and display holder', 'Freezes a reading; the black box holds the LCD window.']] },
        { title: 'LED TV', cat: 'Item 2', emoji: '📺',
          images: [
            { src: 'images/project_1/tv-mainboard.jpeg', fb: 'images/tv-mainboard.jpeg', title: 'TV main board', caption: 'Main board marked SP5D221.7 with the processor under a heatsink, HDMI and AV ports and the ribbon cable to the other boards.' },
            { src: 'images/project_1/tv-powerboard.jpeg', fb: 'images/tv-powerboard.jpeg', title: 'Power supply and LED driver boards', caption: 'Power boards marked PW.A100W2.771 with capacitors, transformers, heatsinks and the HOT and COLD sections.' },
            { src: 'images/project_1/tv-speakers.jpeg', fb: 'images/tv-speakers.jpeg', title: 'TV speakers', caption: 'Removed speaker enclosures and drivers, with the label showing 6 ohm, 10 W.' },
            { src: 'images/project_1/tv-tcon.jpeg', fb: 'images/tv-tcon.jpeg', title: 'T-con board', caption: 'Timing controller board model HF500QUB-F20 with the flat cables that go to the panel.' }],
          brief: 'An LED TV is built from a few separate boards. The power supply board turns mains AC into low DC voltages and drives the LED backlight. The main board is the brain: its processor decodes the signal from the HDMI, AV and antenna inputs and sends the picture to the T-con board. The T-con (timing controller) converts that data into timed signals for the screen panel through the flat ribbon cables, while the speakers play the sound.',
          parts: [
            ['Main board', 'Processor under a heatsink, memory chips, HDMI and AV input ports and connectors to the other boards.'],
            ['Power supply and LED driver board', 'Fuse, filter coil, large electrolytic capacitors, transformer and heatsinks that make the DC voltages and power the backlight.'],
            ['HOT and COLD marking', 'HOT is the mains-connected side (dangerous); COLD is the isolated low-voltage side.'],
            ['T-con board', 'Timing controller chip that sends the picture data to the panel through flat flexible cables.'],
            ['Flat ribbon cables', 'Carry data and power between the boards and the display panel.'],
            ['Speakers', 'Two enclosures and two small drivers; the label shows 6 ohm, 10 W.']] },
        { title: 'Air Conditioner (wiring terminal)', cat: 'Item 3', emoji: '❄️',
          images: [
            { src: 'images/project_1/ac-terminal.jpeg', fb: 'images/ac-terminal.jpeg', title: 'Terminal block and control board', caption: 'Terminal block labelled L, N, 1, 2, 3 with colour-coded wires, the control board and the small motor.' }],
          brief: 'This is the wiring section of an air conditioner. The terminal block labelled L, N, 1, 2 and 3 is where the mains supply and the interconnecting wires are screwed in. L is live and N is neutral, while 1, 2 and 3 connect the wiring that goes to the other unit; the green-yellow wire is the earth. Insulated crimped lugs, colour-coded wires and PVC sleeves keep every connection safe. Next to it, the control board with connectors and a small stepper motor handle the control signals and the movement of the air flap.',
          parts: [
            ['Terminal block (L, N, 1, 2, 3)', 'Screw terminals where the power and connecting wires are fixed.'],
            ['Colour-coded wires', 'Red, black and white carry current and signals; green-yellow is the earth wire.'],
            ['Insulated crimp lugs', 'Blue covered connectors that hold wire ends securely and prevent shorts.'],
            ['Control PCB', 'Board with connectors, jumpers, capacitors and diodes that controls the unit.'],
            ['Stepper motor', 'Small grey motor in the white housing that appears to move the air louvre.']] },
        { title: 'Laptop', cat: 'Item 4', emoji: '💻',
          images: [
            { src: 'images/project_1/laptop_1.jpeg', fb: 'images/laptop_1.jpeg', title: 'Laptop internal overview', caption: 'Internal components layout including battery cell, cooling fans, and motherboard.' },
            { src: 'images/project_1/laptop_2.jpeg', fb: 'images/laptop_2.jpeg', title: 'Motherboard layout', caption: 'Detailed close-up of integrated circuit chips and power delivery components.' },
            { src: 'images/project_1/laptop_3.jpeg', fb: 'images/laptop_3.jpeg', title: 'Battery pack', caption: 'Rechargeable lithium-ion battery pack supplying stable DC power.' },
            { src: 'images/project_1/laptop_4.jpeg', fb: 'images/laptop_4.jpeg', title: 'Cooling system', caption: 'Copper heat pipes and fan assembly designed to dissipate heat from the CPU and GPU.' },
            { src: 'images/project_1/laptop_5.jpeg', fb: 'images/laptop_5.jpeg', title: 'Storage & RAM slots', caption: 'Memory slots and solid-state storage module interface.' },
            { src: 'images/project_1/laptop_6.jpeg', fb: 'images/laptop_6.jpeg', title: 'I/O ports and connectors', caption: 'Daughter boards and ribbon cable connections for USB and audio ports.' },
            { src: 'images/project_1/laptop_7.jpeg', fb: 'images/laptop_7.jpeg', title: 'Hinge and chassis frame', caption: 'Sturdy structural chassis providing mechanical support for the display hinge.' },
            { src: 'images/project_1/laptop_motherboard_labelled_v2.jpeg', fb: 'images/laptop_motherboard_labelled_v2.jpeg', title: 'Annotated Motherboard', caption: 'Fully labelled view highlighting key chips, controller hubs, and power regulation zones.' }],
          brief: 'A laptop integrates computing power, display output, and power management into a portable form factor. The main motherboard holds the central processing unit (CPU), memory (RAM), and storage controller, while copper heat pipes and fans channel thermal energy away from high-performance chips. A rechargeable lithium-ion battery provides untethered mobile operation, and flexible ribbon data lines connect auxiliary inputs like the keyboard, trackpad, and external ports.',
          parts: [
            ['Motherboard', 'The central PCB holding the chipset, processor, and system memory.'],
            ['Cooling assembly', 'Copper heat pipes and high-RPM fan to manage thermal dissipation.'],
            ['Lithium-ion Battery', 'Stores chemical energy to provide mobile electrical power.'],
            ['Storage Module', 'Solid-state drive housing the operating system and user files.'],
            ['RAM slots', 'Memory modules providing high-speed volatile workspace for active programs.'],
            ['I/O Interface cards', 'Daughter boards supporting external ports like USB, HDMI, and audio jacks.']] },
        { title: 'Keyboard', cat: 'Item 5', emoji: '⌨️',
          images: [
            { src: 'images/project_1/keyboard_1.jpeg', fb: 'images/keyboard_1.jpeg', title: 'Keyboard top layout', caption: 'Full key arrangement and top housing shell.' },
            { src: 'images/project_1/keyboard_2.jpeg', fb: 'images/keyboard_2.jpeg', title: 'Key switches and mechanism', caption: 'Individual key switches underneath the keycaps.' },
            { src: 'images/project_1/keyboard_3.jpeg', fb: 'images/keyboard_3.jpeg', title: 'Internal circuit film', caption: 'Conductive matrix layers responsible for registering keystrokes.' },
            { src: 'images/project_1/keyboard_4.jpeg', fb: 'images/keyboard_4.jpeg', title: 'Keyboard controller PCB', caption: 'Microcontroller chip that processes matrix scans and communicates over USB/Wireless.' },
            { src: 'images/project_1/keyboard_5.jpeg', fb: 'images/keyboard_5.jpeg', title: 'Bottom casing structure', caption: 'Reinforced plastic inner frame providing structural rigidity.' }],
          brief: 'An electronic keyboard translates physical key presses into digital commands. When a key is pressed, it pushes down against a rubber dome or mechanical switch, closing a circuit contact on the flexible multi-layer membrane film underneath. The internal microcontroller scans this coordinate grid instantly, identifies which key was triggered, and transmits the corresponding data packet to the computer.',
          parts: [
            ['Keycaps & Switches', 'Ergonomic tops and mechanical or dome mechanisms providing tactile feedback.'],
            ['Membrane Circuit Film', 'Flexible plastic sheets printed with conductive carbon tracks forming a matrix grid.'],
            ['Keyboard Controller MCU', 'Dedicated microchip that scans rows and columns to detect electrical closures.'],
            ['Connection Interface', 'USB wiring or wireless transceiver module linking the input data to the host system.']] }
      ] },
    { id: 'h1', type: 'hackathon', tag: 'Hackathon', cat: 'Team event', emoji: '⚡', c1: '#ffb48a', c2: '#ff7eb6',
      title: 'Hackathon Name', desc: 'What the challenge was and what your team built.',
      tagline: 'Built in a weekend, with a great team.',
      objective: 'Describe the problem statement and your idea.',
      outcomes: ['What your team delivered.', 'What you took away from it.'],
      specs: [{ k: 'Event', v: 'Event name' }, { k: 'Duration', v: '24 hours' }], images: [] },
    { id: 'h2', type: 'hackathon', tag: 'Hackathon', cat: 'Innovation', emoji: '🤖', c1: '#a78bfa', c2: '#5eead4',
      title: 'Another Hackathon', desc: 'A line or two about this event and your contribution.',
      tagline: 'Turning a rough idea into a working demo.',
      objective: 'What was the goal of this sprint?',
      outcomes: ['Outcome one.', 'Outcome two.'],
      specs: [{ k: 'Focus', v: 'Your area' }, { k: 'Team', v: '4 members' }], images: [] }
  ];

  /* ✏️ 2. Rotating words in the hero */
  const words = ['learner', 'builder', 'dreamer', 'problem-solver', 'creator'];

  /* ---------- Nav, progress bar, mobile menu ---------- */
  const nav = $('#nav'), bar = $('#bar'), burger = $('#burger'), links = $('#links');
  const onScroll = () => {
    const h = document.documentElement;
    bar.style.transform = `scaleX(${scrollY / (h.scrollHeight - innerHeight || 1)})`;
    nav.classList.toggle('scrolled', scrollY > 30);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  burger.addEventListener('click', () => { burger.classList.toggle('open'); links.classList.toggle('open'); });
  $$('a', links).forEach(a => a.addEventListener('click', () => { burger.classList.remove('open'); links.classList.remove('open'); }));

  /* ---------- Scroll reveal ---------- */
  const io = new IntersectionObserver((es) => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.15 });
  const observe = () => $$('.rv:not(.in)').forEach(el => io.observe(el));

  /* ---------- Typing effect ---------- */
  const typeEl = $('#type');
  let wi = 0, ci = 0, del = false;
  (function tick() {
    const w = words[wi];
    ci += del ? -1 : 1;
    typeEl.textContent = w.slice(0, ci);
    let t = del ? 55 : 110;
    if (!del && ci === w.length) { del = true; t = 1500; }
    else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; t = 350; }
    setTimeout(tick, reduce ? 99999 : t);
  })();
  if (reduce) typeEl.textContent = words[0];

  /* ---------- Marquee: duplicate content for a seamless loop ---------- */
  const track = $('#track'); track.innerHTML += track.innerHTML;

  /* ---------- Cursor spotlight ---------- */
  const spot = $('#spot');
  let sx = innerWidth / 2, sy = innerHeight / 2, px = sx, py = sy;
  addEventListener('pointermove', e => { sx = e.clientX; sy = e.clientY; });
  (function follow() {
    px += (sx - px) * 0.12; py += (sy - py) * 0.12;
    spot.style.transform = `translate(${px}px,${py}px)`;
    requestAnimationFrame(follow);
  })();

  /* ---------- Card tilt + glow ---------- */
  const tilt = (el) => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--ry', ((x - .5) * 8).toFixed(2) + 'deg');
      el.style.setProperty('--rx', ((.5 - y) * 8).toFixed(2) + 'deg');
      el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%');
    });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
  };

  /* ---------- Render project cards ---------- */
  const grid = $('#grid');
  grid.innerHTML = items.map((it, i) => `
    <article class="card tilt proj rv" data-type="${it.type}" data-id="${it.id}" style="--c1:${it.c1};--c2:${it.c2};transition-delay:${i * 80}ms">
      <div class="thumb">${it.images[0] ? `<img src="${it.images[0].src}" onerror="imgFail(this)" alt="${it.title}">` : it.emoji}
        <span class="tag">${it.type === 'project' ? 'Project' : 'Hackathon'}</span></div>
      <div class="meta"><b>${it.tag}</b><span>${it.cat}</span></div>
      <h3>${it.title}</h3><p>${it.desc}</p>
      <div class="more">Open details ↗</div>
    </article>`).join('');
  $$('.tilt').forEach(tilt);
  observe();

  /* ---------- Filter chips ---------- */
  $('#chips').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('.chip').forEach(c => c.classList.toggle('on', c === b));
    $$('.proj').forEach(p => p.classList.toggle('hide', b.dataset.f !== 'all' && p.dataset.type !== b.dataset.f));
  });
  if (location.hash === '#hackathons') $('[data-f="hackathon"]').click();

  /* ---------- Modal with gallery ---------- */
  const modal = $('#modal'), mhead = $('#mhead'), mbody = $('#mbody');
  const imgTag = (im, id = '') => `<img ${id} src="${im.src}" onerror="imgFail(this)" onload="imgLoad(this)" alt="">`;
  const gal = (imgs, it) => imgs.length ? `
    <div><div class="gal-main" style="--bgimg:url('${imgs[0].src}')">${imgTag(imgs[0], 'id="gmain"')}</div>
      <div class="gal-cap"><b id="gtitle">${imgs[0].title || ''}</b><br><small id="gcap">${imgs[0].caption || ''}</small></div>
      <div class="thumbs">${imgs.map((im, i) => `<button class="${i ? '' : 'on'}" data-i="${i}">${imgTag(im)}</button>`).join('')}</div></div>`
    : `<div class="ph" style="--c1:${it.c1};--c2:${it.c2}">${it.emoji}</div>`;
  const bindGal = (imgs, brief) => { const m = $('#gmain'); if (m) m.addEventListener('click', () => openLb(m.currentSrc || m.src)); $$('.thumbs button', mbody).forEach(btn => btn.addEventListener('click', () => {
    const im = imgs[btn.dataset.i], main = $('#gmain');
    main.style.opacity = .2;
    setTimeout(() => { main.dataset.n = 0; delete main.dataset.name; main.onerror = () => imgFail(main); main.src = im.src; main.style.opacity = 1; }, 160);
    $('#gtitle').textContent = im.title || ''; $('#gcap').textContent = im.caption || '';
    const bf = $('#brief'); if (bf) bf.textContent = im.note || brief || bf.textContent;
    $$('.thumbs button', mbody).forEach(b => b.classList.toggle('on', b === btn));
  })); };
  const lb = document.createElement('div'); lb.className = 'lb'; lb.innerHTML = '<img alt=""><span>✕ Close</span>'; document.body.appendChild(lb);
  const openLb = (src) => { $('img', lb).src = src; lb.classList.add('show'); };
  lb.addEventListener('click', () => lb.classList.remove('show'));
  const top = () => { $('#sheet').scrollTop = 0; };

  /* Detail view of one sub-item (sensor or opened item) */
  const showSub = (it, i) => {
    const s = it.subitems[i];
    mbody.innerHTML = `
      <button class="back" id="back">← Back to all ${it.subitems.length} ${it.unit || 'items'}</button>
      <div><span class="badge">${s.cat}</span><h3 class="subtitle">${s.title}</h3></div>
      ${s.soon ? `<div class="ph" style="--c1:${it.c1};--c2:${it.c2}">${s.emoji}</div><div class="box"><h4>Coming soon</h4><p class="muted">Photos and the explanation for this item will be added here.</p></div>`
      : `${gal(s.images, it)}
         <div class="box"><h4>How it works</h4><p class="muted" id="brief">${s.brief}</p></div>
         <div class="box"><h4>Parts identified</h4><ul>${s.parts.map(p => `<li><b style="color:#fff">${p[0]}:</b> ${p[1]}</li>`).join('')}</ul></div>`}`;
    if (!s.soon) bindGal(s.images, s.brief);
    $('#back').addEventListener('click', () => openItem(it.id));
    top();
  };

  const openItem = (id) => {
    const it = items.find(x => x.id === id); if (!it) return;
    mhead.innerHTML = `<span class="badge">${it.tag} · ${it.cat}</span><h2>${it.title}</h2>`;
    if (it.subitems) {
      mbody.innerHTML = `<p class="muted">${it.tagline}</p>
        <div class="subgrid">${it.subitems.map((s, i) => `
          <button class="box subcard ${s.soon ? 'soon' : ''}" data-i="${i}">
            <span class="num">${i + 1}</span>
            <div class="subthumb">${s.images && s.images[0] ? imgTag(s.images[0]) : s.emoji}</div>
            <b>${s.title}</b><small>${s.soon ? 'Coming soon' : 'Tap to open ↗'}</small>
          </button>`).join('')}</div>`;
      $$('.subcard', mbody).forEach(c => c.addEventListener('click', () => showSub(it, +c.dataset.i)));
    } else {
      mbody.innerHTML = `
        <p class="muted">${it.tagline}</p>${gal(it.images, it)}
        <div class="box"><h4>Purpose</h4><p class="muted">${it.objective}</p></div>
        <div class="box"><h4>Key outcomes</h4><ul>${it.outcomes.map(o => `<li>${o}</li>`).join('')}</ul></div>
        <div class="specs">${it.specs.map(s => `<div><span>${s.k}</span><b>${s.v}</b></div>`).join('')}</div>`;
      bindGal(it.images);
    }
    modal.classList.add('show'); document.body.style.overflow = 'hidden'; top();
  };
  const closeItem = () => { modal.classList.remove('show'); document.body.style.overflow = ''; };
  grid.addEventListener('click', e => { const c = e.target.closest('.proj'); if (c) openItem(c.dataset.id); });
  $('#mclose').addEventListener('click', closeItem);
  modal.addEventListener('click', e => { if (e.target === modal) closeItem(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (lb.classList.contains('show')) lb.classList.remove('show'); else closeItem(); } });

  /* ---------- Contact form ---------- */
  const toast = $('#toast');
  $('#form').addEventListener('submit', e => {
    e.preventDefault();
    toast.textContent = '✦ Thank you! Your message is on its way to Srividhya.';
    toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 3600);
    e.target.reset();
  });

  /* ---------- Constellation background (canvas) ---------- */
  const cv = $('#stars'), ctx = cv.getContext('2d');
  let W, H, dots = [], mx = -999, my = -999;
  const colors = ['255,126,182', '167,139,250', '94,234,212'];
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    dots = Array.from({ length: Math.min(90, Math.floor(W * H / 14000)) }, () => ({
      x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
      r: Math.random() * 1.6 + .5, c: colors[Math.floor(Math.random() * 3)], p: Math.random() * 6.28 }));
  };
  size(); addEventListener('resize', size);
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; });
  let t = 0;
  (function draw() {
    t += .02; ctx.clearRect(0, 0, W, H);
    for (const d of dots) {
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0 || d.x > W) d.vx *= -1; if (d.y < 0 || d.y > H) d.vy *= -1;
      const dx = d.x - mx, dy = d.y - my, dist = Math.hypot(dx, dy);
      if (dist < 140) { d.x += dx / dist * 1.2; d.y += dy / dist * 1.2; }
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r * (1 + .3 * Math.sin(t + d.p)), 0, 6.28);
      ctx.fillStyle = `rgba(${d.c},.85)`; ctx.fill();
    }
    for (let i = 0; i < dots.length; i++) for (let j = i + 1; j < dots.length; j++) {
      const a = dots[i], b = dots[j], dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist < 130) { ctx.strokeStyle = `rgba(${a.c},${(1 - dist / 130) * .35})`; ctx.lineWidth = .8;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
    }
    if (!reduce) requestAnimationFrame(draw);
  })();
});
