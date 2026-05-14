# Backend Development - Building Node.js App

A hands-on project demonstrating Node.js built-in, local, and third-party modules.

## Features

- **Task 1**: Read a file using the built-in `fs` module
- **Task 2**: Generate a student report using a custom local module
- **Task 3**: Send an email using the third-party `nodemailer` module

## Tech Stack

- Node.js
- npm (nodemailer)

## Installation

```bash
npm install
```

## Usage

### Task 1 - File System Module
```bash
node readFile.js
```

### Task 2 - Local Module
```bash
node main.js
```

### Task 3 - Nodemailer (send email)
1. Open `emailSender.js` and replace the email credentials with your own.
2. Run:
```bash
node emailSender.js
```

## Environment Variables (for Task 3)

Edit `emailSender.js` to set your Gmail and app password.

## Folder Structure

```
.
├── message.txt           # File read by Task 1
├── readFile.js           # Task 1 - fs.readFileSync example
├── reportGenerator.js    # Task 2 - local module
├── main.js               # Task 2 - imports local module
├── emailSender.js        # Task 3 - nodemailer example
├── package.json
└── README.md
```
