# Number Facts App

## Overview

The Number Facts App is a simple web application that allows users to discover interesting facts about numbers. Users enter a number, press Enter, and the application fetches a unique fact from an API and displays it instantly.

## Features

* Search facts about any number
* API integration using Fetch API
* Loading spinner while data is being fetched
* Dynamic content updates
* Responsive user interface
* Input validation for empty fields

## Technologies Used

* HTML5
* CSS3
* Bootstrap 4
* JavaScript
* Fetch API

## How It Works

1. Enter a number in the input field.
2. Press the Enter key.
3. A loading spinner appears while the application requests data from the API.
4. The number fact is fetched and displayed on the screen.
5. If the input field is empty, an alert message is shown.

## API Used

The application uses the Number Facts API:

https://apis.ccbp.in/numbers-fact

Example:
https://apis.ccbp.in/numbers-fact?number=7

## Project Structure

├── index.html
├── style.css
├── script.js

## Learning Outcomes

Through this project, I learned:

* Working with APIs
* Using Fetch API for HTTP requests
* Handling JSON responses
* DOM Manipulation
* Event Handling
* Loading states with Bootstrap spinners
* User input validation

## Future Improvements

* Display error messages for invalid inputs
* Add search history
* Allow random number facts
* Improve UI design and animations
* Add support for mathematical and trivia categories

