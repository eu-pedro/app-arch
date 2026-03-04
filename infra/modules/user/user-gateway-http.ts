import type { User } from "@/business/domain/user";
import type { UserGateway } from "./user-gateway";
import { api } from "@/infra/external/http/api";

interface GetAllUsersResponse {
  users: User[]; 
} 

export class UserGatewayHttp implements UserGateway {
  async getAll(): Promise<User[]> {
    const { users } = await api.get("users").json<GetAllUsersResponse>();
    return users;
  }
}
