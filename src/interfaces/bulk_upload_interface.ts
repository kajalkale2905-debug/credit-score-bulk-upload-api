export interface creditScore {
    id: string; // Unique identifier for the student
    srNo: number; // Serial number of the student
    groupId: number; // Group ID to which the student belongs
    studentName: string; // Name of the student
    dob: string; // Date of birth of the student in YYYY-MM-DD format
    class: string; // Class of the student
    parentsContactNumber: string; // Parents' contact number (10 digits)
    HtmlMarks: number; // Marks scored in HTML
    NodejsMarks: number; // Marks scored in Node.js
    javascriptMarks: number; // Marks scored in JavaScript
    englishMarks: number; // Marks scored in English
    hardwareNetworking: number; // Marks scored in Hardware Networking
    Marketing: number; // Marks scored in Marketing
    averageCreditScore: number; // Average credit score of the student
  }