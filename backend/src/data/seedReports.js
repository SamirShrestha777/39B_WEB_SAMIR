// Sample data for development, replaces the in-memory studentData.js of the class project.
// Coordinates are real Kathmandu Valley areas, ward numbers are only sample values.
export const seedUsers = [
  {
    full_name: "Ward Admin",
    email: "admin@hamrosahar.test",
    password: "Admin12345",
    role: "ward_admin",
    ward_no: 10,
  },
  {
    full_name: "Sita Tamang",
    email: "sita@hamrosahar.test",
    password: "Citizen12345",
    role: "citizen",
    ward_no: 10,
  },
  {
    full_name: "Ram Karki",
    email: "ram@hamrosahar.test",
    password: "Citizen12345",
    role: "citizen",
    ward_no: 32,
  },
];

export const seedReports = [
  { by: "sita@hamrosahar.test", category: "pothole", title: "Deep pothole near Baneshwor chowk", description: "Sample data. Gets worse after every rain.", latitude: 27.6915, longitude: 85.342, ward_no: 10 },
  { by: "sita@hamrosahar.test", category: "street_light", title: "Street light not working", description: "Sample data. Whole lane is dark at night.", latitude: 27.6928, longitude: 85.3441, ward_no: 10 },
  { by: "ram@hamrosahar.test", category: "pothole", title: "Potholes on Koteshwor road", description: "Sample data.", latitude: 27.6772, longitude: 85.3497, ward_no: 32 },
  { by: "ram@hamrosahar.test", category: "garbage", title: "Garbage pile not collected", description: "Sample data. Nobody collected it for a week.", latitude: 27.696, longitude: 85.299, ward_no: 13 },
  { by: "sita@hamrosahar.test", category: "water_leak", title: "Leaking water pipe", description: "Sample data. Clean water running onto the road.", latitude: 27.7345, longitude: 85.304, ward_no: 16 },
  { by: "ram@hamrosahar.test", category: "sinkhole", title: "Small sinkhole beside the road", description: "Sample data.", latitude: 27.694, longitude: 85.32, ward_no: 11 },
];
