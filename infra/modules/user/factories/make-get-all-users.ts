import { UserGatewayHttp } from "../user-gateway-http";
import { GetAllUsersUseCase } from "@/business/application/user/get-all-users.use-case";

export function makeGetAllUsersUseCase() {
  const gateway = new UserGatewayHttp();
  return new GetAllUsersUseCase(gateway);
}