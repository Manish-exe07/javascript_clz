
        let count = 0;

        const display = document.getElementById("countDisplay");
        const incrementBtn = document.getElementById("incrementBtn");
        const decrementBtn = document.getElementById("decrementBtn");

        function updateCounter() {

            // Show current count
            display.textContent = count;

            // Disable buttons at limits
            decrementBtn.disabled = (count === 0);
            incrementBtn.disabled = (count === 10);

            // Change text color at limits
            if (count === 0 || count === 10) {
                display.style.color = "red";
            } else {
                display.style.color = "black";
            }
        }

        // Increase button
        incrementBtn.addEventListener("click", function () {

            if (count < 10) {
                count++;
                updateCounter();
            }

        });

        // Decrease button
        decrementBtn.addEventListener("click", function () {

            if (count > 0) {
                count--;
                updateCounter();
            }

        });