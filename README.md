# Student-Continuous-Integration-Project
CMSC 426 Jenkins Continuous Integration Assignment

This project demonstrates Continuous Integration using Jenkins and GitHub.

# Technologies Used

- JavaScript
- Node.js
- GitHub
- Jenkins

# Application Description

The application contains a simple function that adds two numbers.

# How to Run the Application

Make sure Node.js is installed.

Open a terminal in the project directory and run:

```bash
npm start
```

# How to Run Automated Tests

Run the following command:

```bash
npm test
```

The automated tests verify that the application correctly adds positive and negative numbers.

# Continuous Integration

Jenkins retrieves the application from GitHub and executes the automated tests.

A successful build indicates that all tests passed. A failed build indicates that one or more tests failed.

# CI Automation Test

This update verifies that pushing a change to GitHub automatically triggers a Jenkins build.