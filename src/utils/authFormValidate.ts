import { USERS } from "../shared/data/users.data";

interface Props {
  email: string;
  password: string;
  confirmPassword?: string;
  isRegistrationForm: boolean;
}

export function authFormValidate({
  email,
  password,
  confirmPassword,
  isRegistrationForm,
}: Props) {
  const errors = {
    email: "",
    password: "",
    confirmPassword: "",
  };

  if (!email.includes("@") || !email.includes(".")) {
    errors.email = 'Почта должна содержать "@" и "."';
  }

  if (
    email.length < 5 ||
    !email
      .split("")
      .some((letter, i) => letter === "." && i - email.indexOf("@") > 1) //Проверка корректности домена почты (наличие символов между "@" и ".")
  ) {
    errors.email = "Адрес почты некорректный";
  }

  if (isRegistrationForm && password.length < 8) {
    errors.password = "Длина пароля должна быть не менее 8 символов";
  }

  if (isRegistrationForm && password !== confirmPassword) {
    errors.confirmPassword = "Пароли не совпадают";
  }

  const hasUser = USERS.find((u) => u.email === email);

  if (isRegistrationForm && hasUser) {
    errors.email = "Пользователь с такой почтой уже зарегистрирован";
  }

  return errors;
}
