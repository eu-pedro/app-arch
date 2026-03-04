import { describe, test } from "vitest"
import { render } from "@testing-library/react"
import { SignInButton } from "./sign-in-button"

describe("SignInButton", () => {
  test("should render sign in button", () => { 
    render(<SignInButton />)
  })
})