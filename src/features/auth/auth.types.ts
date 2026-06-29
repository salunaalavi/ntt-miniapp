// ==========================================================================================
// @Types — Auth
// ==========================================================================================

export namespace TTypesAuth {
  export type User = {
    id: number
    username: string
    email: string
    firstName: string
    lastName: string
    gender: string
    image: string
  }

  export type LoginForm = {
    username: string
    password: string
  }
}
