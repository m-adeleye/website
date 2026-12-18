
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import {
    Folder,
    ArrowUpRight,
    FileText,
    Github,
    Mail,
    Terminal,
    Code2,
    ExternalLink,
    Linkedin,
    Download,
    Eye,
    Bot
} from 'lucide-react';

import './index.css';


const projects = [
    {
        //---------------------------------------------------------------------------------------Software Development---------------------------------------------------------------------------------------
        name: 'Software Development',
        tag: 'Azure · C · Python · XGBoost · GameMaker',
        description: 'Cloud apps, game engines, open-source work, and machine learning.',
        stack: ['Azure', 'Docker', 'Git', 'Jira'],
        link: '',
        subprojects: [
            {
                title: 'vCard Contact Database on Microsoft Azure',
                organization: 'Personal Project',
                date: 'December 2026',
                images: [
                    `${import.meta.env.BASE_URL}Vcard_Database_Contacts.png`,
                    `${import.meta.env.BASE_URL}Vcard_Database_Login.png`
                ],
                description: [
                    'Personal project to learn Microsoft Azure: a login-protected website where I upload .vcf contact files and search, download, or delete the saved contacts.',

                    'Python parser turns each vCard into a MongoDB document, stored in Azure Cosmos DB for MongoDB (vCore). Importing the same contact again updates it instead of creating a duplicate.',

                    'Python 3.11 API on Azure Functions handles listing, search, upload, .vcf download, and delete, plus a health endpoint that checks packages, settings, and the database connection without exposing secrets.',

                    'Hosted on Azure Static Web Apps with Microsoft sign-in required for every page and API call, and an allow-list of email addresses for access to the data.',

                    'Every push to GitHub runs the Pytest suite in GitHub Actions and deploys to Azure only if the tests pass. Database credentials stay out of the repository in app settings and GitHub secrets.'
                ],
                stack: [
                    'Microsoft Azure',
                    'Azure Functions',
                    'Azure Static Web Apps',
                    'Cosmos DB for MongoDB',
                    'Python',
                    'JavaScript',
                    'HTML/CSS',
                    'Pytest',
                    'GitHub Actions',
                    'Azure CLI'
                ],
                link: ''
            },

            {
                title: 'Roguelike Dungeon Game Engine (Angel of Death)',
                organization: 'University of Guelph',
                date: 'September 2026 – November 2026',
                image: `${import.meta.env.BASE_URL}Angel_of_Death_image_!.png`,
                description: [
                    'Multi-level roguelike with procedurally generated dungeons, room navigation, combat, an inventory, and player progression.',
                    'Game engine written in C and called from Python through ctypes, with dungeon generation, game logic, and the terminal UI kept in separate modules.',
                    'Tested both sides: Check for the C engine, and unittest for the Python layer and the Python-to-C calls.',
                    'Developed in a shared Docker environment, with work coordinated through GitHub.'
                ],
                stack: ['C', 'Python', 'ctypes', 'Docker', 'Git', 'GitHub', 'Check', 'unittest']
            },
            
            {
                title: 'NLTK Open-Source Contribution',
                organization: 'University of Guelph',
                date: 'September 2025 – December 2025',
                image: `${import.meta.env.BASE_URL}NLTK_test_results.png`,
                description: [
                    'Team project to fix a real issue in NLTK, the open-source Python library for natural language processing.',

                    'Fixed missing-tokenizer errors by reworking how NLTK finds and loads its resources, without breaking code that relies on the old behaviour.',

                    'Packaged the tokenizer data so it installs with pip instead of needing a separate manual download.',

                    'The team wrote 100+ unit and regression tests in Pytest, reaching 100% coverage on the functionality we targeted.',

                    'Opened a pull request against the official NLTK repository and published the fix as a standalone package on PyPI. Work was tracked in Jira and run in Scrum sprints.'
                ],
                stack: [
                    'Python',
                    'NLTK',
                    'Pytest',
                    'PyPI',
                    'Git',
                    'GitHub',
                    'Jira',
                    'Agile/SCRUM'
                ],
                link: 'https://github.com/Julien-ser/nltk_Group1_ENGG4450'
            },
            
            {
                title: 'OathBreaker — Multiplayer Roguelike Game',
                organization: 'Team Passion Project',
                date: '',
                image: `${import.meta.env.BASE_URL}OathBreaker_demo.png`,
                description: [
                    'Multiplayer roguelike built by a team of three in GameMaker (GML), with JavaScript and Java.',

                    'Procedurally generated dungeon layouts, so every run plays differently.',

                    'Custom playable characters and mechanics, co-op multiplayer, audio, and save files that keep player progress between sessions.',

                    'Shared a GitHub repository, split features among the three of us, and merged each other\'s work.'
                ],
                stack: [
                    'GML',
                    'JavaScript',
                    'Java',
                    'GameMaker',
                    'Git',
                    'GitHub',
                    'Multiplayer',
                    'Procedural Generation'
                ],
                link: ''
            },
            
            {
                title: 'ZenQuest — Interactive Brand Marketing Platformer',
                organization: 'Zebra Pen Canada',
                date: '',
                image: `${import.meta.env.BASE_URL}ZenQuest_demo.png`,
                description: [
                    '2D platformer built in GameMaker (GML) and JavaScript to promote seven new Zebra Pen Canada product brands.',

                    'Played at industry trade shows by customers and by representatives from other companies.',

                    'I built the gameplay, controls, and levels around the products. A digital artist made the characters and branded artwork.',

                    'Worked directly with the Marketing Manager: regular builds and demos, with their feedback folded into the next iteration.'
                ],
                stack: [
                    'GML',
                    'JavaScript',
                    'GameMaker',
                    'Game Development',
                    'UI/UX',
                    'Agile',
                    'Stakeholder Communication'
                ],
                link: ''
            },
            
            {
                title: 'Entity Matching & Training Data',
                organization: 'Machine Learning Project',
                date: 'May 2025 – December 2025',
                image: `${import.meta.env.BASE_URL}TealBook_ML_Accuracy.png`,
                description: [
                    'Built and cleaned training data for an XGBoost model that recognizes when inconsistent records refer to the same entity.',

                    'Preprocessing and feature engineering on names, addresses, and jurisdiction fields.',

                    'Helped improve entity-matching accuracy from about 60% to 90%.'
                ],
                stack: [
                    'Python',
                    'XGBoost',
                    'Machine Learning',
                    'Data Preprocessing',
                    'Feature Engineering',
                    'Supervised Learning'
                ],
                link: ''
            }




        ]
    },
    //---------------------------------------------------------------------------------------Robotics---------------------------------------------------------------------------------------
    {
        name: 'Robotics',
        tag: 'ROS2 · CAN bus · Jetson',
        description: 'Motor control, autonomous systems, and robotics software.',
        stack: ['ROS2', 'CAN bus', 'Jetson'],
        link: '',
        subprojects: [
            {
                title: 'E-AWMN — Energy-Aware Warehouse Management Network',
                organization: 'University of Guelph',
                date: 'September 2026 – December 2026',
                videos: [
                    `${import.meta.env.BASE_URL}EAWMN_Demo_1.mp4`,
                    `${import.meta.env.BASE_URL}EAWMN_Demo_2.mp4`
                ],
                description: [
                    'Team of four building a wireless sensor network for warehouse robots. I was responsible for the software and algorithms.',

                    'Six ESP32 nodes that talk only over BLE advertisements: three fixed tracker beacons, two small robot cars, and a sink that relays to a base station.',

                    'Each car works out its own position from the beacons\' signal strength (RSSI): an EMA filter, a log-distance path-loss model, and a weighted least-squares search bounded to the 2 × 2 m grid, which stopped the position from jumping off the map.',

                    'Each car calibrates every beacon at power-on from its known dock position, which removed differences of up to 14 dB between boards. Filtered range at 1 m stayed within 2 cm.',

                    'Cars drive by dead reckoning, corrected by RSSI fixes after each move, which kept the dashboard position within about ±0.5 m of the real car.',

                    'A Flask and Socket.IO dashboard sends each job to the nearest idle car that can finish the trip with 10% charge left. In a 21-job simulation, no robot dropped below that reserve.'
                ],
                stack: [
                    'ESP32',
                    'Embedded Firmware',
                    'BLE',
                    'RSSI Localization',
                    'Wireless Sensor Networks',
                    'Python',
                    'Flask',
                    'Socket.IO'
                ],
                link: ''
            },

            {
                title: 'Autonomous Maze Robot with 6-DOF Arm',
                organization: 'University of Guelph',
                date: 'September 2026 – December 2026',
                video: `${import.meta.env.BASE_URL}Autonomous_Maze_Robot_Run.mp4`,
                description: [
                    'Team of six building a fully autonomous robot that drives through a maze, stops at a traffic light, picks up a bottle with a 6-DOF arm, and brings it back to the start in under 3 minutes.',

                    'Runs on an Arduino Mega with three ultrasonic sensors (one facing forward, two angled 60° to the sides). A PD controller (Kp = 3.0, Kd = 0.6) holds the robot 17 cm from a single wall, or centres it when both walls are in range.',

                    'A colour sensor on the arm stops the robot after two consecutive red readings and restarts it after three green ones, so one bad reading can\'t trigger a stop.',

                    'Arm poses are built from measured link lengths, converted from joint angles to servo PWM, and sent through a PCA9685 driver over I2C. The arm sweeps side to side until the colour sensor finds the bottle.',

                    'Everything runs as one state machine: navigate, wait at the light, grab, turn 180°, retrace the route, drop off. Our best run took about 2 minutes with no wall contact.',

                    'Custom circular chassis designed in SolidWorks and 3D-printed in PLA, built within a $200 parts budget.'
                ],
                stack: [
                    'Arduino',
                    'C++',
                    'PD Control',
                    'Ultrasonic Sensors',
                    'I2C',
                    'PWM',
                    'State Machines',
                    'SolidWorks',
                    '3D Printing'
                ],
                link: ''
            },

            {
                title: 'Multi-Camera Streaming & Rover Monitoring System',
                organization: 'University of Guelph Robotics Team',
                date: 'September 2025 – August 2026',
                image: `${import.meta.env.BASE_URL}Cameras_On_Power_Supply.jpg`,
                description: [
                    'Three live camera feeds from the rover\'s NVIDIA Jetson Orin, shown side by side in the base station so operators can see what the rover sees.',

                    'ROS2 nodes capture video from USB webcams and an Intel RealSense depth camera. FastAPI streams each feed to the browser as MJPEG.',

                    'Tracked down frame flickering, colour corruption, and encoding bugs that made the feeds unreliable.',

                    'The feeds sit in the NiceGUI dashboard next to telemetry and rover controls. Camera drivers and ROS2 packages run in Docker.'
                ],
                stack: [
                    'Python',
                    'ROS2',
                    'OpenCV',
                    'FastAPI',
                    'NiceGUI',
                    'Docker',
                    'NVIDIA Jetson',
                    'Intel RealSense',
                    'MJPEG'
                ],
                link: ''
            },
            
            {
                title: '3-DOF Robotic Arm Control System',
                organization: 'University of Guelph Robotics Team',
                date: 'September 2025 – August 2026',
                video: `${import.meta.env.BASE_URL}Arm_Motor_Test.mp4`,
                description: [
                    'Python ROS2 nodes that drive a 3-DOF robotic arm from an Xbox controller.',

                    'Three ODrive S1 motor controllers share a CAN bus with an NVIDIA Jetson Orin Nano over SocketCAN, so each joint is controlled independently.',

                    'Uses ODrive\'s CANSimple protocol for velocity commands, state changes, and node addressing.',

                    'Configurable joystick deadzones filter out drift. A command timeout stops the motors if controller input or communication drops out.'
                ],
                stack: [
                    'Python',
                    'ROS2',
                    'CAN bus',
                    'SocketCAN',
                    'ODrive S1',
                    'NVIDIA Jetson',
                    'Linux'
                ],
                link: ''
            },
            
            {
                title: 'DYNAMIXEL Motor Control & Robotic Claw Integration',
                organization: 'University of Guelph Robotics Team',
                date: 'September 2025 – August 2026',
                video: `${import.meta.env.BASE_URL}Dynamixel_Claw_Motor_Test.mp4`,
                description: [
                    'Python ROS2 nodes that control the three DYNAMIXEL servos on the rover\'s claw over USB serial, using the DYNAMIXEL SDK and Protocol 2.0.',

                    'Xbox controller input arrives on the ROS2 /joy topic. The sticks, triggers, and bumpers each drive a motor in both directions.',

                    'Each motor has its own command topic, plus configurable speeds, velocity limits, and deadzones.',

                    'Joystick handling and motor communication are separate nodes. The motor node handles device detection, communication diagnostics, and a controlled shutdown.'
                ],
                stack: [
                    'Python',
                    'ROS2',
                    'DYNAMIXEL SDK',
                    'Protocol 2.0',
                    'USB Serial',
                    'Linux',
                    'Robotic Manipulation'
                ],
                link: ''
            },
            
            {
                title: 'Wireless Network Infrastructure & Rover Communication',
                organization: 'University of Guelph Robotics Team',
                date: 'September 2025 – August 2026',
                image: `${import.meta.env.BASE_URL}Wifi_Network_Box_Display.jpg`,
                description: [
                    'Set up the Ubiquiti Rocket M2 radio link between the Ubuntu base station and the rover\'s NVIDIA Jetson Orin.',

                    'Assigned static IPs across the base station, Jetson, and radios, and configured a 2.4 GHz access point with WPA2 and airMAX, powered by 24V passive PoE.',

                    'Debugged discovery, routing, and connectivity problems with nmcli, ip, ping, and ARP.'
                ],
                stack: [
                    'Linux',
                    'Ubuntu',
                    'TCP/IP',
                    'Ethernet',
                    'Ubiquiti',
                    'NVIDIA Jetson',
                    'WPA2',
                    'PoE',
                    'Network Troubleshooting'
                ],
                link: ''
            },
            
            {
                title: 'Webots Mars Rover Simulation & ROS2 Integration',
                organization: 'University of Guelph Robotics Team',
                date: 'September 2025 – August 2026',
                video: `${import.meta.env.BASE_URL}Drumheller_Rover_Simulation.mp4`,
                description: [
                    'Physics-based Mars rover simulation in Webots (C++) that models driving, steering, and how the rover interacts with its environment.',

                    'Joystick input passes through ROS2 and becomes motor and steering commands for the simulated rover.',

                    'Lets the team test and debug control code in simulation before running it on the real rover.'
                ],
                stack: [
                    'C++',
                    'Webots',
                    'ROS2',
                    'Python',
                    'Robotics Simulation',
                    'Joystick Control',
                    'Linux'
                ],
                link: ''
            },
            
            {
                title: 'Mars Rover Base Station & ROS2 Dashboard',
                organization: 'University of Guelph Robotics Team',
                date: 'September 2025 – August 2026',
                image: `${import.meta.env.BASE_URL}Basestation_Low_Quality.jpg`,
                description: [
                    'Web dashboard for the rover built with Python, ROS2, and NiceGUI. Telemetry, controller input, GPS, camera feeds, and competition tasks are all on one screen.',

                    'Exchanges data with the rover hardware and control nodes through ROS2 publishers and subscribers.',

                    'The ROS2 Humble environment runs in Docker Compose, so every team member works with the same setup.',

                    'I maintain the team\'s GitHub repository of ROS2 packages, Docker configurations, and documentation.'
                ],
                stack: [
                    'Python',
                    'ROS2',
                    'NiceGUI',
                    'Docker',
                    'Docker Compose',
                    'Linux',
                    'Git',
                    'GitHub',
                    'Web Development'
                ],
                link: ''
            },
            
            {
                title: 'u-blox GNSS Integration & GPS Navigation System',
                organization: 'University of Guelph Robotics Team',
                date: 'September 2025 – August 2026',
                image: `${import.meta.env.BASE_URL}Ublox_GPS_Output_Terminal.png`,
                description: [
                    'Connected u-blox ZED-F9P GNSS receivers to the rover\'s NVIDIA Jetson. A Python ROS2 node publishes the rover\'s position to the base station.',

                    'Map features in the base station: live rover position, waypoints, route display, and CSV logging of coordinates.',

                    'Path recording, started and stopped by the operator, that draws where the rover has driven.',

                    'Runs in Docker Compose with USB passthrough for the receiver and ROS2 networking to the base station.'
                ],
                stack: [
                    'Python',
                    'ROS2',
                    'u-blox ZED-F9P',
                    'GNSS',
                    'NVIDIA Jetson',
                    'Docker Compose',
                    'Linux',
                    'GPS Navigation'
                ],
                link: ''
            }






        ]
    },
    //---------------------------------------------------------------------------------------Embedded Systems---------------------------------------------------------------------------------------
    {
        name: 'Embedded Systems',
        tag: 'FPGA · VHDL · Vivado',
        description: 'Digital logic, processor design, and embedded development.',
        stack: ['FPGA', 'VHDL', 'Vivado'],
        link: '',
        subprojects: [
            {
                title: '16-Bit Single-Cycle CPU Design',
                organization: 'University of Guelph',
                date: 'March 2025 – April 2025',

                images: [
                    `${import.meta.env.BASE_URL}Waveform_1.png`,
                    `${import.meta.env.BASE_URL}Waveform_2.png`,
                    `${import.meta.env.BASE_URL}Waveform_3.png`,
                    `${import.meta.env.BASE_URL}Schematic_1.png`,
                    `${import.meta.env.BASE_URL}Schematic_2.png`,
                    `${import.meta.env.BASE_URL}Schematic_3.png`
                ],


                description: [
                    '16-bit single-cycle processor in VHDL with a Harvard architecture. It runs 11 MIPS-style instructions covering arithmetic, loads and stores, branches, and jumps.',

                    'The datapath is built from a 16-bit ALU, a 16-register file, a control unit, a program counter, and separate instruction and data memories.',

                    'Verified with VHDL testbenches running a 16-instruction test program.',

                    'Traced incorrect branching in the Vivado waveforms to branch timing and next-PC selection, then fixed it with ALU zero detection and changes to the PC multiplexer logic.'
                ],

                stack: [
                    'VHDL',
                    'Xilinx Vivado',
                    'FPGA',
                    'Computer Architecture',
                    'MIPS',
                    'Digital Logic',
                    'Testbenches',
                    'Waveform Analysis'
                ],

                link: ''
            },

            {
                title: 'FPGA Matrix Multiplication Accelerator (VHDL vs. HLS)',
                organization: 'University of Guelph',
                date: 'November 2026 – December 2026',

                images: [
                    `${import.meta.env.BASE_URL}Matrix_Board_Demo.jpg`,
                    `${import.meta.env.BASE_URL}Matrix_Block_Diagram.png`,
                    `${import.meta.env.BASE_URL}Matrix_FSM.png`,
                    `${import.meta.env.BASE_URL}Matrix_Waveform.png`,
                    `${import.meta.env.BASE_URL}Matrix_HLS_Speed_Area.png`,
                    `${import.meta.env.BASE_URL}Matrix_HLS_Csim.png`,
                    `${import.meta.env.BASE_URL}Matrix_Timing_Summary.png`,
                    `${import.meta.env.BASE_URL}Matrix_Utilization.png`
                ],

                description: [
                    'Team of four building a hardware accelerator that multiplies two 3×3 matrices of 6-bit values on a Nexys A7 (Artix-7) FPGA, written twice: by hand in VHDL and in C++ with Vivado HLS.',

                    'VHDL version: one shared multiply-accumulate unit driven by a five-state FSM. You enter the matrices one element at a time on the board\'s switches and read the results in hex on the seven-segment display.',

                    'Computes a full matrix in 91 clock cycles using 166 LUTs, 58 flip-flops, and no DSP blocks, and meets timing at 100 MHz with 1.67 ns of slack.',

                    'HLS version: the same algorithm in C++, synthesized as 22 solutions with different directives (unrolling, pipelining, array partitioning, dataflow, inline) and checked against 502 test cases in C simulation and C/RTL co-simulation.',

                    'Pipelining combined with array partitioning gave the best trade-off at 14 cycles and 3 DSPs. A fully parallel version produced a new matrix every clock cycle using 27 DSPs.',

                    'Verified the VHDL design with testbenches and post-implementation timing simulation, and it gave correct results on the board with the TA\'s matrices during the demo.'
                ],

                stack: [
                    'VHDL',
                    'C++',
                    'Vivado HLS',
                    'Xilinx Vivado',
                    'FPGA',
                    'Nexys A7',
                    'Finite State Machines',
                    'Testbenches'
                ],

                link: ''
            }
        ]
    }
];


