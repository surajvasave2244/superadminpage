import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgChartsModule } from 'ng2-charts';
import { ChartOptions } from 'chart.js';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// Define report keys type
type ReportKey = 'admissions' | 'department' | 'performance' | 'gender' | 'fees';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, FormsModule, NgChartsModule],
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.css'],
})
export class ReportsComponent {
  selectedReport: 'none' | ReportKey = 'none';

  chartOptions: ChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      tooltip: { enabled: true },
    },
    scales: { x: {}, y: { beginAtZero: true } },
  };

  // Report data
  reports: Record<ReportKey, any> = {
    admissions: {
      type: 'bar',
      title: 'Student Admissions',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
          { label: 'Admissions', data: [45, 60, 75, 50, 80, 90], backgroundColor: '#42A5F5' },
          { label: 'Graduates', data: [30, 40, 55, 60, 65, 70], backgroundColor: '#66BB6A' },
        ],
      },
    },
    department: {
      type: 'pie',
      title: 'Department Distribution',
      data: {
        labels: ['Science', 'Commerce', 'Arts'],
        datasets: [{ data: [40, 30, 30], backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'] }],
      },
    },
    performance: {
      type: 'line',
      title: 'Monthly Performance',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
          { label: 'Performance', data: [50, 55, 60, 70, 65, 80], fill: true, borderColor: '#42A5F5', tension: 0.3 },
        ],
      },
    },
    gender: {
      type: 'doughnut',
      title: 'Gender Ratio',
      data: {
        labels: ['Male', 'Female', 'Other'],
        datasets: [{ data: [60, 38, 2], backgroundColor: ['#36A2EB', '#FF6384', '#FFCE56'] }],
      },
    },
    fees: {
      type: 'radar',
      title: 'Fees Collection by Department',
      data: {
        labels: ['Science', 'Commerce', 'Arts', 'IT', 'Sports'],
        datasets: [
          {
            label: 'Expected Fees',
            data: [90, 85, 80, 70, 65],
            borderColor: '#42A5F5',
            backgroundColor: 'rgba(66,165,245,0.3)',
          },
          {
            label: 'Collected Fees',
            data: [85, 78, 75, 65, 60],
            borderColor: '#66BB6A',
            backgroundColor: 'rgba(102,187,106,0.3)',
          },
        ],
      },
    },
  };

  // Method to update selected report
  selectReport(report: 'none' | ReportKey) {
    this.selectedReport = report;
  }

  // Export as PDF
  async downloadPDF() {
    const element = document.querySelector('.chart-display') as HTMLElement;
    if (!element) return;

    const canvas = await html2canvas(element);
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');

    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${this.reports[this.selectedReport as ReportKey].title}.pdf`);
  }
}
