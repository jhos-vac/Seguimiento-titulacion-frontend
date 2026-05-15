export type AcademicPeriodDto = {
  id: number;
  name: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
};

export type AdminAssignCareerRequest = {
  careerId: number;
  coordinatorId: number;
  tutorId?: number | null;
  projectName?: string | null;
  onlyUnassigned?: boolean;
  academicPeriodId?: number | null;
};
export type AdminAssignStudentRequest = {
  coordinatorId: number;
  academicPeriodId?: number | null;
};



export type ImportBatchResponse = {
  batchId: number;
  status: string;
  fileName: string;
  totalRows: number;
  insertedRows: number;
  updatedRows: number;
  failedRows: number;
};

export type AdminStudentRow = {
  id: number;
  dni: string;
  firstName: string;
  lastName: string;
  email: string;
  corte: string;
  section: string;
  modality?: string | null;

  career: string;      // ya lo tenías
  careerId?: number | null; // ✅ NUEVO (viene del backend)

  titulationType: string;
  status: string;
  incidentCount: number;
  observationCount: number;
  academicPeriodName: string;
};
export type RoleName = "ADMIN" | "COORDINATOR" | "TUTOR" | "JURY";

export type CreateUserRequest = {
  username: string;
  password: string;
  fullName: string;
  email: string;
  roles: RoleName[];
};

export type UserResponse = {
  id: number;
  username: string;
  fullName: string;
  email: string;
  enabled: boolean;
  roles: string[]; // te lo devuelve como ROLE_ADMIN etc o como strings, depende tu back
};

export type CareerCardDto = {
  id: number;
  name: string;
  color: string | null;
  coverImage: string | null;   // filename que guardas en DB
  studentsCount: number;
};
export type CareerDto = { 
    id: number; 
    name: string; 
    imageUrl?: string 
};
export type UserOption = {
  id: number;
  fullName: string;
  username: string;
  email: string;
};

export type CareerOption = {
  id: number;
  name: string;
};

export type CoordinatorStudentRow = {
  id: number;
  dni: string;
  firstName: string;
  lastName: string;
  email: string;
  corte: string;
  section: string;
  modality?: string | null;
  career: string;
  titulationType: string;
  status: string;

  tutorId?: number | null;
  coordinatorId?: number | null;

  tutorName?: string | null;
  tutorUsername?: string | null;
  coordinatorName?: string | null;
  coordinatorUsername?: string | null;

  thesisProject?: string | null;
  thesisProjectSetAt?: string | null;

  incidentCount?: number;
  observationCount?: number;
};

export type StudentDetailDto = {
  id: number;
  dni: string;
  firstName: string;
  lastName: string;
  email: string;
  corte: string;
  section: string;
  modality?: string | null;
  career: string;
  titulationType: string;
  status: string;

  tutorId?: number | null;
  coordinatorId?: number | null;

  tutorName?: string | null;
  tutorUsername?: string | null;
  coordinatorName?: string | null;
  coordinatorUsername?: string | null;

  thesisProject?: string | null;
  thesisProjectSetAt?: string | null;

  incidentCount: number;
  observationCount: number;
  incidents: IncidentDto[];
  observations: ObservationDto[];
};



export type AssignProjectRequest = {
  projectName: string;
  tutorId: number;
};
export type FinalDefenseWindowDto = {
  id: number;
  academicPeriodId: number;
  academicPeriodName: string;
  careerId: number | null;
  careerName: string | null;
  startsAt: string;
  endsAt: string;
  isActive: boolean;
  
  hasRubric?: boolean; // ✅ Indica si ya se subió un PDF
};

export type FinalDefenseSlotDto = {
  id: number;
  windowId: number;
  startsAt: string;
  endsAt: string;
  booked: boolean;
  bookingId: number | null;
};

export type FinalDefenseStudentMiniDto = {
  id: number;
  dni: string;
  fullName: string;
  email: string;
  status: string;
  projectName?: string | null; 
};

export type FinalDefenseJuryDto = {
  id: number;
  username: string;
  fullName: string;
  email: string;
};