const experiences = [
    {
        company: 'The Reynolds and Reynolds Company',
        position: 'Business Analyst',
        location: 'Mississauga, ON',
        date: 'January 2026 – August 2026',
        image: `${import.meta.env.BASE_URL}Reynolds_And_Reynolds_Logo.png`,

        description: [
            'Software QA on a team of 6+ business analysts, validating developer changes before release.',

            'Wrote and ran 15+ API test cases per change in Insomnia to catch defects and regressions.',

            'Worked with 5+ software developers to go over test results and clarify requirements against customer needs.',

            'Tracked tickets, test progress, and QA documentation on a GitHub Kanban board.',

            'Contributed to an 83% reduction in regression issues and potential software errors.'
        ],

        stack: [
            'Quality Assurance',
            'API Testing',
            'Insomnia',
            'GitHub',
            'Kanban',
            'Regression Testing'
        ]
    },

    {
        company: 'TealBook',
        position: 'Junior Software Developer',
        location: 'Toronto, ON',
        date: 'May 2025 – December 2025',
        image: `${import.meta.env.BASE_URL}TealBook_Logo.png`,

        description: [
            'One of four developers improving an XGBoost entity-matching model.',

            'Built features for matching records with inconsistent names, addresses, and jurisdiction information.',

            'Generated and reviewed 11,000+ synthetic training candidates with Python and Pandas.',

            'Contributed to raising the model\'s F1 score from about 60% to 90%.',

            'Worked with the product and application development teams on feedback and model evaluation.'
        ],

        stack: [
            'Python',
            'Pandas',
            'XGBoost',
            'Machine Learning',
            'Feature Engineering',
            'Data Processing'
        ]
    },

    {
        company: 'University of Guelph Robotics Team',
        position: 'Software Lead',
        location: 'Guelph, ON',
        date: 'September 2025 – Present',
        image: `${import.meta.env.BASE_URL}UGRT_Logo.jpg`,

        description: [
            'Manage a software team of 10+ students building the ROS2 software for the team\'s Mars rover, which runs on an NVIDIA Jetson Orin.',

            'Built the base station: a NiceGUI and ROS2 dashboard showing telemetry, controller input, GPS, three live camera feeds, and competition tasks.',

            'Wrote ROS2 control nodes for the 3-DOF arm (ODrive S1 motor controllers over CAN bus) and the claw (DYNAMIXEL servos over USB serial), both driven from an Xbox controller.',

            'Integrated u-blox GNSS receivers for live rover position, waypoints, and path recording, and set up the Ubiquiti radio link between the base station and the rover.',

            'Maintain the team\'s GitHub repository and the Docker Compose setup for ROS2 Humble, so every member works in the same environment.'
        ],

        stack: [
            'ROS2',
            'Python',
            'Docker',
            'NVIDIA Jetson',
            'CAN bus',
            'Linux',
            'Team Leadership'
        ]
    },

    {
        company: 'Zebra Pen Canada',
        position: 'Freelance Graphic Designer & Video Programmer',
        location: 'Oakville, ON',
        date: 'April 2020 – Present',
        image: `${import.meta.env.BASE_URL}Zebra_Pen_Logo.png`,

        description: [
            'Built a promotional game in GameMaker (GML) with a digital artist (see ZenQuest under Projects).',

            'Design graphics, promotional videos, and posters for product launches, social media, and client presentations.',

            'Revise work based on feedback from the marketing team.'
        ],

        stack: [
            'GML',
            'GameMaker',
            'Graphic Design',
            'Video Editing',
            'Digital Marketing',
            'Creative Development'
        ]
    }
];


