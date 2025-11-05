import { Clinician } from "../types/clinician.types";
import { AvailableAppointmentSlot, Appointment } from "../types/appointment.types";
import { Patient } from "../types/patient.types";

// --- Base Patient ---
export const mockPatient: Patient = {
  id: "some-uuidv4",
  firstName: "Byrne",
  lastName: "Hollander",
  state: "NY",
  insurance: "AETNA",
  createdAt: new Date(),
  updatedAt: new Date(),
};


export const slotsSet1: AvailableAppointmentSlot[] = [
  { id: "s1", clinicianId: "c1", date: new Date("2024-08-19T12:00:00.000Z"), length: 90, createdAt: new Date(), updatedAt: new Date() },
  { id: "s2", clinicianId: "c1", date: new Date("2024-08-19T12:15:00.000Z"), length: 90, createdAt: new Date(), updatedAt: new Date() },
  { id: "s3", clinicianId: "c1", date: new Date("2024-08-21T12:00:00.000Z"), length: 90, createdAt: new Date(), updatedAt: new Date() },
  { id: "s4", clinicianId: "c1", date: new Date("2024-08-21T15:00:00.000Z"), length: 90, createdAt: new Date(), updatedAt: new Date() },
  { id: "s5", clinicianId: "c1", date: new Date("2024-08-22T15:00:00.000Z"), length: 90, createdAt: new Date(), updatedAt: new Date() },
  { id: "s6", clinicianId: "c1", date: new Date("2024-08-28T12:15:00.000Z"), length: 90, createdAt: new Date(), updatedAt: new Date() }
];


// 15 minute intervals
export const slotsSet2: AvailableAppointmentSlot[] = [
  { id: "s7", clinicianId: "c2", date: new Date("2024-08-19T12:30:00.000Z"), length: 90, createdAt: new Date(), updatedAt: new Date() },
  { id: "s8", clinicianId: "c2", date: new Date("2024-08-19T12:45:00.000Z"), length: 90, createdAt: new Date(), updatedAt: new Date() },
  { id: "s9", clinicianId: "c2", date: new Date("2024-08-19T13:00:00.000Z"), length: 90, createdAt: new Date(), updatedAt: new Date() },
  { id: "s10", clinicianId: "c2", date: new Date("2024-08-19T13:15:00.000Z"), length: 90, createdAt: new Date(), updatedAt: new Date() },
  { id: "s11", clinicianId: "c2", date: new Date("2024-08-19T13:30:00.000Z"), length: 90, createdAt: new Date(), updatedAt: new Date() },
];


// --- Mock Data Constants (Appointments) ---
// Note: Clinician 3 has maxDaily: 2, maxWeekly: 3
export const existingAppointmentsC3: Appointment[] = [
    // Day 1: Maxed out daily (2/2)
    { id: "a1", clinicianId: "c3", patientId: "p1", scheduledFor: new Date("2024-08-19T09:00:00.000Z"), appointmentType:"ASSESSMENT_SESSION_1", status: "UPCOMING", createdAt: new Date(), updatedAt: new Date() },
    { id: "a2", clinicianId: "c3", patientId: "p2", scheduledFor: new Date("2024-08-19T10:00:00.000Z"), appointmentType:"ASSESSMENT_SESSION_1", status: "UPCOMING", createdAt: new Date(), updatedAt: new Date() },
];


// --- Mock Data Constants (Clinicians) ---

// Scenario 1: Only slotsSet1
export const clinician1: Clinician = {
  id: "c1",
  firstName: "Jane",
  lastName: "Doe",
  states: ["NY", "CA"],
  insurances: ["AETNA", "CIGNA"],
  clinicianType: "PSYCHOLOGIST",
  appointments: [],
  availableSlots: slotsSet1.map(s => ({...s, clinicianId: "c1"})),
  maxDailyAppointments: 5, 
  maxWeeklyAppointments: 10, 
  createdAt: new Date(),
  updatedAt: new Date(),
};

// Scenario 2: Combination of slotsSet1 and slotsSet2 (Non-overlapping test)
export const clinician2: Clinician = {
  ...clinician1,
  id: "c2",
  firstName: "John",
  lastName: "Smith",
  availableSlots: [
    ...slotsSet1.map(s => ({...s, clinicianId: "c2"})), 
    ...slotsSet2.map(s => ({...s, clinicianId: "c2"}))
  ],
};

// Scenario 3: Testing capacity limits (maxDaily=2, maxWeekly=3)
export const clinician3: Clinician = {
  ...clinician1,
  id: "c3",
  firstName: "Capacity",
  lastName: "Tester",
  appointments: existingAppointmentsC3,
  availableSlots: slotsSet1.map(s => ({...s, clinicianId: "c3"})),
  maxDailyAppointments: 2,
  maxWeeklyAppointments: 3,
};

// Scenario 4: No State Match
export const clinician4: Clinician = {
  id: "c4",
  firstName: "Not State Match",
  lastName: "Tester",
  states: ["CA", "NV"],
  insurances: ["AETNA", "CIGNA"],
  clinicianType: "PSYCHOLOGIST",
  appointments: [],
  availableSlots: slotsSet1.map(s => ({...s, clinicianId: "c4"})),
  createdAt: new Date(),
  updatedAt: new Date(),
  maxDailyAppointments: 2,
  maxWeeklyAppointments: 3,
};

// scenario 5: No Insurance Match
export const clinician5: Clinician = {
  id: "c5",
  firstName: "Not Insurance Match",
  lastName: "Tester",
  states: ["NY", "CA"],
  insurances: ["BCBS", "CIGNA"],
  clinicianType: "PSYCHOLOGIST",
  appointments: [],
  availableSlots: slotsSet1.map(s => ({...s, clinicianId: "c5"})),
  createdAt: new Date(),
  updatedAt: new Date(),
  maxDailyAppointments: 2,
  maxWeeklyAppointments: 3,
};

// scenario 6: No Clinician Type Match
export const clinician6: Clinician = {
  id: "c6",
  firstName: "Not Clinician Type Match",
  lastName: "Tester",
  states: ["NY", "CA"],
  insurances: ["AETNA", "CIGNA"],
  clinicianType: "THERAPIST",
  appointments: [],
  availableSlots: slotsSet1.map(s => ({...s, clinicianId: "c6"})),
  createdAt: new Date(),
  updatedAt: new Date(),
  maxDailyAppointments: 2,
  maxWeeklyAppointments: 3,
};

// scenario 7: No Slots
export const clinician7: Clinician = {
  id: "c7",
  firstName: "No Slots",
  lastName: "Tester",
  states: ["NY", "CA"],
  insurances: ["AETNA", "CIGNA"],
  clinicianType: "PSYCHOLOGIST",
  appointments: [],
  availableSlots: [],
  createdAt: new Date(),
  updatedAt: new Date(),
  maxDailyAppointments: 2,
  maxWeeklyAppointments: 3,
};



export const allClinicians: Clinician[] = [clinician1, clinician2, clinician3, clinician4, clinician5, clinician6, clinician7];