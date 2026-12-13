# BMI Calculator

**Student:** Bakdaulet Bazarbayev  
**Group:** SE-2509  
**Course:** Server-Side Programming Fundamentals with Node.js

## 1. Project description

This is a simple BMI Calculator made with Node.js and Express. The user enters weight and height, and the server calculates BMI and shows the result category.

## 2. Technologies

- Node.js
- Express
- HTML
- CSS

## 3. How to run the project

1. Install Node.js.
2. Open this project folder in the terminal.
3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   npm start
   ```

5. Open `http://localhost:3000` in your browser.

## 4. Project steps

### Step 1. Create the project

I created a Node.js project and installed Express.

**Screenshot:** Add a screenshot of the terminal after `npm install`.

### Step 2. Create the Express server

I created `server.js` and configured the server to use port 3000.

**Screenshot:** Add a screenshot of the running server in the terminal.

### Step 3. Create the BMI form

The GET `/` route displays a form where the user can enter weight in kilograms and height in meters.

**Screenshot:** Add a screenshot of the main page.

### Step 4. Calculate BMI

The POST `/calculate-bmi` route receives the form data, checks the values, and calculates BMI with this formula:

`BMI = weight / (height * height)`

**Screenshot:** Add a screenshot of a calculated result.

### Step 5. Add result categories and styling

The application displays one of four categories: Underweight, Normal weight, Overweight, or Obese. I also added CSS to make the page clean and responsive.

**Screenshot:** Add screenshots of the result categories and the page on a narrow screen.

## 5. Summary

During this assignment, I learned how to create a basic Express server, work with GET and POST routes, receive form data, validate user input, and return a result as an HTML page. I also practiced styling a simple responsive interface with CSS.