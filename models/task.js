//  model for tasks, with fields for title, course, type, due date, priority, description, status, and notes.

const mongoose = require('mongoose'); // imports mongoose.

const taskSchema = new mongoose.Schema( // creates a new schema for tasks, with fields for title, course, type, due date, priority, description, status, and notes.
    {
        title: {// short name for the task, e.g. "Assignment 1"
            type: String, required:true, trim:true },
            course: { // name of the course the task is for, e.g. "CS101"
                type: String, required:true, trim:true },
            type: { // type of task, e.g. "Assignment", "Project", "Exam", "Quiz", "Lab", or "Other"
                type: String, enum: ['Assignment', 'Project', 'Exam', 'Quiz', 'Lab', 'Other'], default: 'Assignment' },
            dueDate:{ // date the task is due, e.g. "2023-03-15"
                type: Date, required:true },
            priority: {  // priority of the task, e.g. "High", "Medium", or "Low"
                type: String, enum: ['High', 'Medium', 'Low'], default: 'Medium' },
            status: // status of the task, e.g. "Not started", "In progress", or "Done"
                { type: String, enum: ['Not started', 'In progress', 'Done'], default: 'Not started' },
            notes: // additional notes about the task, e.g. "Remember to check the rubric"
                { type: String, trim: true, default: '' }
    },
    { timestamps: true } // adds createdAt and updatedAt fields automatically
);

module.exports = mongoose.model('Task', taskSchema, 'data'); 


