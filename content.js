/* =====================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT.
   Change the text between the "quotes", save, refresh.
   Keep the quotes and the commas.
   ===================================================== */
const SITE = {
  name: "Yuuki Nishida",
  major: "Software Engineering",
  degree: "Master's Student",
  school: "University of Michigan-Dearborn",
  graduation: "Expected 2027",
  location: "Michigan",

  // HOME
  intro: "I'm a software engineer with a robotics background. I build embedded systems, full-stack web applications and machine learning projects.",
  lookingFor: "I'm looking for a team where I can build real products, learn from people who've been doing this longer than I have and take on problems that push me. Embedded software and software engineering roles are where I feel I'd fit best, but I'm always open to a good conversation.",
  interests: ["Embedded Systems", "Real-Time Systems", "Robotics", "Full-Stack Development", "Machine Learning"],

  // ABOUT  (put your photo in the images folder as profile.png)
  photo: "images/profile.png",
  about: [
    "Hi, I'm Yuuki! I'm pursuing a Master of Software Engineering at the University of Michigan-Dearborn, where I also earned my Bachelor of Science in Robotics Engineering in 2025.",
    "I like working where software meets hardware. My projects range from RTOS firmware for a weather station and a PID-controlled rover to an electronic chessboard, web applications and a driver behavior classifier.",
    "I also have industry experience as an Engineer Support Co-op at DENSO in Southfield, MI (Dec 2023 - Apr 2024), where I assembled automotive wire harnesses, validated their electrical functionality and tested CAN, LIN and Ethernet communication using Vector CANoe."
  ],

  // RESUME
  resume: "files/Yuuki_Nishida_CV_portfolio.pdf",

  // PROJECTS  (copy a whole { ... }, block to add another project)
  // Put screenshots in images/projects using the file names in "images".
  projects: [
    {
      title: "Driver Behavior Model",
      date: "Sep 2026 - Dec 2026",
      description: "Processed UAH-DriveSet accelerometer data and extracted features to classify driving as normal, aggressive or drowsy. Developed and optimized a Random Forest classifier with leave-one-driver-out cross-validation to test generalization to unseen drivers. Compared it against Gradient Boosting, with Random Forest performing best at 54.23% accuracy and a 0.5171 macro F1-score.",
      tools: ["Machine Learning", "Random Forest", "Gradient Boosting"],
      images: ["images/projects/driver-behavior.png"],
      github: "", demo: ""
    },
    {
      title: "Weather Station",
      date: "Jan 2026 - Apr 2026",
      description: "Software Developer. Developed wind vane and anemometer firmware for a TM4C123 ARM Cortex-M4 and integrated the sensors over GPIO and serial interfaces. Led RTOS task development and scheduling to coordinate 5 environmental sensors, and debugged task starvation issues to improve system reliability.",
      tools: ["C/C++", "TM4C123", "RTOS", "GPIO", "GitHub"],
      images: ["images/projects/weather-station.png"],
      github: "", demo: ""
    },
    {
      title: "Personal Finance Website",
      date: "Jan 2026 - Apr 2026",
      description: "Backend lead on a 4-person team. Designed MySQL schemas with the Django ORM and built REST APIs with JWT authentication for registration, login and secure access to financial data. Implemented transaction CRUD, expense categorization, monthly budget tracking and financial summaries.",
      tools: ["Django REST Framework", "MySQL", "JWT", "Jira", "Bitbucket"],
      images: [],
      github: "", demo: ""
    },
    {
      title: "Wireless GPS Tracker",
      date: "Oct 2025 - Dec 2025",
      description: "Individual project. Built a GPS tracker that transmits coordinates over LoRa across a 100-meter test range, with a Flask backend that receives them over Wi-Fi and shows the location on a Leaflet map. Parsed NMEA sentences for latitude and longitude, with successful acquisition in 90% of tests and about a 5-second cold start.",
      tools: ["Arduino Nano", "ESP32", "NEO-6M", "LoRa", "Python", "Flask", "Leaflet"],
      images: ["images/projects/gps-tracker.png"],
      github: "", demo: ""
    },
    {
      title: "Smart Rover",
      date: "Oct 2025 - Dec 2025",
      description: "Individual project. Developed a custom PID controller on an STM32 that holds a target distance from obstacles using ultrasonic feedback and PWM motor control. Split distance measurement, PID calculation and motor control into FreeRTOS tasks, then tuned the gains and measured system response time.",
      tools: ["C", "STM32", "FreeRTOS", "PID", "HC-SR04", "L298N"],
      images: ["images/projects/smart-rover.png"],
      github: "", demo: ""
    },
    {
      title: "Plant Disease Detection Website",
      date: "Sep 2025 - Dec 2025",
      description: "Frontend Developer on a 3-person team. Built a React interface where users upload a plant image and see the predicted disease, description and confidence. Integrated a Flask backend and a model with 86.7% overall accuracy across 71 disease classes, including loading states and error handling.",
      tools: ["React", "Flask", "GitHub"],
      images: ["images/projects/plant-disease.png"],
      github: "", demo: ""
    },
    {
      title: "Electronic Chessboard",
      date: "Sep 2024 - Apr 2025",
      description: "Software Lead on a 4-person team. Wrote 600+ lines of Python chess logic from scratch, including legal moves, checkmate detection and game-state management. Programmed 64-square hardware scanning on a Raspberry Pi 5 with shift registers (96% position detection accuracy) and integrated OpenCV AprilTag recognition (100% piece recognition in testing) and an OLED display.",
      tools: ["Python", "Raspberry Pi 5", "OpenCV", "AprilTag", "OLED"],
      images: ["images/projects/chessboard.png"],
      github: "", demo: ""
    }
  ],

  // SKILLS  (add or remove groups and skills freely)
  skills: [
    { category: "Programming Languages", items: [
      { name: "C", usedIn: "Smart Rover, Weather Station" },
      { name: "C++", usedIn: "Weather Station" },
      { name: "Python", usedIn: "Electronic Chessboard, Wireless GPS Tracker" },
      { name: "JavaScript", usedIn: "Plant Disease Detection Website (React)" }
    ]},
    { category: "Embedded Systems", items: [
      { name: "STM32 and TM4C123", usedIn: "Smart Rover, Weather Station" },
      { name: "Raspberry Pi and Arduino", usedIn: "Electronic Chessboard, Wireless GPS Tracker" },
      { name: "FreeRTOS / RTOS Task Scheduling", usedIn: "Smart Rover, Weather Station" },
      { name: "GPIO and PWM", usedIn: "Weather Station, Smart Rover" },
      { name: "UART, I2C, SPI", usedIn: "Embedded systems development" },
      { name: "PID Control", usedIn: "Smart Rover" }
    ]},
    { category: "Software and Frameworks", items: [
      { name: "React.js", usedIn: "Plant Disease Detection Website" },
      { name: "Django and Django REST Framework", usedIn: "Personal Finance Website" },
      { name: "Flask", usedIn: "Wireless GPS Tracker, Plant Disease Detection Website" },
      { name: "OpenCV", usedIn: "Electronic Chessboard" },
      { name: "REST APIs and JWT Authentication", usedIn: "Personal Finance Website" },
      { name: "Object-Oriented Programming", usedIn: "Software development" }
    ]},
    { category: "Databases and Tools", items: [
      { name: "MySQL", usedIn: "Personal Finance Website" },
      { name: "Git and GitHub", usedIn: "Weather Station, Plant Disease Website, Electronic Chessboard" },
      { name: "Jira", usedIn: "Personal Finance Website" },
      { name: "Docker", usedIn: "Software development" },
      { name: "Visual Studio", usedIn: "Software development" }
    ]}
  ],

  // CONTACT  (paste your links between the quotes; "" hides a card)
  linkedin: "",
  github: "",
  email: "ynishida08@gmail.com"
};