const skills = [
    {
        category: 'Programming Languages',
        items: [
            'Python',
            'C',
            'C++',
            'C#',
            'Java',
            'JavaScript',
            'Swift',
            'VHDL',
            'Verilog',
            'HTML/CSS',
            'GML'
        ]
    },
    {
        category: 'Frameworks & Libraries',
        items: [
            'ROS2',
            'React',
            'Node.js',
            'NumPy',
            'Pandas',
            'Pytest'
        ]
    },
    {
        category: 'Development Tools',
        items: [
            'Git',
            'GitHub',
            'GitHub Actions',
            'Docker',
            'Microsoft Azure',
            'Linux',
            'Xcode',
            'Insomnia',
            'Jira',
            'Xilinx Vivado',
            'Xilinx ISE'
        ]
    },
    {
        category: 'Embedded Systems & Hardware',
        items: [
            'NVIDIA Jetson',
            'Raspberry Pi',
            'Arduino',
            'CAN Bus',
            'UART',
            'FPGA'
        ]
    },
    {
        category: 'Digital Design',
        items: [
            'CPU Datapaths',
            'Control Units',
            'ALUs',
            'Register Files',
            'Digital Logic'
        ]
    },
    {
        category: 'Engineering & Design Software',
        items: [
            'AutoCAD',
            'SolidWorks',
            'QGIS',
            'ArcGIS',
            'Microsoft Excel',
            'LibreOffice Calc'
        ]
    },
    {
        category: 'Professional Skills',
        items: [
            'Team Leadership',
            'Teamwork',
            'Technical Communication',
            'Agile/SCRUM',
            'Quality Assurance',
            'API Testing'
        ]
    }
];


