import React from 'react';
import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';
import { formatCurrency } from 'src/utils/helper';

// Define styles
const styles = StyleSheet.create({
  page: {
    padding: 20,
    fontFamily: 'Helvetica',
    fontSize: 10,
    color: '#333',
  },
  container: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    border: '1px solid #ddd',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#F9FBFD',
  },
  section: {
    width: '50%',
  },
  heading: {
    color: '#000000',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subHeading: {
    marginBottom: 1,
    fontSize: 12,
    fontWeight: 'bold',
  },
  icon: {
    width: 12,
    height: 12,
    marginRight: 5,
  },
  row: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationDetails: {
    textAlign: 'right',
    fontSize: 10,
    lineHeight: 1.6,
  },
  reportTitle: {
    textAlign: 'center',
    fontSize: 12,
    marginVertical: 10,
    fontWeight: 'bold',
  },
  summaryContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 20,
  },
  summaryBox: {
    width: '24.5%',
    textAlign: 'center',
    padding: '20px 10px',
    borderRadius: '14px',
    fontWeight: 'bold',
    color: '#fff',
    boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.05)',
  },
  summaryBoxHead: {
    fontWeight: 600,
    fontSize: '10px',
  },
  summaryBoxValue: {
    fontWeight: 'bold',
    marginTop: '5px',
    fontSize: '14px',
  },
  summaryBlueColor: { color: '#0D47A1' },
  summaryRedColor: { color: '#C62828' },
  summaryGreenColor: { color: '#2E7D32' },
  summaryYellowColor: { color: '#EF6C00' },
  summaryBlue: { backgroundColor: '#9ae0ff' },
  summaryRed: { backgroundColor: '#FFCDD2' },
  summaryGreen: { backgroundColor: '#D1FFD2' },
  summaryYellow: { backgroundColor: '#FFE0B2' },
  tableHeading: {
    fontSize: 14,
    padding: '10px 0',
    fontWeight: 600,
    borderBottom: '1px solid #ddd',
  },
  table: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
  },
  tableHeader: {
    display: 'flex',
    flexDirection: 'row',
    backgroundColor: '#f8f9fa',
    padding: 8,
    borderBottom: '1px solid #ddd',
    fontWeight: 'bold',
  },
  tableRow: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 8,
    borderBottom: '1px solid #ddd',
  },
  tableCell: {
    padding: '3px',
    width: '20%',
    textAlign: 'left',
    fontSize: 10,
  },
  creditPositive: { color: 'green', fontWeight: 'bold' },
  creditNegative: { color: 'red', fontWeight: 'bold' },
});

