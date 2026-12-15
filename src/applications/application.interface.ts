export interface Application {
  id: string;
  jobId: string;
  applicantId: string;
  coverLetter: string;
  status: ApplicationStatus;
  createdAt: Date;
}

export enum ApplicationStatus {
  PENDING = 'pending',
  REVIEWED = 'reviewed',
  SHORTLISTED = 'shortlisted',
  REJECTED = 'rejected',
  ACCEPTED = 'accepted',
}