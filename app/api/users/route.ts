import { NextResponse } from "next/server";

const users = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
  },
]

export function GET() { 
  return NextResponse.json({
    users,
  })
}