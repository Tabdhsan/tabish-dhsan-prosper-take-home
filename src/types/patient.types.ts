import { InsurancePayer } from "./payer.types";
import { UsStateAbbreviation } from "./us-states.types";

export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  state: UsStateAbbreviation;
  insurance: InsurancePayer;
  createdAt: Date;
  updatedAt: Date;
}
