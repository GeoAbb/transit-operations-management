// DEMONSTRATION DATA ONLY. Every name and figure below is invented.
export const modules = {
  Workforce: {
    noun: 'duty', statusKey: 'status',
    columns: [['duty', 'Duty'], ['garage', 'Garage'], ['route', 'Route group'], ['shift', 'Shift'], ['status', 'Status']],
    rows: [
      ['D-101', 'East', '40–49', 'AM', 'Covered'], ['D-102', 'East', '40–49', 'AM', 'Open'],
      ['D-103', 'East', '10–19', 'PM', 'Covered'], ['D-201', 'West', '20–29', 'AM', 'Covered'],
      ['D-202', 'West', '20–29', 'PM', 'Spare assigned'], ['D-301', 'North', '30–39', 'AM', 'Covered'],
      ['D-302', 'North', '30–39', 'Night', 'Open'], ['D-303', 'North', '50–59', 'PM', 'Covered']
    ]
  },
  'Fleet & assets': {
    noun: 'vehicle', statusKey: 'status',
    columns: [['unit', 'Vehicle'], ['type', 'Type'], ['garage', 'Garage'], ['status', 'Status'], ['note', 'Note']],
    rows: [
      ['BUS-1001', '40 ft diesel', 'East', 'Available', '—'], ['BUS-1002', '40 ft diesel', 'East', 'Inspection', 'Scheduled check'],
      ['BUS-1003', '40 ft hybrid', 'West', 'Available', '—'], ['BUS-1004', '60 ft hybrid', 'West', 'Maintenance', 'Door fault'],
      ['BUS-1005', '40 ft electric', 'North', 'Available', '—'], ['BUS-1006', '40 ft electric', 'North', 'Available', '—'],
      ['BUS-1007', '60 ft hybrid', 'East', 'Maintenance', 'Brake work'], ['BUS-1008', '40 ft diesel', 'West', 'Available', '—']
    ]
  },
  'Service delivery': {
    noun: 'route', statusKey: 'status',
    columns: [['route', 'Route'], ['planned', 'Planned trips'], ['delivered', 'Delivered trips'], ['onTime', 'On time %'], ['status', 'Status']],
    rows: [
      ['12 Harbour', 120, 117, 93, 'Normal'], ['24 Central', 96, 95, 95, 'Normal'],
      ['41 Eastfield', 110, 98, 84, 'Disrupted'], ['47 Ridgeway', 88, 82, 88, 'Watch'],
      ['52 Lakeside', 74, 73, 92, 'Normal']
    ]
  },
  Schedules: {
    noun: 'block', statusKey: 'status',
    columns: [['block', 'Block'], ['route', 'Route'], ['start', 'Pull-out'], ['end', 'Pull-in'], ['status', 'Status']],
    rows: [
      ['B-12-1', '12 Harbour', '05:10', '13:40', 'Assigned'], ['B-24-1', '24 Central', '05:30', '14:05', 'Assigned'],
      ['B-41-2', '41 Eastfield', '06:00', '15:15', 'Unassigned'], ['B-47-1', '47 Ridgeway', '13:20', '21:50', 'Assigned'],
      ['B-52-3', '52 Lakeside', '15:00', '23:30', 'Unassigned']
    ]
  },
  Performance: {
    noun: 'indicator', statusKey: 'status',
    columns: [['indicator', 'Indicator'], ['actual', 'Actual %'], ['target', 'Target %'], ['status', 'Status']],
    rows: [
      ['Service delivered', 93.4, 97, 'Below target'], ['Operator coverage', 96.8, 98, 'Below target'],
      ['Fleet availability', 89.2, 90, 'Below target'], ['On-time performance', 91.6, 90, 'On target']
    ]
  }
};
