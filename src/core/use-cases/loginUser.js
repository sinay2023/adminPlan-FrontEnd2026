export const loginUser = async (authRepository, email, password) => {
  return await authRepository.login(email, password);
};