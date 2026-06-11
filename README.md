# AI Tree Builder

A lightweight, locally-run desktop application designed to instantly parse and build project folder structures from AI-generated text. Made by Niko Krishan.

## The Problem it Solves

When using AI tools to start a new coding project, they often output a structured ASCII folder map (e.g., `├── src/`, `└── index.html`). 

Normally, developers have to manually right-click, create every single folder, and create every single file one by one. AI Tree Builder automates this process. You simply paste the AI-generated text tree into the application, select your target destination folder, and hit generate. It builds the entire directory skeleton and empty files on your local drive instantly.

## Features

* 1-Click Generation: Parses standard ASCII folder trees and builds them natively on your OS.
* 100% Offline: Built entirely with inline SVGs and local assets. Zero internet connection is required to run the application.
* Native OS Integration: Uses Electron to open native file explorer dialogs for fast path selection.
* Custom UI: Responsive interface with Dark/Light mode and custom accent colors that save to local storage.
* Universal Compatibility: Compiles down to a standalone application for Windows, macOS, and Linux.

## How to Setup and Build

To run this project from the source code or compile your own application:

1. Prerequisite: Ensure you have Node.js installed on your computer.
2. Clone or download this repository to your machine.
3. Open your terminal or command prompt, navigate to the folder, and run the setup script for your OS:
   * Windows: Double-click `setup.bat`.
   * Mac / Linux: Open terminal and run `./setup.sh` (Note: You may need to run `chmod +x setup.sh` first to make it executable).
4. This script will cleanly download all required Node modules, fetch Electron, and compile the application.
5. Once the script finishes, open the newly created `dist/` folder. You will find your native application file ready to run (.exe for Windows, .dmg for Mac, or .AppImage for Linux).

## Tech Stack

* Frontend: HTML, CSS, Vanilla JavaScript
* Backend/Wrapper: Node.js, Electron, Electron-Builder