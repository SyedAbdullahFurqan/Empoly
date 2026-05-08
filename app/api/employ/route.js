

import { prisma } from "../../../lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request) {
  const data =  await request.json();
  
try{
  if (!data || typeof data !== "object") {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { name, position, department, description, phone, status, joinDate } = data;

  if (!name || !position || !department) {
    return NextResponse.json(
      { error: "Missing required fields: name, position, department" },
      { status: 400 }
    );
  }

  // Map status string (from client) to Prisma enum values
  const mapStatusToEnum = (s) => {
    if (!s) return undefined;
    const v = String(s).trim().toLowerCase();
    if (v === "active") return "ACTIVE";
    if (v === "inactive") return "INACTIVE";
    return undefined;
  };

  const statusEnum = mapStatusToEnum(status);

  const joinDateValue = joinDate ? new Date(joinDate) : undefined;

  const createData = {
    name,
    position,
    department,
    ...(description !== undefined && { description }),
    ...(phone !== undefined && { phone }),
    ...(statusEnum && { status: statusEnum }),
    ...(joinDateValue && { joinDate: joinDateValue }),
  };

  const employees = await prisma.employee.create({ data: createData });

  return NextResponse.json({
    message: "Employee created",
    data: employees,
  });

  } catch (error) {
    console.error(error);
    const message = error?.message ?? "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
