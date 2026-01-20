import { NextRequest} from "next/server";

const localData: Array<{ id: number; startTime: string; endTime: string }> = [];

export async function POST(request: NextRequest) {
  const formData = await request.formData();

  const startTime = formData.get("startTime") as string;
  const endTime = formData.get("endTime") as string;
  const id = Math.floor(Math.random() * 999999);

  const s = new Date(startTime);
  const e = new Date(endTime);

  if (!startTime || !endTime) {
    return Response.json({
      success: false,
      message: "Missing startTime or endTime",
    });
  }

  if (s > e) {
    return Response.json({
      success: false,
      message: "startTime is greater than endTime",
    });
  }

  const exists = localData.some(
    (item) =>
      (item.startTime < startTime && item.endTime > startTime) ||
      (item.startTime < endTime && item.endTime > endTime)
  )

  if (exists) {
    return Response.json({
      success: false,
      message: "Time slot already exists",
    });
  }

  localData.push({
    id,
    startTime,
    endTime,
  });

  return Response.json({
    success: true,
    message: "Time slot added successfully",
    data: localData,
  });
}
