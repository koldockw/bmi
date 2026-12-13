const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BMI Calculator</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <main class="page">
                <section class="calculator">
                    <div class="top-label">HEALTH TOOL</div>
                    <h1>BMI Calculator</h1>
                    <p class="subtitle">Check your Body Mass Index in a few seconds.</p>

                    <form action="/calculate-bmi" method="POST">
                        <label for="weight">Weight <span>(kg)</span></label>
                        <input type="number" id="weight" name="weight" min="0.1"
                            step="any" placeholder="For example, 65" required>

                        <label for="height">Height <span>(m)</span></label>
                        <input type="number" id="height" name="height" min="0.1"
                            step="any" placeholder="For example, 1.75" required>

                        <button type="submit">Calculate BMI <span>→</span></button>
                    </form>

                    <div class="hint">Enter your weight in kilograms and height in meters.</div>
                </section>
                <footer>Simple BMI calculator · Node.js & Express</footer>
            </main>
        </body>
        </html>
    `);
});

app.post("/calculate-bmi", (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    if (
        req.body.weight === "" ||
        req.body.height === "" ||
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        return res.status(400).send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Invalid input</title>
                <link rel="stylesheet" href="/style.css">
            </head>
            <body>
                <main class="page">
                    <section class="calculator result-card">
                        <div class="top-label">INPUT ERROR</div>
                        <h1>Something went wrong</h1>
                        <p class="subtitle">Please enter valid positive numbers for weight and height.</p>
                        <a class="back-button" href="/">Try again</a>
                    </section>
                </main>
            </body>
            </html>
        `);
    }

    const bmi = weight / (height * height);
    let category = "";
    let resultClass = "";

    if (bmi < 18.5) {
        category = "Underweight";
        resultClass = "underweight";
    } else if (bmi < 24.9) {
        category = "Normal weight";
        resultClass = "normal";
    } else if (bmi < 29.9) {
        category = "Overweight";
        resultClass = "overweight";
    } else {
        category = "Obese";
        resultClass = "obese";
    }

    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Your BMI Result</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <main class="page">
                <section class="calculator result-card">
                    <div class="top-label">YOUR RESULT</div>
                    <h1>Your BMI</h1>
                    <div class="bmi-number">${bmi.toFixed(1)}</div>
                    <div class="category ${resultClass}">${category}</div>
                    <p class="subtitle">Your BMI result is calculated using your weight and height.</p>
                    <a class="back-button" href="/">Calculate again</a>
                </section>
                <footer>Simple BMI calculator · Node.js & Express</footer>
            </main>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});