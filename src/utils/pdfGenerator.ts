import jsPDF from 'jspdf';
import { Task } from '../types/task';

export const generateTaskReport = (tasks: Task[]): void => {
  const doc = new jsPDF();
  
  // Header
  doc.setFontSize(20);
  doc.text('Task Management Report', 20, 20);
  
  // Date and time
  doc.setFontSize(10);
  const now = new Date();
  doc.text(`Generated on: ${now.toLocaleDateString()} at ${now.toLocaleTimeString()}`, 20, 30);
  
  // App name
  doc.text('Task Management Dashboard', 20, 35);
  
  // Line separator
  doc.line(20, 40, 190, 40);
  
  // Task statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  
  doc.setFontSize(14);
  doc.text('Summary', 20, 50);
  doc.setFontSize(10);
  doc.text(`Total Tasks: ${totalTasks}`, 20, 60);
  doc.text(`Completed: ${completedTasks}`, 20, 70);
  doc.text(`Pending: ${pendingTasks}`, 20, 80);
  
  // Line separator
  doc.line(20, 85, 190, 85);
  
  // Task list
  doc.setFontSize(14);
  doc.text('Task Details', 20, 95);
  
  let yPosition = 105;
  const pageHeight = doc.internal.pageSize.height;
  const margin = 20;
  
  tasks.forEach((task, index) => {
    // Check if we need a new page
    if (yPosition > pageHeight - 40) {
      doc.addPage();
      yPosition = 20;
    }
    
    // Task number and title
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text(`${index + 1}. ${task.title}`, 20, yPosition);
    
    // Status
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    const status = task.completed ? 'Completed' : 'Pending';
    const statusColor = task.completed ? [0, 128, 0] : [255, 165, 0]; // Green for completed, orange for pending
    doc.setTextColor(statusColor[0], statusColor[1], statusColor[2]);
    doc.text(`Status: ${status}`, 20, yPosition + 10);
    
    // Description
    if (task.description) {
      doc.setTextColor(0, 0, 0); // Reset to black
      doc.text(`Description: ${task.description}`, 20, yPosition + 20);
      yPosition += 30;
    } else {
      yPosition += 20;
    }
    
    // Created date
    doc.setTextColor(100, 100, 100); // Gray color
    const createdDate = new Date(task.createdAt).toLocaleDateString();
    doc.text(`Created: ${createdDate}`, 20, yPosition + 5);
    
    // Reset color and position
    doc.setTextColor(0, 0, 0);
    yPosition += 20;
    
    // Add some space between tasks
    yPosition += 5;
  });
  
  // Footer
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.text(`Page ${i} of ${pageCount}`, 20, pageHeight - 10);
    doc.text('Task Management Dashboard', 150, pageHeight - 10);
  }
  
  // Save the PDF
  doc.save('task-report.pdf');
};
