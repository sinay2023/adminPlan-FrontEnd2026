export async function registerUser(repository, formData) {
  return await repository.register(formData);
}