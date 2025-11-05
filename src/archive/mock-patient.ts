import { Patient } from "../types/patient.types";

export const patient: Patient = {
  id: "some-uuidv4",
  firstName: "Byrne",
  lastName: "Hollander",
  state: "NY",
  insurance: "AETNA",
  createdAt: new Date(),
  updatedAt: new Date(),
};
