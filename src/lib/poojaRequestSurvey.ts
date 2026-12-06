/** Headless PostHog survey "Pooja request" (Peak Prod). Question ids come from that survey. */
export const POOJA_REQUEST_SURVEY_ID = "01a249e6-f0f0-0000-8973-e67ed1946094";

export const POOJA_REQUEST_QUESTIONS = [
  { id: "6540a2d5-4a97-44c6-a8ae-dbb9fe46fec6", question: "Name", field: "name" },
  { id: "748c5023-deb1-4504-a895-a7dffcfba865", question: "Phone", field: "phone" },
  { id: "8861ab5b-10f6-46ec-a9f9-78a0078677a5", question: "Pooja name", field: "pooja" },
  { id: "cdf366f0-e92e-48be-8002-8e79f45006d4", question: "Address", field: "address" },
  { id: "bfbaa7eb-a9eb-4996-808a-948d671a674b", question: "Timeline", field: "timeline" },
] as const;

export type PoojaRequestField = (typeof POOJA_REQUEST_QUESTIONS)[number]["field"];
export type PoojaRequestFields = Record<PoojaRequestField, string>;

/** `current_iteration` is null until the survey repeats. */
const SURVEY_ITERATION = null;

export function poojaRequestSurveyShown() {
  return {
    $survey_id: POOJA_REQUEST_SURVEY_ID,
    $survey_iteration: SURVEY_ITERATION,
  };
}

/** One complete submission. PostHog stores each answer under `$survey_response_<question id>`. */
export function poojaRequestSurveySent(fields: PoojaRequestFields, submissionId: string) {
  const responses = Object.fromEntries(
    POOJA_REQUEST_QUESTIONS.map((q) => [`$survey_response_${q.id}`, fields[q.field].trim()]),
  );
  return {
    $survey_id: POOJA_REQUEST_SURVEY_ID,
    $survey_iteration: SURVEY_ITERATION,
    $survey_submission_id: submissionId,
    $survey_completed: true,
    $survey_questions: POOJA_REQUEST_QUESTIONS.map(({ id, question }) => ({ id, question })),
    ...responses,
  };
}
