import { CreateUserForm } from "@/presentation/modules/user/components/create-user-form";

export default function CreateUserPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-2xl font-bold mb-4">Criar Usuário</h1>

      <CreateUserForm />
    </div>
  );
}