// Create the PDF document
const MyPDFDocument = ({
  company,
  totalCreditsAdded,
  totalCreditsDeducted,
  availableCredits,
  totalBookings,
  creditUsage,
  creditTransactionHistory,
}) => {
  const formatDateTime = (date) => {
    return {
      date: new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
      time: new Date(date).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.container}>
          <View style={styles.section}>
            <Text style={styles.heading}>Company Details</Text>
            <Text style={styles.subHeading}>{company?.company_name}</Text>
            <Text style={styles.subHeading}>{company?.email}</Text>
          </View>

          {/* Right Section - Location */}
          <View style={styles.section}>
            <Text style={styles.heading}>Location</Text>
            <Text style={styles.subHeading}>{company?.address}</Text>
            <Text style={styles.subHeading}>
              {company.city}, {company.state}
            </Text>
            <Text style={styles.subHeading}>
              {company.country_name} - {company.pincode}
            </Text>
          </View>
        </View>

        {/* Report Title */}
        <Text style={styles.reportTitle}>Report: From 1st Jan 2024 to 28th Feb 2024</Text>

        {/* Summary Section */}
        <View style={styles.summaryContainer}>
          <View style={[styles.summaryBox, styles.summaryBlue]}>
            <Text style={[styles.summaryBoxHead, styles.summaryBlueColor]}>
              Total Credits Added
            </Text>
            <Text style={[styles.summaryBoxValue, styles.summaryBlueColor]}>
              {totalCreditsAdded}
            </Text>
          </View>
          <View style={[styles.summaryBox, styles.summaryRed]}>
            <Text style={[styles.summaryBoxHead, styles.summaryRedColor]}>
              Total Credits Deducted
            </Text>
            <Text style={[styles.summaryBoxValue, styles.summaryRedColor]}>
              {totalCreditsDeducted}
            </Text>
          </View>
          <View style={[styles.summaryBox, styles.summaryGreen]}>
            <Text style={[styles.summaryBoxHead, styles.summaryGreenColor]}>Available Credits</Text>
            <Text style={[styles.summaryBoxValue, styles.summaryGreenColor]}>
              {availableCredits}
            </Text>
          </View>
          <View style={[styles.summaryBox, styles.summaryYellow]}>
            <Text style={[styles.summaryBoxHead, styles.summaryYellowColor]}>Total Bookings</Text>
            <Text style={[styles.summaryBoxValue, styles.summaryYellowColor]}>{totalBookings}</Text>
          </View>
        </View>

        {/* Credit Transaction History */}
        <Text style={styles.tableHeading}>Credit Transaction History</Text>
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={styles.tableCell}>Type</Text>
            <Text style={styles.tableCell}>Date & Time</Text>
            <Text style={styles.tableCell}>Credits</Text>
            <Text style={styles.tableCell}>Note</Text>
            <Text style={styles.tableCell}>Modified By</Text>
          </View>
          {creditTransactionHistory.map((record, index) => {
            const datetime = formatDateTime(record.created_at);
            const isDeduction = 'deducted_by' in record;

            return (
              <View style={styles.tableRow}>
                <Text style={styles.tableCell}>
                  <Text style={{ fontWeight: 600, color: isDeduction ? '#EF4444' : '#4D7C0F' }}>
                    {isDeduction ? 'Deduction' : 'Addition'}
                  </Text>
                </Text>
                <Text style={styles.tableCell}>
                  <Text>{datetime.date}</Text>&nbsp;
                  <Text>{datetime.time}</Text>
                </Text>
                <Text style={styles.tableCell}>
                  <Text style={{ color: isDeduction ? '#EF4444' : '#4D7C0F' }}>
                    {isDeduction ? `-` : `+`}
                    {formatCurrency(record.credit)}
                  </Text>
                </Text>
                <Text style={styles.tableCell}>{record.note || '-'}</Text>
                <Text style={styles.tableCell}>
                  {isDeduction
                    ? record.deducted_by.first_name + ' ' + record.deducted_by.last_name
                    : record.user.first_name + ' ' + record.user.last_name}
                </Text>
              </View>
            );
          })}
        </View>

        {/* Credit Usage  */}
        <Text style={styles.tableHeading}>Credit Usage</Text>
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={styles.tableCell}>Booking ID</Text>
            <Text style={styles.tableCell}>Booking Date</Text>
            <Text style={styles.tableCell}>Amount</Text>
            <Text style={styles.tableCell}>Booked By</Text>
            <Text style={styles.tableCell}>Role</Text>
          </View>
          {creditUsage.map((booking, index) => {
            return (
              <View style={styles.tableRow}>
                <Text style={styles.tableCell}>#{booking.booking_id}</Text>
                <Text style={styles.tableCell}>
                  {booking.booking_date && (
                    <>
                      {new Date(booking.booking_date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </>
                  )}
                </Text>
                <Text style={styles.tableCell}>
                  <Text style={{ fontWeight: 600 }}> -{formatCurrency(booking.price)}</Text>
                </Text>
                <Text style={styles.tableCell}>
                  {booking?.user?.first_name} {booking?.user?.last_name}
                </Text>
                <Text style={styles.tableCell}>{booking?.user?.role}</Text>
              </View>
            );
          })}
        </View>
      </Page>
    </Document>
  );
};

export default MyPDFDocument;
