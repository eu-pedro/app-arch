import type { User } from "@/business/domain/user";
import type { UserGateway } from "@/infra/modules/user/user-gateway";

export class GetAllUsersUseCase {
  constructor(private readonly userGateway: UserGateway) {}

  async execute(): Promise<User[]> {
    return this.userGateway.getAll();
  }
}