function App() {
    const [page, setPage] = useState('home');
    const [selected, setSelected] = useState(null);
    const [expandedImage, setExpandedImage] = useState(null);
        useEffect(() => {
        function handleEscape(event) {
            if (event.key === 'Escape') {
                setExpandedImage(null);
            }
        }

        window.addEventListener('keydown', handleEscape);

        return () => {
            window.removeEventListener('keydown', handleEscape);
        };
    }, []);

    const nav = ['home', 'projects', 'experience', 'contact'];

    function navigate(item) {
        setPage(item);
        setSelected(null);
    }
    useEffect(() => {
    if (page === 'projects' && selected) {
        document.getElementById('selected-project')?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
    }, [page, selected]);
    return (
        <main className="min-h-screen px-4 py-10 md:px-8 md:py-16 flex justify-center">
            <div className="w-full max-w-7xl">

                <div className="mb-5 flex items-center justify-between text-xs text-slate-500">
                    <span>
                        <span className="text-[#7ee2a0]">●</span> seeking 8–12 month co-op · May 2027
                    </span>
                    <span>madeleye / v1.0</span>
                </div>

                <section className="overflow-hidden rounded-xl border border-[#34404c] bg-[#101318] shadow-[0_20px_80px_rgba(0,0,0,.35)]">

                    <header className="flex items-center justify-between border-b border-[#313b47] px-5 py-4">
                        <div className="flex gap-2">
                            <span className="h-3 w-3 rounded-full bg-[#ff605c]" />
                            <span className="h-3 w-3 rounded-full bg-[#ffbd44]" />
                            <span className="h-3 w-3 rounded-full bg-[#00ca4e]" />
                        </div>

                        <span className="text-xs text-slate-400">
                            portfolio ~/ {page}
                        </span>

                        <Terminal size={16} className="text-slate-500" />
                    </header>

                    <div className="px-5 py-7 md:px-10 md:py-10">

                        <nav
                            aria-label="Main navigation"
                            className="mb-12 flex flex-wrap gap-5 text-xs md:text-sm"
                        >
                            {nav.map(item => (
                                <button
                                    key={item}
                                    onClick={() => navigate(item)}
                                    className={
                                        page === item
                                            ? 'text-[#7ee2a0]'
                                            : 'text-slate-300 hover:text-[#7ee2a0]'
                                    }
                                >
                                    {page === item ? '~/' : ''}
                                    {item}
                                </button>
                            ))}
                        </nav>
                       {/*Home tab  */}
                        {page === 'home' && (
                            <>
                                {/* Introduction and profile picture */}
                                <div className="mb-12 grid grid-cols-1 items-center gap-8 md:grid-cols-[1fr_260px]">

                                    <div>
                                        <Prompt command="whoami" />

                                        <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-100 md:text-5xl">
                                            Marco Adeleye
                                            <span className="animate-pulse text-[#7ee2a0]">
                                                _
                                            </span>
                                        </h1>

                                        <p className="max-w-xl text-sm leading-7 text-[#a7b2c2]">
                                            Fourth-year Computer Engineering co-op student at the
                                            University of Guelph and Software Lead on the UofG
                                            Robotics Team. I mostly work on robotics software,
                                            embedded systems, and the tooling around them.
                                        </p>
                                    </div>

                                    <div>
                                        <Prompt command="display ./profile.png" />

                                        <div className="overflow-hidden rounded-lg border border-[#34404c] bg-[#151d20] p-2">
                                            <img
                                                src={`${import.meta.env.BASE_URL}Linkedin_Profile_Picture.png`}
                                                alt="Marco Adeleye"
                                                className="aspect-square w-full rounded-md object-cover"
                                            />
                                        </div>
                                    </div>

                                </div>

                                {/* Projects section */}
                                <section className="mt-12">
                                    <ProjectGrid
                                        onSelect={(project) => {
                                            setSelected(project);
                                            setPage('projects');
                                        }}
                                    />
                                </section>

                                {/* Technical Skills section */}
                                <SkillsSection />

                                {/* Education section */}
                                <EducationSection />
                            </>
                        )}



                        {/*Projects tab  */} 
                        {page === 'projects' && (
                            <>
                                <Prompt command="ls ./projects" />

                                <h1 className="mb-6 text-2xl font-semibold">
                                    Projects
                                    <span className="text-[#7ee2a0]">/</span>
                                </h1>

                                <ProjectGrid onSelect={setSelected} />
                            </>
                        )}
                        {/*Experience tab  */}
                        {page === 'experience' && (
                            <>
                                <Prompt command="cat ./experience" />

                                <h1 className="mb-8 text-2xl font-semibold text-slate-100">
                                    Professional Experience
                                    <span className="text-[#7ee2a0]">/</span>
                                </h1>

                                <div className="flex flex-col gap-6">

                                    {experiences.map((experience, index) => (

                                        <div
                                            key={index}
                                            className="rounded-lg border border-[#34404c] bg-[#101318] p-5 md:p-7"
                                        >

                                            <div className="grid grid-cols-1 gap-6 md:grid-cols-[220px_1fr]">

                                                {/* Company logo */}
                                                <div className="flex items-start justify-center">

                                                    {experience.image ? (
                                                        <button
                                                            type="button"
                                                            onClick={() => setExpandedImage(experience.image)}
                                                            className="group relative flex w-full items-center justify-center overflow-hidden rounded-lg border border-[#34404c] bg-white p-5 cursor-zoom-in hover:border-[#7ee2a0] transition-colors"
                                                        >
                                                            <img
                                                                src={experience.image}
                                                                alt={`${experience.company} logo`}
                                                                className="max-h-36 w-full object-contain"
                                                                loading="lazy"
                                                            />
                                                        </button>
                                                    ) : (
                                                        // Placeholder when there is no logo (not clickable)
                                                        <div className="flex h-36 w-full items-center justify-center rounded-lg border border-[#34404c] bg-[#151d20]">
                                                            <Bot size={56} className="text-[#7ee2a0]" />
                                                        </div>
                                                    )}

                                                </div>

                                                {/* Experience information */}
                                                <div>

                                                    <h2 className="mb-2 text-xl font-semibold text-slate-100">
                                                        {experience.position}
                                                    </h2>

                                                    <p className="mb-1 text-sm font-semibold text-[#7ee2a0]">
                                                        {experience.company}
                                                    </p>

                                                    <p className="mb-5 text-xs text-slate-400">
                                                        {experience.location} | {experience.date}
                                                    </p>

                                                    {/* Resume-style bullet points */}
                                                    <ul className="mb-6 list-disc space-y-3 pl-5 text-sm leading-7 text-[#a7b2c2]">

                                                        {experience.description.map((point, i) => (
                                                            <li key={i}>
                                                                {point}
                                                            </li>
                                                        ))}

                                                    </ul>

                                                    {/* Technologies and skills */}
                                                    <StackLine items={experience.stack} />

                                                </div>

                                            </div>

                                        </div>

                                    ))}

                                </div>
                            </>
                        )}


                        {/* Contact tab */}
                        {page === 'contact' && (
                            <>
                                <Prompt command="cat ./contact.txt" />

                                <h1 className="mb-3 text-2xl font-semibold text-slate-100">
                                    Contact
                                    <span className="text-[#7ee2a0]">/</span>
                                </h1>

                                <p className="mb-8 text-sm leading-7 text-[#a7b2c2]">
                                    I'm looking for an 8–12 month co-op starting May 2027.
                                    Email is the best way to reach me.
                                </p>

                                <div className="grid gap-4 md:grid-cols-2">

                                    {/* Email */}
                                    <a
                                        href="mailto:madeleye@uoguelph.ca"
                                        className="group rounded-lg border border-[#34404c] bg-[#101318] p-6 transition-colors hover:border-[#7ee2a0] hover:bg-[#18221e]"
                                    >
                                        <div className="mb-4 flex items-center justify-between">
                                            <Mail size={24} className="text-[#7ee2a0]" />
                                            <ArrowUpRight
                                                size={18}
                                                className="text-slate-500 group-hover:text-[#7ee2a0]"
                                            />
                                        </div>

                                        <h2 className="mb-2 text-lg font-semibold text-slate-100">
                                            Email
                                        </h2>

                                        <p className="break-all text-sm text-[#a7b2c2]">
                                            madeleye@uoguelph.ca
                                        </p>
                                    </a>

                                    {/* LinkedIn */}
                                    <a
                                        href="https://www.linkedin.com/in/marco-adeleye-uofg/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group rounded-lg border border-[#34404c] bg-[#101318] p-6 transition-colors hover:border-[#7ee2a0] hover:bg-[#18221e]"
                                    >
                                        <div className="mb-4 flex items-center justify-between">
                                            <Linkedin size={24} className="text-[#7ee2a0]" />
                                            <ArrowUpRight
                                                size={18}
                                                className="text-slate-500 group-hover:text-[#7ee2a0]"
                                            />
                                        </div>

                                        <h2 className="mb-2 text-lg font-semibold text-slate-100">
                                            LinkedIn
                                        </h2>

                                        <p className="break-all text-sm text-[#a7b2c2]">
                                            linkedin.com/in/marco-adeleye-uofg
                                        </p>
                                    </a>

                                </div>

                                {/* Resume */}
                                <section className="mt-10">

                                    <Prompt command="ls ./resume.pdf" />

                                    <h2 className="mb-5 text-xl font-semibold text-slate-100">
                                        Resume
                                        <span className="text-[#7ee2a0]">/</span>
                                    </h2>

                                    <div className="rounded-lg border border-[#34404c] bg-[#101318] p-6">

                                        <div className="mb-6 flex items-center gap-4">
                                            <div className="rounded-lg border border-[#34404c] p-3">
                                                <FileText
                                                    size={28}
                                                    className="text-[#7ee2a0]"
                                                />
                                            </div>

                                            <div>
                                                <h3 className="font-semibold text-slate-100">
                                                    Marco Adeleye - Resume
                                                </h3>

                                                <p className="mt-1 text-xs text-slate-400">
                                                    PDF Document
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap gap-3">

                                            {/* View resume */}
                                            <a
                                                href={`${import.meta.env.BASE_URL}resume.pdf`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 rounded-md border border-[#34404c] px-4 py-3 text-sm text-[#7ee2a0] transition-colors hover:border-[#7ee2a0] hover:bg-[#18221e]"
                                            >
                                                <Eye size={17} />
                                                View Resume
                                                <ArrowUpRight size={14} />
                                            </a>

                                            {/* Download resume */}
                                            <a
                                                href={`${import.meta.env.BASE_URL}resume.pdf`}
                                                download="Marco_Adeleye_Resume.pdf"
                                                className="inline-flex items-center gap-2 rounded-md border border-[#7ee2a0] bg-[#7ee2a0] px-4 py-3 text-sm font-semibold text-[#101318] transition-colors hover:bg-[#a0f0ba]"
                                            >
                                                <Download size={17} />
                                                Download Resume
                                            </a>

                                        </div>

                                    </div>

                                </section>
                            </>
                        )}



                        {/* Selected project details */}
                        {selected && (
                            <div
                                id="selected-project"
                                className="mt-7 scroll-mt-6 rounded-lg border border-[#7ee2a0]/40 bg-[#151d20] p-5"
                            >

                                {/* Panel header */}
                                <div className="mb-5 flex items-center justify-between">
                                    <h2 className="font-semibold text-[#7ee2a0]">
                                        ./{selected.name.toLowerCase()}
                                    </h2>

                                    <button
                                        onClick={() => setSelected(null)}
                                        className="text-sm text-slate-400 hover:text-white"
                                    >
                                        [close]
                                    </button>
                                </div>

                                {/* Detailed project view - Projects tab only */}
                                {page === 'projects' && selected.subprojects ? (

                                    <div className="space-y-6">
                                        {selected.subprojects.map(project => (

                                            // Each project gets its own card
                                            <div
                                                key={project.title}
                                                className="grid gap-6 rounded-lg border border-[#34404c] bg-[#101318] p-5 md:p-6 lg:grid-cols-2"
                                            >




                                            {/* Project images or video */}
                                            <div className="flex flex-col gap-3">

                                                {/* One video (video) or several (videos), stacked */}
                                                {project.video || project.videos ? (

                                                    (project.videos || [project.video]).map(video => (
                                                        <div
                                                            key={video}
                                                            className="overflow-hidden rounded-lg border border-[#34404c] bg-black"
                                                        >
                                                            <video
                                                                controls
                                                                playsInline
                                                                preload="metadata"
                                                                poster={project.image || undefined}
                                                                className="h-auto w-full"
                                                            >
                                                                <source
                                                                    src={video}
                                                                    type="video/mp4"
                                                                />
                                                            </video>
                                                        </div>
                                                    ))

                                                ) : project.images ? (

                                                    project.images.map((image, index) => (

                                                        <button
                                                            key={index}
                                                            type="button"
                                                            onClick={() => setExpandedImage(image)}
                                                            className="group relative overflow-hidden rounded-lg border border-[#34404c] bg-black cursor-zoom-in hover:border-[#7ee2a0] transition-colors"
                                                        >
                                                            <img
                                                                src={image}
                                                                alt={`${project.title} - Image ${index + 1}`}
                                                                className="w-full h-auto object-contain"
                                                                loading="lazy"
                                                            />

                                                            <span className="absolute bottom-3 right-3 rounded bg-black/75 px-3 py-1 text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                                                Click to expand
                                                            </span>
                                                        </button>

                                                    ))

                                                ) : project.image ? (

                                                    <button
                                                        type="button"
                                                        onClick={() => setExpandedImage(project.image)}
                                                        className="group relative overflow-hidden rounded-lg border border-[#34404c] bg-black cursor-zoom-in hover:border-[#7ee2a0] transition-colors"
                                                    >
                                                        <img
                                                            src={project.image}
                                                            alt={`${project.title} screenshot`}
                                                            className="w-full h-auto object-contain"
                                                            loading="lazy"
                                                        />

                                                        <span className="absolute bottom-3 right-3 rounded bg-black/75 px-3 py-1 text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                                            Click to expand
                                                        </span>
                                                    </button>

                                                ) : null}

                                            </div>




                                                {/* Project information */}
                                                <div className="flex flex-col justify-center">

                                                    {/* Project title */}
                                                    <h3 className="mb-2 text-xl font-bold text-slate-100">
                                                        {project.title}
                                                        <span className="text-[#7ee2a0]">_</span>
                                                    </h3>

                                                    {/* University and date */}
                                                    <p className="mb-5 text-xs text-[#7ee2a0]">
                                                        {project.organization}
                                                        {project.date && ` | ${project.date}`}
                                                    </p>

                                                    {/* Project description */}
                                                    <ul className="mb-5 space-y-3 text-sm leading-6 text-slate-300">
                                                        {project.description.map((point, index) => (
                                                            <li
                                                                key={index}
                                                                className="flex items-start gap-3"
                                                            >
                                                                <span className="mt-1 text-[#7ee2a0]">
                                                                    &gt;
                                                                </span>

                                                                <span>{point}</span>
                                                            </li>
                                                        ))}
                                                    </ul>

                                                    {/* Technologies used */}
                                                    <StackLine items={project.stack} />

                                                </div>

                                            </div>
                                        ))}
                                    </div>

                                ) : (

                                    /* Original description - Home tab and other cards */
                                    <>
                                        <p className="mb-4 text-sm leading-7 text-slate-300">
                                            {selected.description}
                                        </p>

                                        <StackLine items={selected.stack} />
                                    </>
                                )}
                            </div>
                        )}


                        <footer className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#313b47] pt-5 text-xs text-slate-500">

                            <span>
                                <span className="text-[#7ee2a0]">
                                    visitor@portfolio
                                </span>
                                :~${' '}
                                <span className="animate-pulse">
                                    ▋
                                </span>
                            </span>


                            <div className="flex gap-4">
                                {/* GitHub */}
                                <a
                                    href="https://github.com/m-adeleye"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="GitHub"
                                    className="hover:text-[#7ee2a0]"
                                >
                                    <Github size={17} />
                                </a>

                                {/* LinkedIn */}
                                <a
                                    href="https://www.linkedin.com/in/marco-adeleye-uofg/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn"
                                    className="hover:text-[#7ee2a0]"
                                >
                                    <Linkedin size={17} />
                                </a>

                                {/* Email */}
                                <a
                                    href="mailto:madeleye@uoguelph.ca"
                                    aria-label="Email"
                                    className="hover:text-[#7ee2a0]"
                                >
                                    <Mail size={17} />
                                </a>
                            </div>


                        </footer>

                    </div>
                </section>

                <p className="mt-5 text-center text-xs text-slate-600">
                    © 2026 Marco Adeleye.
                </p>

            </div>
        
            {/* Fullscreen image viewer */}
            {expandedImage && (

                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 md:p-10"
                    onClick={() => setExpandedImage(null)}
                    role="presentation"
                >

                    {/* Close button */}
                    <button
                        type="button"
                        onClick={() => setExpandedImage(null)}
                        className="absolute right-6 top-6 z-10 rounded-lg border border-[#34404c] bg-[#101318] px-4 py-2 text-sm text-[#7ee2a0] hover:border-[#7ee2a0]"
                    >
                        [close] ✕
                    </button>

                    {/* Expanded image */}
                    <img
                        src={expandedImage}
                        alt="Expanded project image"
                        className="max-h-[90vh] max-w-[95vw] object-contain rounded-lg"
                        onClick={(e) => e.stopPropagation()}
                    />

                </div>

            )}
    
        </main>
    );
}

function Prompt({ command }) {
    return (
        <p className="mb-5 text-sm text-[#7ee2a0]">
            ~ $ {command}
        </p>
    );
}

// Plain-text list of technologies, printed like terminal output instead of tag chips
function StackLine({ items }) {
    return (
        <p className="text-xs leading-6 text-slate-400">
            <span className="text-[#7ee2a0]">stack:</span> {items.join(' · ')}
        </p>
    );
}

function ProjectGrid({ onSelect}) {
    return (
        <>
        <div className="mb-5">
            <Prompt command="ls ./projects" />
        </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map(project => (
                    <button
                        key={project.name}
                        onClick={() => onSelect(project)}
                        className="group rounded-lg border border-[#34404c] p-5 text-left hover:border-[#7ee2a0] hover:bg-[#18221e]"
                    >
                        <div className="mb-3 flex items-center gap-2">
                            <Folder
                                size={19}
                                className="text-[#7ee2a0]"
                            />

                            <span className="text-sm font-semibold text-slate-100">
                                {project.name}
                            </span>

                            <ArrowUpRight
                                size={14}
                                className="ml-auto text-slate-500 group-hover:text-[#7ee2a0]"
                            />
                        </div>

                        <p className="text-xs leading-6 text-[#a7b2c2]">
                            {project.tag}
                        </p>
                    </button>
                ))}
            </div>
        </>
    );
}


function EducationSection() {
    const coursework = [
        'Autonomous Systems & Robotics',
        'Software Systems Development and Integration',
        'Embedded Reconfigurable Systems',
        'Wireless Sensor Networks',
        'Large-Scale Software Architecture',
        'Data Structures'
    ];

    return (
        <section className="mt-12">

            <Prompt command="cat ./education.txt" />

            <h2 className="mb-6 text-2xl font-semibold text-slate-100">
                Education
                <span className="text-[#7ee2a0]">/</span>
            </h2>

            <div className="rounded-lg border border-[#34404c] bg-[#101318] p-5 md:p-7">

                {/* University and degree */}
                <div className="mb-6 flex flex-wrap items-start justify-between gap-4">

                    <div>
                        <h3 className="mb-2 text-xl font-semibold text-slate-100">
                            University of Guelph
                        </h3>

                        <p className="mb-2 text-sm text-[#7ee2a0]">
                            Bachelor of Engineering, Computer Engineering (Co-op)
                        </p>

                        <p className="text-xs text-slate-400">
                            Guelph, Ontario
                        </p>
                    </div>

                    <span className="text-xs text-slate-400">
                        September 2023 – May 2028
                    </span>

                </div>

                {/* Concentrations */}
                <div className="mb-6">
                    <h4 className="mb-3 text-sm font-semibold text-slate-100">
                        Concentrations
                    </h4>

                    <p className="text-sm text-[#a7b2c2]">
                        Robotics · Software Design
                    </p>
                </div>

                {/* Relevant coursework */}
                <div className="mb-6">
                    <h4 className="mb-3 text-sm font-semibold text-slate-100">
                        Relevant Coursework
                    </h4>

                    <div className="grid gap-3 sm:grid-cols-2">
                        {coursework.map(course => (
                            <div
                                key={course}
                                className="flex items-start gap-3 text-sm text-[#a7b2c2]"
                            >
                                <span className="text-[#7ee2a0]">
                                    &gt;
                                </span>

                                <span>{course}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Academic recognition */}
                <div className="border-t border-[#34404c] pt-5">
                    <p className="text-sm text-[#a7b2c2]">
                        <span className="mr-2 text-[#7ee2a0]">
                            *
                        </span>
                        College of Engineering Dean's Honour List
                    </p>
                </div>

            </div>

        </section>
    );
}


function SkillsSection() {
    return (
        <section className="mt-12">

            {/* Terminal command */}
            <Prompt command="cat ./skills.txt" />

            <h2 className="mb-6 text-2xl font-semibold text-slate-100">
                Technical Skills
                <span className="text-[#7ee2a0]">/</span>
            </h2>

            {/* Skills, printed as plain terminal output: category on the left, items on the right */}
            <dl className="grid grid-cols-1 gap-x-8 gap-y-1 border-l border-[#34404c] pl-4 text-sm md:grid-cols-[16rem_1fr] md:gap-y-3">

                {skills.map((group) => (
                    <React.Fragment key={group.category}>
                        <dt className="mt-3 text-[#7ee2a0] md:mt-0">
                            {group.category.toLowerCase()}
                        </dt>

                        <dd className="m-0 leading-7 text-[#a7b2c2]">
                            {group.items.join('  ·  ')}
                        </dd>
                    </React.Fragment>
                ))}

            </dl>

        </section>
    );
}


function ExperienceGrid({ onSelect }) {
    return (
        <>
            <div className="mb-5">
                <Prompt command="ls ./experience" />
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {experiences.map(experience => (
                    <button
                        key={experience.name}
                        onClick={() => onSelect(experience)}
                        className="group rounded-lg border border-[#34404c] p-5 text-left hover:border-[#7ee2a0] hover:bg-[#18221e]"
                    >
                        <div className="mb-3 flex items-center gap-2">
                            <Folder
                                size={19}
                                className="text-[#7ee2a0]"
                            />

                            <span className="text-sm font-semibold text-slate-100">
                                {experience.name}
                            </span>

                            <ArrowUpRight
                                size={14}
                                className="ml-auto text-slate-500 group-hover:text-[#7ee2a0]"
                            />
                        </div>

                        <p className="text-xs leading-6 text-[#a7b2c2]">
                            {experience.tag}
                        </p>
                    </button>
                ))}
            </div>
        </>
    );
}

createRoot(document.getElementById('root')).render(<App />);
