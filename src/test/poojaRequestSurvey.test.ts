import { describe, expect, it } from "vitest";
import { poojaRequestSurveySent, POOJA_REQUEST_SURVEY_ID } from "@/lib/poojaRequestSurvey";

describe("pooja request survey payload", () => {
  it("maps each field onto its survey question id", () => {
    const payload = poojaRequestSurveySent(
      {
        name: " Meera Shah ",
        phone: "9876543210",
        pooja: "Satyanarayan",
        address: "12 Temple Lane, Pune",
        timeline: "This Saturday",
      },
      "sub-1",
    );

    expect(payload.$survey_id).toBe(POOJA_REQUEST_SURVEY_ID);
    expect(payload.$survey_submission_id).toBe("sub-1");
    expect(payload.$survey_completed).toBe(true);
    expect(payload.$survey_questions).toEqual([
      { id: "6540a2d5-4a97-44c6-a8ae-dbb9fe46fec6", question: "Name" },
      { id: "748c5023-deb1-4504-a895-a7dffcfba865", question: "Phone" },
      { id: "8861ab5b-10f6-46ec-a9f9-78a0078677a5", question: "Pooja name" },
      { id: "cdf366f0-e92e-48be-8002-8e79f45006d4", question: "Address" },
      { id: "bfbaa7eb-a9eb-4996-808a-948d671a674b", question: "Timeline" },
    ]);
    expect(payload["$survey_response_6540a2d5-4a97-44c6-a8ae-dbb9fe46fec6"]).toBe("Meera Shah");
    expect(payload["$survey_response_748c5023-deb1-4504-a895-a7dffcfba865"]).toBe("9876543210");
    expect(payload["$survey_response_8861ab5b-10f6-46ec-a9f9-78a0078677a5"]).toBe("Satyanarayan");
    expect(payload["$survey_response_cdf366f0-e92e-48be-8002-8e79f45006d4"]).toBe("12 Temple Lane, Pune");
    expect(payload["$survey_response_bfbaa7eb-a9eb-4996-808a-948d671a674b"]).toBe("This Saturday");
  });
});
