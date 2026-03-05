"use client";

import { makeCreateUserUseCase } from "@/infra/modules/user/factories/make-create-user-use-case";
import type { CreateUserInput } from "@/infra/modules/user/user-gateway";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateUserInput) => {
      const useCase = makeCreateUserUseCase();
      await useCase.execute(input);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
}
