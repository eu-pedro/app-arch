import { makeGetAllUsersUseCase } from "@/infra/modules/user/factories/make-get-all-users";

export async function ListUsersItems() {
  const useCase = makeGetAllUsersUseCase();
  const users = await useCase.execute();

  return (
    <div>
      <h1>Listagem de Usuários</h1>

      <ul>
        {users?.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}
