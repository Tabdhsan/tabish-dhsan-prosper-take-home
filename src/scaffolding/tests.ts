import { mockPatient, allClinicians, existingAppointmentsC3 } from "./mock-data";
import { setMockData } from "./prisma-mock";
import { findAssessmentSlots } from "../scheduling";
import { Clinician } from "../types/clinician.types";
import { Appointment } from "../types/appointment.types";

// Helper function to run and log a scenario
async function runScenario(
  name: string,
  clinicians: Clinician[], 
  appointments: Appointment[] 
) {
  console.log(`\n========================`);
  console.log(`🧪 SCENARIO: ${name}`);
  console.log(`========================`);

  setMockData(clinicians, appointments);

  const result = await findAssessmentSlots(mockPatient);
  
  console.log(JSON.stringify(result, null, 2));
}

async function main() {
  // Scenario 1: Only slotsSet1, high capacity (Baseline)
  await runScenario(
    "1. Baseline Slots (c1)",
    allClinicians,
    [] 
  );

  // Scenario 2: slotsSet1 + slotsSet2 (Tests optimizeSlots for overlapping times)
  await runScenario(
    "2. Overlapping Slots (c2)",
    [allClinicians[1]],
    [] 
  );

  // Scenario 3: capacity limits (maxDaily=2, maxWeekly=3). 
  // Clinician 3 already has 3 appointments (weekly maxed) and 2 on the first day (daily maxed)
  await runScenario(
    "3. Capacity Limits (c3)",
    [allClinicians[2]],
    existingAppointmentsC3 
  );
}

main();