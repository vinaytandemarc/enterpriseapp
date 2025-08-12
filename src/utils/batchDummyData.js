// Static dummy data for ViewBatchDetailsPage
// Header labels are preserved here for potential reuse
export const batchDummyHeaders = [
  'First Name 1',
  'Last Name 1',
  'Addr. 1',
  'Addr. 2',
  'City',
  'State',
  'Postal Code',
  'Action',
  'Booking Res #',
  'App. Date',
  'Depart Date',
  'Return Date',
  'Trip Cost',
  'Gross Premium',
  'Net Premium',
  'Product',
  'E-mail Address',
  'Home Phone',
  'Init. Deposit Date',
]

// Mapped keys for code usage
export const headerIdMap = {
  'First Name 1': 'firstName1',
  'Last Name 1': 'lastName1',
  'Addr. 1': 'addr1',
  'Addr. 2': 'addr2',
  City: 'city',
  State: 'state',
  'Postal Code': 'postalCode',
  Action: 'action',
  'Booking Res #': 'bookingResNumber',
  'App. Date': 'appDate',
  'Depart Date': 'departDate',
  'Return Date': 'returnDate',
  'Trip Cost': 'tripCost',
  'Gross Premium': 'grossPremium',
  'Net Premium': 'netPremium',
  Product: 'product',
  'E-mail Address': 'emailAddress',
  'Home Phone': 'homePhone',
  'Init. Deposit Date': 'initDepositDate',
}

// Helper to build a record
const makeRecord = (id, values) => {
  const record = { id }
  batchDummyHeaders.forEach((label, index) => {
    const key = headerIdMap[label]
    record[key] = values[index] ?? ''
  })
  // keep these extra fields to integrate with existing columns
  record.status = record.status || 'Pending'
  record.errorMessage = record.errorMessage || ''
  record.comments = record.comments || ''
  return record
}

// Raw rows provided (excluding header row)
const rawRows = [
  [
    'Test First 1','Test Last 1','123 Main st','', 'Auburn','AL','36830','N','RES-29689','4/10/2025','4/26/2025','4/29/2025','$714.15','$49.63','$29.78','G-330CSA','fake@fake.com','1239999999','4/10/2025'
  ],
  [
    'Test First 2','Test Last 2','124 Main st','', 'Buhler','Ks','67522','N','RES-29704','4/13/2025','5/2/2025','5/6/2025','$4,858.99','$337.70','$202.62','G-330CSA','fake@fake.com','1240000009','4/13/2025'
  ],
  [
    'Test First 3','Test Last 3','125 Main st','', 'Paducah','KY','42003','N','RES-29452','3/14/2025','4/3/2025','4/9/2025','$2,022.78','$140.58','$84.35','G-330CSA','fake@fake.com','1240000032','3/14/2025'
  ],
  [
    'Test First 4','Test Last 4','126 Main st','', 'Sully','IA','50251','N','RES-29643','4/2/2025','5/3/2025','5/10/2025','$1,256.12','$87.30','$52.38','G-330CSA','fake@fake.com','1240000018','4/2/2025'
  ],
  [
    'Test First 5','Test Last 5','127 Main st','', 'Pineville','LA','71360','N','RES-29420','3/9/2025','4/20/2025','4/24/2025','$967.63','$67.25','$40.35','G-330CSA','fake@fake.com','1240000006','3/9/2025'
  ],
  [
    'Test First 6','Test Last 6','128 Main st','', 'Conway','AR','72034','N','RES-29728','4/16/2025','6/1/2025','6/6/2025','$2,113.19','$146.87','$88.12','G-330CSA','fake@fake.com','1240000000','4/16/2025'
  ],
  [
    'Test First 7','Test Last 7','200 Oak Ave','Apt 2', 'Boulder','CO','80301','N','RES-30001','5/1/2025','6/10/2025','6/20/2025','$3,500.00','$245.00','$147.00','G-330CSA','fake@fake.com','7205550101','5/1/2025'
  ],
  [
    'Test First 8','Test Last 8','201 Oak Ave','', 'Madison','WI','53703','N','RES-30002','5/2/2025','6/11/2025','6/21/2025','$2,750.00','$192.50','$115.50','G-330CSA','fake@fake.com','6085550123','5/2/2025'
  ],
  [
    'Test First 9','Test Last 9','202 Oak Ave','', 'Raleigh','NC','27601','N','RES-30003','5/3/2025','6/12/2025','6/22/2025','$1,980.00','$138.60','$83.16','G-330CSA','fake@fake.com','9195550145','5/3/2025'
  ],
  [
    'Test First 10','Test Last 10','203 Oak Ave','Suite 5', 'Tempe','AZ','85281','N','RES-30004','5/4/2025','6/13/2025','6/23/2025','$4,210.00','$294.70','$176.82','G-330CSA','fake@fake.com','4805550167','5/4/2025'
  ],
]

export const batchDummyRecords = rawRows.map((row, idx) => {
  const rec = makeRecord(idx + 1, row)
  // Ensure exactly: 2 Pending and 3 Failed; others Success
  // Pending: rows index 0 and last
  // Failed: rows index 1, 2, and second last
  const lastIndex = rawRows.length - 1
  const secondLastIndex = rawRows.length - 2
  if (idx === 0 || idx === lastIndex) {
    rec.status = 'Pending'
    rec.errorMessage = ''
    rec.comments = 'Awaiting verification'
  } else if (idx === 1 || idx === 2 || idx === secondLastIndex) {
    rec.status = 'Failed'
    rec.errorMessage = idx === 1 
      ? 'Invalid email format' 
      : idx === 2 
        ? 'Duplicate record found.' 
        : 'Invalid email format'
    rec.comments = idx === 1 
      ? 'Please correct the email address and retry.' 
      : idx === 2
        ? 'Record appears duplicated; verify booking reference.'
        : 'Please correct the email address.'
  } else {
    rec.status = 'Success'
    rec.errorMessage = ''
    rec.comments = 'Processed successfully'
  }
  return rec
})

export default {
  batchDummyHeaders,
  headerIdMap,
  batchDummyRecords,
}


