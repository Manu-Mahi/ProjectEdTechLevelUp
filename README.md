# EdTech Level Up
--------------
Team #9 
-------------

---
## Project Overview
EdTech LevelUp is an educational assessment platform designed to help older professors adapt and use digital testing tools. It integrates lockdown functionality, adaptive assessments and Sandbox testing environment where professors can explore tools and features for organizing course materials, setting up group projects, creating grading rubrics and using AI assistance to improve course-specific needs.

## Main Features
1. **Lockdown Mode:** Manage access to course materials during assessments.
2. **Adaptive Learning:** Create and customize adaptive assessment questions.
3. **Sandbox Mode:** Experiment with group project setups before publishing.

---
## Technologies Used
- HTML / JSX
- CSS
- JavaScript
- React
- Vite
- Git and GitHub

---
### Prerequisites
- Node.js and npm
- Git
- VS Code (recommended)

---
### How to access the website

No login or authentication is required to access the application. The prototype assumes that a dummy professor account is already logged in.

**Device & Browser requirments**

- **Target Device:** Desktop or laptop computer.
- **Operating System:** No specific OS restrictions. Compatible with Windows, macOS, and Linux.
- **Browser:** Modern web browser such as Google Chrome, Microsoft Edge, Firefox, or Safari.


**Access Links**

- **Website URL:**  https://project-ed-tech-level-up.vercel.app
- **Github repo:** https://github.com/Manu-Mahi/ProjectEdTechLevelUp



---
### How to use the application
Task1: Lock Assessments
1) Click on Lock Assessments in the sidebar to begin
2) Select from available courses from dashboard (BIO or CHEM)
3) Click on the lock button next to each material to either lock or unlock it
4) Upload new or existing material 
5) Keep track of locked materials count on top
6) Preview accessible materials during exam
7) Click confirm before publishing
8) Click publish to export
9) Success page confirming published task

Task2: Adaptive Assessment
1) Click on Adaptive Assessment in the sidebar to begin
2) Select from available courses from dashboard(BIO or CHEM)
3) Edit or delete existing questions
4) Add questions by either manually typing or uploading existing file
5) Adjust points based on difficulty level as needed
6) Save draft 
7) Preview question list before publishing
8) Click publish assessment once reviewing
9) Success page confirming published task

Task3: Sandbox
1) Click on Sandbox in the sidebar to begin
2) Select Group projects as demonstration
3) Choose class (BIO or CHEM) and Group Project (1,2,3)
4) Edit Project Title, Instructions and Upload materials for additional resources
5) Optional AI help/suggestions for refining instructions
6) Confirm changes and continue to groups
7) Edit the group title and list of groups as needed
8) Choose next to set the rubric
9) Edit points, criterias and Due date
10) Preview the group details before publishing
11) View success screen to confirm completion


---
### Running the project locally 

Requirements:
- Node.js and npm installed
- Desktop web browser (recommended: Google Chrome)
- Internet connection for installing dependencies

Instructions:
1) Open the Manu-Mahi/ProjectEdTechLevelUp  repository.
2) Click **Code -> Download Zip** and extract the downloaded folder 
3) Open the extracted project folder containing package.json in VS code.
4) Open the terminal in VS COde by selecting **Terminal -> New Terminal**
5) Enter **npm install** to install required dependencies
6) Enter **npm run dev** to start the application
7) Open the **local URL** displayed in the terminal (Eg: http://localhost:5173) in your browser.


**Note for Windows users**: If npm commands do not work in PowerShell, use npm.cmd install and npm.cmd run dev instead.

---
### Limitations

- In Sandbox mode only the Group Projects template is available to use. The Open Notes and Group Quiz templates are currently locked since we focused on implementing the Group Projects flow for our prototype.
- Only sample BIO and CHEM exams are available. The prototype does not currently support adding new exams.
- Any AI features in app are hardcoded.
- Minor layout differences may occur on smaller screens.
- The prototype assumes a professor is already logged in using a dummy account. Actual login and authentication functionality are not implemented.

---
### Walkthrough Video tasks 1 - 3 (Early Prototpe)

**Youtube URL:** https://youtu.be/EeYwQ5unas4




