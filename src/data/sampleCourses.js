export const SAMPLE_COURSES = [
  {
    code: 'ICT812',
    name: 'Capstone Project (EduBridge Platform)',
    department: 'Information & Communication Tech (ICT)',
    credits: 6,
    instructor: 'Prof. Robert Vance (HOD)',
    room: 'Innovation Lab ICT-401',
    schedule: 'Mon, Wed, Fri 14:00 - 17:00',
    syllabusProgress: 85,
    internalMarks: {
      quiz1: 20,
      quiz1Max: 20,
      midterm: 29,
      midtermMax: 30,
      assignment1: 49,
      assignment1Max: 50,
      projectMilestone: 25,
      projectMilestoneMax: 25,
      totalEarned: 123,
      totalMax: 125,
      percentage: 98.4
    },
    modules: [
      { name: '1. SRS Specifications & System Architecture', status: 'Completed' },
      { name: '2. Supabase Cloud DB & PostgreSQL RLS Policies', status: 'Completed' },
      { name: '3. Real-Time EmailJS OTP & Security Verification', status: 'Completed' },
      { name: '4. Multimodal Tri-Party Translation Engine', status: 'In Progress' },
      { name: '5. Final Capstone Defense & Production Deployment', status: 'Upcoming' }
    ]
  },
  {
    code: 'ICT801',
    name: 'Internet of Things (IoT) & Smart Sensors',
    department: 'Information & Communication Tech (ICT)',
    credits: 4,
    instructor: 'Dr. Sarah Jenkins',
    room: 'Lab ICT-302',
    schedule: 'Tue, Thu 09:00 - 10:30',
    syllabusProgress: 75,
    internalMarks: {
      quiz1: 19,
      quiz1Max: 20,
      midterm: 27,
      midtermMax: 30,
      assignment1: 46,
      assignment1Max: 50,
      projectMilestone: 24,
      projectMilestoneMax: 25,
      totalEarned: 116,
      totalMax: 125,
      percentage: 92.8
    },
    modules: [
      { name: '1. Embedded Systems & Sensor Interfacing', status: 'Completed' },
      { name: '2. Low-Power Wireless Networks (LoRaWAN/ZigBee)', status: 'Completed' },
      { name: '3. MQTT & CoAP Cloud Gateway Design', status: 'In Progress' },
      { name: '4. Edge AI & On-Device Inferencing', status: 'Upcoming' },
      { name: '5. Industrial IoT Security & Telemetry', status: 'Upcoming' }
    ]
  },
  {
    code: 'CS301',
    name: 'Distributed Systems',
    department: 'Computer Science',
    credits: 4,
    instructor: 'Dr. Sarah Jenkins',
    room: 'Hall B-204',
    schedule: 'Mon, Wed 09:00 - 10:30',
    syllabusProgress: 68,
    internalMarks: {
      quiz1: 18,
      quiz1Max: 20,
      midterm: 28,
      midtermMax: 30,
      assignment1: 48,
      assignment1Max: 50,
      projectMilestone: 23,
      projectMilestoneMax: 25,
      totalEarned: 117,
      totalMax: 125,
      percentage: 93.6
    },
    modules: [
      { name: '1. Communication & RPC Protocols', status: 'Completed' },
      { name: '2. Clock Synchronization & Logical Time', status: 'Completed' },
      { name: '3. Consensus Algorithms (Paxos, Raft)', status: 'In Progress' },
      { name: '4. Distributed Storage & Bigtable', status: 'Upcoming' },
      { name: '5. Byzantine Fault Tolerance', status: 'Upcoming' }
    ]
  },
  {
    code: 'CS304',
    name: 'Database Management Systems',
    department: 'Computer Science',
    credits: 4,
    instructor: 'Prof. Robert Vance',
    room: 'Lab CS-102',
    schedule: 'Tue, Thu 10:00 - 11:30',
    syllabusProgress: 72,
    internalMarks: {
      quiz1: 16,
      quiz1Max: 20,
      midterm: 25,
      midtermMax: 30,
      assignment1: 44,
      assignment1Max: 50,
      projectMilestone: 22,
      projectMilestoneMax: 25,
      totalEarned: 107,
      totalMax: 125,
      percentage: 85.6
    },
    modules: [
      { name: '1. Relational Algebra & SQL Standards', status: 'Completed' },
      { name: '2. Normalization (1NF to BCNF)', status: 'Completed' },
      { name: '3. Storage & B+ Tree Indexing', status: 'In Progress' },
      { name: '4. ACID Transactions & Concurrency Control', status: 'Upcoming' },
      { name: '5. Distributed & NoSQL Architecture', status: 'Upcoming' }
    ]
  },
  {
    code: 'CS308',
    name: 'Artificial Intelligence & Neural Nets',
    department: 'Computer Science',
    credits: 3,
    instructor: 'Dr. Sarah Jenkins',
    room: 'Hall A-101',
    schedule: 'Tue, Fri 14:00 - 15:30',
    syllabusProgress: 60,
    internalMarks: {
      quiz1: 19,
      quiz1Max: 20,
      midterm: 27,
      midtermMax: 30,
      assignment1: 47,
      assignment1Max: 50,
      projectMilestone: 24,
      projectMilestoneMax: 25,
      totalEarned: 117,
      totalMax: 125,
      percentage: 93.6
    },
    modules: [
      { name: '1. Search Strategies (A*, Minimax)', status: 'Completed' },
      { name: '2. Multi-Layer Perceptrons & Backpropagation', status: 'Completed' },
      { name: '3. Convolutional & Recurrent Networks', status: 'In Progress' },
      { name: '4. Transformers & Attention Mechanisms', status: 'Upcoming' },
      { name: '5. AI Ethics & Model Interpretability', status: 'Upcoming' }
    ]
  },
  {
    code: 'MATH302',
    name: 'Applied Linear Algebra',
    department: 'Mathematics & Computing',
    credits: 3,
    instructor: 'Dr. Anita Roy',
    room: 'Hall M-12',
    schedule: 'Mon, Thu 11:15 - 12:45',
    syllabusProgress: 75,
    internalMarks: {
      quiz1: 17,
      quiz1Max: 20,
      midterm: 26,
      midtermMax: 30,
      assignment1: 46,
      assignment1Max: 50,
      projectMilestone: 21,
      projectMilestoneMax: 25,
      totalEarned: 110,
      totalMax: 125,
      percentage: 88.0
    },
    modules: [
      { name: '1. Vector Spaces & Subspaces', status: 'Completed' },
      { name: '2. Orthogonality & Gram-Schmidt', status: 'Completed' },
      { name: '3. Eigenvalues, Eigenvectors & Diagonalization', status: 'Completed' },
      { name: '4. Singular Value Decomposition (SVD)', status: 'In Progress' },
      { name: '5. Positive Definite Matrices & Applications', status: 'Upcoming' }
    ]
  }
];
