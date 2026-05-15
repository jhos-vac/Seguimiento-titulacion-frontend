// src/services/studentEmailService.ts
import { api } from "../api/api";
import type { SendStudentEmailRequest } from "../utils/typesService";

export async function sendStudentEmail(studentId: number | string, body: SendStudentEmailRequest) {
  await api.post(`/students/${studentId}/email`, body);
}
