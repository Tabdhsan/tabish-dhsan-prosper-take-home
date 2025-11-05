// prisma-mock.ts

import { Appointment } from "../types/appointment.types";
import { Clinician } from "../types/clinician.types";


// Global data store for the mock
// This will be set by the calling test scenario in index.ts
export let mockClinicians: Clinician[] = [];
export let mockAppointments: Appointment[] = [];

export function setMockData(clinicians: Clinician[], appointments: Appointment[]) {
  mockClinicians = clinicians;
  mockAppointments = appointments;
}

export const prisma = {
  clinician: {
    findMany: async (args?: any) => {
      // 1. Filter clinicians based on 'where' clause (simulating DB query)
      const filteredClinicians = mockClinicians.filter((c) => {
        const { clinicianType, states, insurances } = args?.where || {};

        const typeMatch = !clinicianType || c.clinicianType === clinicianType;
        const stateMatch = !states?.has || c.states.includes(states.has);
        const insuranceMatch = !insurances?.has || c.insurances.includes(insurances.has);

        return typeMatch && stateMatch && insuranceMatch;
      });

      // 2. Handle the 'include' clause to attach appointments
      if (args?.include?.appointments) {
        return filteredClinicians.map((clinician) => ({
          ...clinician,
          appointments: mockAppointments.filter(
            (appt) => appt.clinicianId === clinician.id
          ),
        }));
      }

      return filteredClinicians;
    },
  },
};