

import { NextResponse } from 'next/server'
import {prisma} from '../../../lib/prisma'

export async function GET(req,res) {
  try {


    const employee = await prisma.employee.findMany({ })

    return NextResponse.json(employee, { status: 201 })
  } catch (error) {
    console.error(error)

    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
