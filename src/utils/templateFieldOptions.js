// Static field options for template configuration

export const SOURCE_FIELDS = [
  'Reservation #',
  'UnitCode',
  'Status',
  'Product',
  'Rate',
  'Commission',
  'LastName',
  'FirstName',
  'ProducerCode',
  'PaymentType',
  'TripCost',
  'GrossPremium',
  'NetPremium',
  'DepositDate',
  'DepartureDate',
  'ReturnDate',
  'BookingDate',
  'InsurPMTDate',
  'AddressLine1',
  'AddressLine2',
  'City',
  'State',
  'Zip',
  'Country',
  'Guest Email',
  'Guest Phone',
  'Unit Adress1',
  'Unit Adress2',
  'Unit City',
  'Unit Region',
  'Unit PostalCode',
  'Unit Country',
]

export const DESTINATION_FIELDS = [
  'Booking Res #',
  'Action',
  'Last Name 1',
  'First Name 1',
  'Trip Cost',
  'Gross Premium',
  'Net Premium',
  'Init. Deposit Date',
  'Depart Date',
  'Return Date',
  'App. Date',
  'Addr. 1',
  'Addr. 2',
  'City',
  'State',
  'Postal Code',
  'E-mail Address',
  'Home Phone',
]

export const DESTINATION_FIELD_OPTIONS = DESTINATION_FIELDS.map((label) => ({
  value: label,
  label,
}))

// Default destination mapping for specific source fields
export const DEFAULT_DESTINATION_BY_SOURCE = {
  'Reservation #': 'Booking Res #',
  Status: 'Action',
  LastName: 'Last Name 1',
  FirstName: 'First Name 1',
  TripCost: 'Trip Cost',
  GrossPremium: 'Gross Premium',
  NetPremium: 'Net Premium',
}

export const REQUIRED_SOURCES = Object.keys(DEFAULT_DESTINATION_BY_SOURCE)


