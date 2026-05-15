import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import ResetPasswordPage from "../pages/ResetPasswordPage";
import AdminStudentsPage from "../pages/AdminStudentsPage";
import AdminStudentsByCareerPage from "../pages/AdminStudentsByCareerPage";
import StudentDetailPage from "../pages/StudentDetailPage";
import AdminPredefensePage from "../pages/AdminPredefensePage";
import FinalDefenseAdminPage from "../pages/FinalDefenseAdminPage";
import CoordinatorStudentsPage from "../pages/CoordinatorStudentsPage";
import CoordinatorStudentDetailPage from "../pages/CoordinatorStudentDetailPage";
import JuryPredefensePage from "../pages/JuryPredefensePage";
import FinalDefenseJuryPage from "../pages/FinalDefenseJuryPage";
import TutorStudentsPage from "../pages/TutorStudentsPage";
import TutorStudentDetailPage from "../pages/TutorStudentDetailPage";
import { HomeRedirect, RequireAnyRole, RequireRole } from "../context/AuthContext";




export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
          <Route path="/" element={<HomeRedirect />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />

          {/* RUTAS DE ADMINISTRADOR */}
          <Route path="/admin" element={<RequireRole role="ROLE_ADMIN"><AdminStudentsPage /></RequireRole>} />
          <Route path="/admin/students/by-career" element={<RequireRole role="ROLE_ADMIN"><AdminStudentsByCareerPage /></RequireRole>} />
          <Route path="/admin/students/:id" element={<RequireRole role="ROLE_ADMIN"><StudentDetailPage /></RequireRole>} />
          <Route path="/admin/predefense" element={<RequireRole role="ROLE_ADMIN"><AdminPredefensePage /></RequireRole>} />
          <Route path="/admin/final-defense" element={<RequireRole role="ROLE_ADMIN"><FinalDefenseAdminPage /></RequireRole>} />

          {/* RUTAS DE COORDINADOR */}
          <Route path="/coordinator" element={<RequireRole role="ROLE_COORDINATOR"><CoordinatorStudentsPage /></RequireRole>} />
          <Route path="/coordinator/students/:id" element={<RequireRole role="ROLE_COORDINATOR"><CoordinatorStudentDetailPage /></RequireRole>} />
          <Route path="/coordinator/predefense" element={<RequireRole role="ROLE_COORDINATOR"><JuryPredefensePage /></RequireRole>} />
          <Route path="/coordinator/final-defense" element={<RequireRole role="ROLE_COORDINATOR"><FinalDefenseJuryPage /></RequireRole>} />

          {/* RUTAS DE TUTOR */}
          <Route path="/tutor" element={<RequireRole role="ROLE_TUTOR"><TutorStudentsPage /></RequireRole>} />
          <Route path="/tutor/students/:id" element={<RequireRole role="ROLE_TUTOR"><TutorStudentDetailPage /></RequireRole>} />
          <Route path="/tutor/predefense" element={<RequireRole role="ROLE_TUTOR"><JuryPredefensePage /></RequireRole>} />

          {/* RUTAS DE JURADO */}
          <Route path="/jury/predefense" element={ <RequireAnyRole rolesAllowed={["ROLE_JURY"]}> <JuryPredefensePage /> </RequireAnyRole> }/>
          <Route path="/jury/final-defense" element={ <RequireAnyRole rolesAllowed={["ROLE_JURY", "ROLE_COORDINATOR", "ROLE_TUTOR"]}> <FinalDefenseJuryPage /> </RequireAnyRole>}/>

          {/* REDIRECCIÓN POR DEFECTO */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
  );
}
