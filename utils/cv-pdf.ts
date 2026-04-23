import { CVData } from "../types/cv.types";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");

export const buildCVPdfHtml = (cvData: CVData) => {
  const { personalInfo, experiences, education, skills } = cvData;

  const personalSummary = personalInfo.summary
    ? `<section><h2>Resumen Profesional</h2><p>${escapeHtml(personalInfo.summary)}</p></section>`
    : "";

  const experienceSection = experiences.length
    ? `<section><h2>Experiencia Laboral</h2>${experiences
        .map(
          (exp) => `
            <article>
              <h3>${escapeHtml(exp.position)}</h3>
              <p class="meta">${escapeHtml(exp.company)}</p>
              <p class="meta">${escapeHtml(exp.startDate)} - ${escapeHtml(exp.endDate || "Actual")}</p>
              ${exp.description ? `<p>${escapeHtml(exp.description)}</p>` : ""}
            </article>
          `
        )
        .join("")}</section>`
    : "";

  const educationSection = education.length
    ? `<section><h2>Educación</h2>${education
        .map(
          (edu) => `
            <article>
              <h3>${escapeHtml(edu.degree)}</h3>
              ${edu.field ? `<p class="meta">${escapeHtml(edu.field)}</p>` : ""}
              <p class="meta">${escapeHtml(edu.institution)}</p>
              ${edu.graduationYear ? `<p class="meta">${escapeHtml(edu.graduationYear)}</p>` : ""}
            </article>
          `
        )
        .join("")}</section>`
    : "";

  const skillsSection = skills.length
    ? `<section><h2>Habilidades</h2><ul>${skills
        .map(
          (skill) =>
            `<li>${escapeHtml(skill.name)} <span class="meta">(${escapeHtml(skill.level)})</span></li>`
        )
        .join("")}</ul></section>`
    : "";

  return `
    <!doctype html>
    <html lang="es">
      <head>
        <meta charset="utf-8" />
        <title>CV - ${escapeHtml(personalInfo.fullName || "Perfil Profesional")}</title>
        <style>
          body {
            font-family: Arial, Helvetica, sans-serif;
            color: #1A1A1A;
            padding: 24px;
            line-height: 1.45;
          }
          h1 {
            margin: 0;
            color: #003366;
            font-size: 28px;
          }
          h2 {
            margin: 22px 0 10px;
            color: #003366;
            border-bottom: 1px solid #C9D2DB;
            padding-bottom: 4px;
            font-size: 17px;
          }
          h3 {
            margin: 0;
            font-size: 15px;
          }
          p {
            margin: 6px 0;
            font-size: 13px;
          }
          .meta {
            color: #5B6570;
          }
          article {
            margin-bottom: 12px;
          }
          ul {
            margin: 0;
            padding-left: 18px;
          }
          li {
            margin: 6px 0;
            font-size: 13px;
          }
          .header {
            border-bottom: 2px solid #003366;
            padding-bottom: 10px;
          }
        </style>
      </head>
      <body>
        <header class="header">
          <h1>${escapeHtml(personalInfo.fullName || "Tu Nombre")}</h1>
          ${personalInfo.email ? `<p>${escapeHtml(personalInfo.email)}</p>` : ""}
          ${personalInfo.phone ? `<p>${escapeHtml(personalInfo.phone)}</p>` : ""}
          ${personalInfo.location ? `<p>${escapeHtml(personalInfo.location)}</p>` : ""}
        </header>
        ${personalSummary}
        ${experienceSection}
        ${educationSection}
        ${skillsSection}
      </body>
    </html>
  `;
};
