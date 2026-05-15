import { api } from "../api/api";
import type { CreateIncidentRequest, CreateObservationRequest, StudentDetailDto, TutorStudentRow } from "../utils/typesService";

export async function listTutorStudents(periodId: number): Promise<TutorStudentRow[]> {
  const res = await api.get<TutorStudentRow[]>("/tutor/students", {
    params: { periodId },
  });
  return res.data;
}

export async function getTutorStudentDetail(
  id: number | string,
  periodId: number
): Promise<StudentDetailDto> {
  const res = await api.get<StudentDetailDto>(`/tutor/students/${id}`, {
    params: { periodId },
  });
  return res.data;
}

export async function createTutorIncident(
  studentId: number | string,
  periodId: number,
  body: CreateIncidentRequest
) {
  await api.post(`/tutor/students/${studentId}/incidents`, body, {
    params: { periodId },
  });
}

export async function createTutorObservation(
  studentId: number | string,
  periodId: number,
  body: CreateObservationRequest
) {
  await api.post(`/tutor/students/${studentId}/observations`, body, {
    params: { periodId },
  });
}