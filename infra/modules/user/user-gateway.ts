import type { User } from "@/business/domain/user";

export interface CreateUserInput {
  name: string;
  email: string;
}

export interface UserGateway {
  getAll(): Promise<User[]>;
  create(input: CreateUserInput): Promise<void>;
}
