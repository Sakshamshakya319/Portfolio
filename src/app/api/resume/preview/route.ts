import { apiErrorFromUnknown } from "@/server/http/api-response";
import { getResumeResponse } from "../download/route";

export const dynamic = "force-dynamic";

export async function GET(): Promise<Response> {
  try {
    return await getResumeResponse("inline");
  } catch (error) {
    return apiErrorFromUnknown(error, { event: "resume.preview.failed" });
  }
}
