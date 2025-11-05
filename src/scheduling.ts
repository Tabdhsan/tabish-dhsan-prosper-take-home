import { prisma } from "./scaffolding/prisma-mock";
import { Patient } from "./types/patient.types";
import { Clinician } from "./types/clinician.types";
import { AvailableAppointmentSlot, ASSESSMENT_SLOT_LENGTH_MINUTES } from "./types/appointment.types";
import { differenceInCalendarDays, getWeek } from "date-fns";


interface AssessmentSlotPair {
  clinicianId: string;
  clinicianName: string;
  slotPairs: [AvailableAppointmentSlot, AvailableAppointmentSlot][];
}


export async function findAssessmentSlots(patient: Patient): Promise<AssessmentSlotPair[]> {

  const clinicians = await prisma.clinician.findMany({
    where: {
      clinicianType: "PSYCHOLOGIST",
      states: { has: patient.state },
      insurances: { has: patient.insurance },
    },
    include: {
      appointments: true,
    },
  });


  const result: AssessmentSlotPair[] = [];

  for (const c of clinicians) {
    const sortedSlots = c.availableSlots.sort((a, b) => a.date.getTime() - b.date.getTime());
    const optimizedSlots = optimizeSlots(sortedSlots, ASSESSMENT_SLOT_LENGTH_MINUTES);
    const allPossiblePairs = buildAssessmentSlotPairs(optimizedSlots);

    const validPairs = filterPairsByCapacity(c, allPossiblePairs);

    if (validPairs.length !== 0) {
      const clinicianName = `${c.firstName} ${c.lastName}`;
      result.push({ clinicianId: c.id, clinicianName, slotPairs: validPairs });
    }
  }
  return result;

}



/**
 * Task 1
 * Given a list of slots, build pairs of slots that are on different days and within 7 days of each other
 */
const buildAssessmentSlotPairs = (slots: AvailableAppointmentSlot[]): [AvailableAppointmentSlot, AvailableAppointmentSlot][] => {

  const pairs: [AvailableAppointmentSlot, AvailableAppointmentSlot][] = [];
  

  for (let i = 0; i < slots.length; i++) {
    for (let j = i + 1; j < slots.length; j++) {
      const d1 = slots[i].date;
      const d2 = slots[j].date;

      // Count full calendar days between slots
      const diffDays = differenceInCalendarDays(d2, d1);

      if (diffDays >= 1 && diffDays <= 7) {
        pairs.push([slots[i], slots[j]]);
      }
    }
  }

  return pairs;
};



/**
 * Task 2
 * Given a list of available slots, return a filtered list that maximizes the number
 * of non-overlapping slots of the given duration
 */

const optimizeSlots = (slots: AvailableAppointmentSlot[], duration: number): AvailableAppointmentSlot[] => {
  const filteredSlots = slots.filter((s) => s.length === duration);

  const optimized: AvailableAppointmentSlot[] = [];

  for (const slot of filteredSlots) {
    // If this is the first slot, add it
    if (optimized.length === 0) {
      optimized.push(slot);
      continue;
    }

    const durationInMilliseconds = duration * 60 * 1000;
    const mostRecentSlot = optimized[optimized.length - 1];

    const mostRecentSlotEndTime = mostRecentSlot.date.getTime() + durationInMilliseconds;
    const newSlotStartTime = slot.date.getTime();

    // Only add slot if it starts after the last selected slot ends
    if (newSlotStartTime >= mostRecentSlotEndTime) {
      optimized.push(slot);
    }
  }
  return optimized;
};



/**
 * Task 3
 * Given a list of slot pairs, filter out the pairs that violate the capacity limits
 */
const filterPairsByCapacity = (
  clinician: Clinician,
  slotPairs: [AvailableAppointmentSlot, AvailableAppointmentSlot][]
): [AvailableAppointmentSlot, AvailableAppointmentSlot][] => {

  const { appointments, maxDailyAppointments, maxWeeklyAppointments } = clinician;

  const dailyCounts: Record<string, number> = {};
  const weeklyCounts: Record<string, number> = {};


  for (const appt of appointments) {
    if (appt.status === "UPCOMING") {
      const dayKey = appt.scheduledFor.toDateString();
      const weekKey = getWeek(appt.scheduledFor).toString();
      dailyCounts[dayKey] = (dailyCounts[dayKey] || 0) + 1;
      weeklyCounts[weekKey] = (weeklyCounts[weekKey] || 0) + 1;
    }
  }

  const validPairs: [AvailableAppointmentSlot, AvailableAppointmentSlot][] = [];

  // 2. Loop through pairs of slots, because we must schedule 2 slots for each assessment without violating capacity limits

  for (const pair of slotPairs) {
    const [slot1, slot2] = pair;

    const day1Key = slot1.date.toDateString();
    const week1Key = getWeek(slot1.date).toString();

    const day2Key = slot2.date.toDateString();
    const week2Key = getWeek(slot2.date).toString();

    const day1CurrentCount = dailyCounts[day1Key] || 0;
    const day2CurrentCount = dailyCounts[day2Key] || 0;
    const week1CurrentCount = weeklyCounts[week1Key] || 0;
    const week2CurrentCount = weeklyCounts[week2Key] || 0;

    // 3. Check capacity logic based on the pair (daily and weekly limits)

    if (day1CurrentCount + 1 > maxDailyAppointments || day2CurrentCount + 1 > maxDailyAppointments) {
      continue;
    }

    if (week1Key === week2Key) {
      // Both slots are in the same week. Check if adding +2 violates the limit.
      if (week1CurrentCount + 2 > maxWeeklyAppointments) {
        continue;
      }
    } else {
      // Slots are in different weeks. Check if adding +1 to each respective week violates limits.
      if (week1CurrentCount + 1 > maxWeeklyAppointments || week2CurrentCount + 1 > maxWeeklyAppointments) {
        continue;
      }
    }

    validPairs.push(pair);
  }

  return validPairs;
};