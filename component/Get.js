import { NextResponse } from "next/server";
import { prisma} from '../lib/prisma';
export async function fetchEmployees(url, form) {
const datasd=  await fetch("http://localhost:3000/api/data", {
  method: 'GET',
  headers: { 'Content-Type': 'application/json' },

})
if (datasd.ok) {
  const data = await datasd.json();
  return data;
}
return null

}
