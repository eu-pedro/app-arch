import type { User } from "@/business/domain/user";
import type { CreateUserInput, UserGateway } from "./user-gateway";
import { api } from "@/infra/external/http/api";

interface GetAllUsersResponse {
  users: User[];
}

export class UserGatewayHttp implements UserGateway {
  async getAll(): Promise<User[]> {
    const { users } = await api.get("users").json<GetAllUsersResponse>();
    return users;
  }

  async create(input: CreateUserInput): Promise<void> {
    try {
      await api.post("users", { json: input }).json();
    } catch (error) {
      console.error("Error creating user:", error);
      throw new Error("Failed to create user");
    }
  }
}
