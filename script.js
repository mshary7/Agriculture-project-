document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Hamburger menu functionality for mobile
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Simulation Logic
    const moistureSlider = document.getElementById('moisture');
    const temperatureSlider = document.getElementById('temperature');
    const salinitySlider = document.getElementById('salinity');
    const resetButton = document.getElementById('reset-simulation');

    const moistureValueSpan = document.getElementById('moisture-value');
    const temperatureValueSpan = document.getElementById('temperature-value');
    const salinityValueSpan = document.getElementById('salinity-value');

    const redLed = document.getElementById('red-led');
    const greenLed = document.getElementById('green-led');
    const pumpStatus = document.getElementById('pump-status');
    const servoStatus = document.getElementById('servo-status');
    const systemStatus = document.getElementById('system-status');

    const moistureReading = document.getElementById('moisture-reading');
    const temperatureReading = document.getElementById('temperature-reading');
    const salinityReading = document.getElementById('salinity-reading');

    // Initial values
    let currentMoisture = parseInt(moistureSlider.value);
    let currentTemperature = parseInt(temperatureSlider.value);
    let currentSalinity = parseInt(salinitySlider.value);

    const updateSimulation = () => {
        currentMoisture = parseInt(moistureSlider.value);
        currentTemperature = parseInt(temperatureSlider.value);
        currentSalinity = parseInt(salinitySlider.value);

        moistureValueSpan.textContent = `${currentMoisture}%`;
        temperatureValueSpan.textContent = `${currentTemperature}°م`;
        salinityValueSpan.textContent = `${currentSalinity} ppm`;

        moistureReading.textContent = `${currentMoisture}%`;
        temperatureReading.textContent = `${currentTemperature}°م`;
        salinityReading.textContent = `${currentSalinity} ppm`;

        // Simulation Logic based on project requirements
        // Moisture > 700 (analog reading) -> ready for planting
        // Moisture < 700 (analog reading) -> not ready -> irrigation
        // For slider (0-100%), let's assume 70% is the threshold for 


        // For slider (0-100%), let's assume 70% is the threshold for 'ready for planting'
        // and below 70% means 'not ready' (needs irrigation).
        // This maps to the Arduino analog reading of 700 (out of 1023 for 5V input).
        // So, 70% of 1023 is approx 716. Let's use 70% as the threshold for the slider.

        const MOISTURE_THRESHOLD = 70; // 70% moisture for ready for planting

        if (currentMoisture >= MOISTURE_THRESHOLD) {
            // Soil is ready for planting
            greenLed.classList.add('on-green');
            redLed.classList.remove('on-red');
            pumpStatus.textContent = 'متوقفة';
            servoStatus.textContent = 'إطلاق بذرة'; // Simulate seed release
            systemStatus.textContent = 'تربة جاهزة - إطلاق بذرة';
        } else {
            // Soil is not ready - needs irrigation
            redLed.classList.add('on-red');
            greenLed.classList.remove('on-green');
            pumpStatus.textContent = 'تعمل'; // Simulate pump working
            servoStatus.textContent = 'في الانتظار';
            systemStatus.textContent = 'تربة جافة - تشغيل الري';
        }

        // Additional logic for temperature and salinity can be added here if needed
        // For now, they are just displayed.
    };

    // Event Listeners for sliders
    moistureSlider.addEventListener('input', updateSimulation);
    temperatureSlider.addEventListener('input', updateSimulation);
    salinitySlider.addEventListener('input', updateSimulation);

    // Reset button functionality
    resetButton.addEventListener('click', () => {
        moistureSlider.value = 30;
        temperatureSlider.value = 25;
        salinitySlider.value = 500;
        updateSimulation();
    });

    // Initial update when page loads
    updateSimulation();
});


