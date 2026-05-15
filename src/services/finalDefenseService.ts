// src/services/finalDefenseService.ts
import { api } from "../api/api";
import type { CreateFinalDefenseBookingRequest, CreateFinalDefenseEvaluationRequest, CreateFinalDefenseSlotRequest, CreateFinalDefenseWindowRequest, FinalDefenseBookingDto, FinalDefenseEvaluationDto, FinalDefenseSlotDto, FinalDefenseStudentMiniDto, FinalDefenseWindowDto, JuryUserDto } from "../utils/typesService";

// ================== ADMIN ==================
export async function adminFinalCreateWindow(body: CreateFinalDefenseWindowRequest): Promise<FinalDefenseWindowDto> {
  const res = await api.post<FinalDefenseWindowDto>("/admin/final-defense/windows", body);
  return res.data;
}

export async function adminFinalListWindows(periodId?: number): Promise<FinalDefenseWindowDto[]> {
  const res = await api.get<FinalDefenseWindowDto[]>("/admin/final-defense/windows", {
    params: periodId ? { periodId } : undefined,
  });
  return res.data ?? [];
}

export async function adminFinalCloseWindow(id: number): Promise<void> {
  await api.post(`/admin/final-defense/windows/${id}/close`);
}

// ✅ ADMIN: Subir rúbrica PDF
export async function adminFinalUploadRubric(windowId: number, file: File): Promise<void> {
  const fd = new FormData();
  fd.append("file", file);

  await api.post(`/admin/final-defense/windows/${windowId}/rubric`, fd, {
    headers: { "Content-Type": "multipart/form-data" },
  });
}

export async function adminFinalCreateSlot(windowId: number, body: CreateFinalDefenseSlotRequest): Promise<FinalDefenseSlotDto> {
  const res = await api.post<FinalDefenseSlotDto>(`/admin/final-defense/windows/${windowId}/slots`, body);
  return res.data;
}

export async function adminFinalListSlots(windowId: number): Promise<FinalDefenseSlotDto[]> {
  const res = await api.get<FinalDefenseSlotDto[]>(`/admin/final-defense/windows/${windowId}/slots`);
  return res.data ?? [];
}

export async function adminFinalListStudentsByCareer(careerId: number, periodId?: number): Promise<FinalDefenseStudentMiniDto[]> {
  const res = await api.get<FinalDefenseStudentMiniDto[]>(`/admin/final-defense/careers/${careerId}/students`, {
    params: periodId ? { periodId } : undefined,
  });
  return res.data ?? [];
}

// ✅ MODIFICADO: Obtener tutores y coordinadores en lugar de solo ROLE_JURY
export async function adminFinalListJuries(): Promise<JuryUserDto[]> {
  try {
    // Hacer 2 peticiones: una para ROLE_TUTOR y otra para ROLE_DOCENTE
    const [tutorsRes, coordinatorsRes] = await Promise.all([
      api.get<JuryUserDto[]>("/admin/users", { params: { role: "ROLE_TUTOR" } }),
      api.get<JuryUserDto[]>("/admin/users", { params: { role: "ROLE_COORDINATOR" } })
    ]);

    const tutors = tutorsRes.data ?? [];
    const coordinators = coordinatorsRes.data ?? [];

    console.log("🎓 Tutores recibidos:", tutors.length);
    console.log("👔 Coordinadores recibidos:", coordinators.length);

    // Combinar ambos arrays
    const combined = [...tutors, ...coordinators];

    // Eliminar duplicados por ID (si alguien es TUTOR Y COORDINADOR)
    const uniqueJuries = combined.reduce((acc, current) => {
      const existing = acc.find(item => item.id === current.id);
      
      if (existing) {
        // Si ya existe, combinar los roles
        existing.roles = [...new Set([...(existing.roles || []), ...(current.roles || [])])];
      } else {
        acc.push({ ...current });
      }
      
      return acc;
    }, [] as JuryUserDto[]);

    console.log("✅ Total de jurados únicos:", uniqueJuries.length);

    return uniqueJuries;
  } catch (error) {
    console.error("❌ Error al obtener jurados:", error);
    return [];
  }
}

export async function adminFinalCreateBooking(body: CreateFinalDefenseBookingRequest): Promise<FinalDefenseBookingDto> {
  const res = await api.post<FinalDefenseBookingDto>("/admin/final-defense/bookings", body);
  return res.data;
}

// ================== JURY ==================
export async function juryFinalMyBookings(): Promise<FinalDefenseBookingDto[]> {
  const res = await api.get<FinalDefenseBookingDto[]>("/jury/final-defense/bookings");
  return res.data ?? [];
}

export async function juryFinalBookingDetail(
  bookingId: number
): Promise<{ booking: FinalDefenseBookingDto; evaluations: FinalDefenseEvaluationDto[] }> {
  const res = await api.get<{ booking: FinalDefenseBookingDto; evaluations: FinalDefenseEvaluationDto[] }>(
    `/jury/final-defense/bookings/${bookingId}`
  );
  return res.data;
}

export async function juryFinalEvaluate(
  bookingId: number,
  body: CreateFinalDefenseEvaluationRequest
): Promise<FinalDefenseEvaluationDto> {
  const res = await api.post<FinalDefenseEvaluationDto>(`/jury/final-defense/bookings/${bookingId}/evaluate`, body);
  return res.data;
}

export async function juryFinalDownloadActaPdf(bookingId: number): Promise<Blob> {
  const res = await api.get(`/jury/final-defense/bookings/${bookingId}/acta.pdf`, {
    responseType: "blob",
  });
  return res.data as Blob;
}

// ✅ JURY: Descargar rúbrica
export async function juryFinalDownloadRubricPdf(bookingId: number): Promise<Blob> {
  const res = await api.get(`/jury/final-defense/bookings/${bookingId}/rubric.pdf`, {
    responseType: "blob",
  });
  return res.data as Blob;
}