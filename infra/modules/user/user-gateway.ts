import type { User } from "@/business/domain/user";

export interface UserGateway {
  getAll(): Promise<User[]>;
}
