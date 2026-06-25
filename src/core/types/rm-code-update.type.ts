export interface CustomerEntityData {
  cifNumber: string;
  customerName: string;
  currentRmCode: string;
  currentRmName: string;
  currentRegion: string;
  activeApplicationCount: number;
  kycVerified: boolean;
}

export interface ActiveApplication {
  reference: string;
  status: "Active" | "Pending" | "Closed";
  currentRm: string;
  currentRmName: string;
}

export interface RmOption {
  code: string;
  name: string;
  region: string;
}

export interface RmAssignmentFormData {
  newRmCode: string;
  newRmName: string;
  newRegion: string;
  reasonForChange: string;
}
