import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

export const generateInvoicePDF = (booking, isPrint = false) => {
  const doc = new jsPDF();

  // Header Banner Background
  doc.setFillColor(8, 12, 29); // Deep dark blue
  doc.rect(0, 0, 210, 40, 'F');

  // Header Title
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text('ADVANCED PARKING SYSTEM', 14, 23);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(148, 163, 184); // Muted grey
  doc.text('SECURE • LIVE • AUTO-MANAGED SPACES', 14, 30);

  // Invoice Title
  doc.setTextColor(8, 12, 29);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('E-BILL TAX INVOICE', 14, 55);

  // Booking details left box
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Booking ID: ${booking.bookingId}`, 14, 65);
  doc.text(`Invoice Date: ${new Date(booking.createdAt || Date.now()).toLocaleDateString()}`, 14, 71);
  doc.text(`Payment Status: ${booking.paymentStatus?.toUpperCase()}`, 14, 77);
  doc.text(`Payment Method: ${booking.paymentMethod?.toUpperCase()}`, 14, 83);

  // Customer details right box
  doc.setFont('helvetica', 'bold');
  doc.text('Bill To (Customer):', 120, 65);
  doc.setFont('helvetica', 'normal');
  doc.text(`Name: ${booking.customerName}`, 120, 71);
  doc.text(`Phone: ${booking.phoneNumber}`, 120, 77);
  doc.text(`Address: ${booking.address}`, 120, 83);

  // Divider line
  doc.setDrawColor(226, 232, 240);
  doc.line(14, 90, 196, 90);

  // Vehicle Details Section
  doc.setFont('helvetica', 'bold');
  doc.text('Vehicle & Slot Details:', 14, 100);
  doc.setFont('helvetica', 'normal');
  doc.text(`Car Company: ${booking.carCompany}`, 14, 108);
  doc.text(`Car Model: ${booking.carModel}`, 14, 114);
  doc.text(`Vehicle Number: ${booking.vehicleNumber?.toUpperCase()}`, 14, 120);
  doc.text(`Assigned Slot: ${booking.slotNumber}`, 14, 126);

  // Table using AutoTable plugin
  doc.autoTable({
    startY: 135,
    head: [['Description', 'Rate Scheme', 'Duration', 'Total Amount']],
    body: [
      [
        `${booking.parkingType?.toUpperCase()} Parking Reservation`,
        booking.parkingType === 'permanent' ? '₹1,500 / month' : '₹100 / day',
        `${booking.duration} ${booking.parkingType === 'permanent' ? 'Month' : 'Day'}${booking.duration > 1 ? 's' : ''}`,
        `₹${booking.totalAmount}`
      ]
    ],
    theme: 'grid',
    headStyles: { fillColor: [8, 12, 29] },
    columnStyles: {
      3: { halign: 'right' }
    }
  });

  // Footer / Terms
  const finalY = doc.lastAutoTable.finalY + 20;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('Terms & Conditions:', 14, finalY);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139); // Slate-500
  doc.text('1. Slot availability is subject to rule guidelines. Please renew on or before the due date.', 14, finalY + 6);
  doc.text('2. A grace period of 2-3 days is provided for cash payments at the office before cancellation.', 14, finalY + 12);
  doc.text('3. System notifications are automatically sent before dates expire.', 14, finalY + 18);

  doc.setTextColor(8, 12, 29);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('Thank you for choosing Advanced Parking System!', 14, finalY + 30);

  if (isPrint) {
    // Open in new tab and print
    const string = doc.output('bloburl');
    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    iframe.src = string;
    document.body.appendChild(iframe);
    iframe.contentWindow.focus();
    iframe.contentWindow.print();
  } else {
    // Standard file download
    doc.save(`E-Bill-${booking.bookingId}.pdf`);
  }
};
