import type { User } from "@/business/domain/user";
import type {
  CreateUserInput,
  UserGateway,
} from "@/infra/modules/user/user-gateway";

export class CreateUserUseCase {
  constructor(private readonly gateway: UserGateway) {}
  async execute(input: CreateUserInput): Promise<void> {
    return this.gateway.create(input);
  }
}