export type FinalDefenseBookingDto = {
  id: number;
  status: "SCHEDULED" | "FINISHED" | "EVALUATED" | "FINALIZED";
  slotId: number;
  startsAt: string;
  endsAt: string;

  academicPeriodId: number;
  careerId: number;
  careerName: string;

  groupId: number;
  projectName: string | null;

  students: FinalDefenseStudentMiniDto[];
  jury: FinalDefenseJuryDto[];

  finalAverage: number | null;
  verdict: "APROBADO" | "REPROBADO" | null;

  finalObservations: string | null;
  actaPath: string | null;
};

export type FinalDefenseEvaluationDto = {
id: number;
bookingId: number;
studentId: number; // ✅ NUEVO
juryUserId: number;
juryName: string;

rubricScore: number;
extraScore: number;
totalScore: number;

observations: string | null;
createdAt: string;
};


export type CreateFinalDefenseWindowRequest = {
  academicPeriodId?: number | null;
  careerId?: number | null;
  startsAt: string;
  endsAt: string;
};

export type CreateFinalDefenseSlotRequest = {
  startsAt: string;
  endsAt: string;
};

export type CreateFinalDefenseBookingRequest = {
  slotId: number;
  studentIds: number[];   // 1 o 2
  juryUserIds: number[];  // 3
  finalObservations?: string | null;
};

export type CreateFinalDefenseEvaluationRequest = {
studentId: number; // ✅ NUEVO — obligatorio
rubricScore: number; // 0..50
extraScore: number;  // 0..50
observations?: string | null;
};

// Para usuarios que serán jurados (tutores y coordinadores)
export type JuryUserDto = {
  id: number;
  username: string;
  fullName: string;
  email: string;
  dni?: string;
  enabled?: boolean;
  roles: string[];
  careerId?: number;
  careerName?: string;
};

export type UpdateIncidentRequest = {
  stage: string;
  date: string;   // "YYYY-MM-DD"
  reason: string;
  action: string;
};


export type CreateAcademicPeriodRequest = {
  startDate: string; // "YYYY-MM-DD"
  endDate: string;   // "YYYY-MM-DD"
  isActive: boolean;
};

export type PeriodSummaryRow = {
  id: number;
  name: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  studentCount: number;
};
export type CreatePredefenseWindowRequest = {
  academicPeriodId?: number;   // opcional (si no mandas, usa el activo)
  careerId?: number | null;    // null = todas las carreras
  startsAt: string;            // ISO string
  endsAt: string;              // ISO string
};

export type PredefenseWindowDto = {
  id: number;
  academicPeriodId: number;
  academicPeriodName?: string;
  careerId?: number | null;
  careerName?: string | null;
  startsAt: string;
  endsAt: string;
  isActive: boolean;
};


export type PredefenseSlotDto = {
  id: number;
  windowId?: number;
  startsAt: string;
  endsAt: string;
  bookingId?: number | null;
  booked?: boolean;
  studentId?: number | null;      // <-- agregado
  studentName?: string | null;    // <-- agregado
};

export type PredefenseBookingDto = {
  id: number;
  slotId: number;
  studentId: number;
  createdAt?: string;
};

export type PredefenseObservationDto = {
  id: number;
  authorName: string;
  text: string;
  createdAt: string;
};

export type JuryCareerStudentDto = {
  id: number;
  dni: string;
  fullName: string;
  email: string;
  status: string;
};
export type SendStudentEmailRequest = {
  subject: string;
  body: string;
};


export type TutorStudentRow = {
  id: number;
  dni: string;
  firstName: string;
  lastName: string;
  email: string;
  corte: string;
  section: string;
  modality?: string | null;
  career: string;
  titulationType: string;
  status: string;

  thesisProject?: string | null;
  thesisProjectSetAt?: string | null;

  tutorId?: number | null;
  coordinatorId?: number | null;

  incidentCount?: number;
  observationCount?: number;
};

export type IncidentDto = {
  id: number;
  stage: string;
  date: string;      // "2026-01-01"
  reason: string;
  action: string;
  createdAt: string;
  createdByUserId?: number | null;
};

export type ObservationDto = {
  id: number;
  author: string;
  text: string;
  createdAt: string;
  authorUserId?: number | null;
};

export type CreateIncidentRequest = {
  stage: string;
  date: string;
  reason: string;
  action: string;
};

export type CreateObservationRequest = {
  text: string;
};
