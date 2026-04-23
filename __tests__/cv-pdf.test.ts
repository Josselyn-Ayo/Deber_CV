import { describe, expect, it } from "@jest/globals";
import { CVData } from "../types/cv.types";
import { buildCVPdfHtml } from "../utils/cv-pdf";

describe("buildCVPdfHtml", () => {
  it("incluye las secciones esperadas del CV en el HTML", () => {
    const cvData: CVData = {
      personalInfo: {
        fullName: "Ana Perez",
        email: "ana@email.com",
        phone: "+593991112233",
        location: "Quito, Ecuador",
        summary: "Desarrolladora frontend con enfoque en UX.",
      },
      experiences: [
        {
          id: "1",
          company: "Tech SA",
          position: "Frontend Developer",
          startDate: "2023-01-01",
          endDate: "2025-01-01",
          description: "Implementacion de interfaces y componentes.",
        },
      ],
      education: [
        {
          id: "1",
          institution: "EPN",
          degree: "Ingenieria en Sistemas",
          field: "Software",
          graduationYear: "2022",
        },
      ],
      skills: [
        {
          id: "1",
          name: "React Native",
          level: "Avanzado",
        },
      ],
    };

    const html = buildCVPdfHtml(cvData);

    expect(html).toContain("Resumen Profesional");
    expect(html).toContain("Experiencia Laboral");
    expect(html).toContain("Educación");
    expect(html).toContain("Habilidades");
    expect(html).toContain("Ana Perez");
    expect(html).toContain("React Native");
  });
});
