import { CreateUserUseCase } from "@/business/application/user/create-user.use-case"
import { UserGatewayHttp } from "../user-gateway-http"

export function makeCreateUserUseCase() {
  const gateway = new UserGatewayHttp()
  return new CreateUserUseCase(gateway)
}