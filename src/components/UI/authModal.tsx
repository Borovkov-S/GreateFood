"use client";

import {
  ChangeEvent,
  Dispatch,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";
import Button from "../common/button";
import Input from "../common/input";
import { ErrorMessage } from "../common/error-message";

interface AuthModalProps {
  setModalIsOpen: Dispatch<SetStateAction<boolean>>;
}

function AuthModal({ setModalIsOpen }: AuthModalProps) {
  const overlayRef = useRef(null);

  const [isRegistrationForm, setIsRegistrationForm] = useState(false); // определение модалки (вход или регистрация)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [formErrors, setformErrors] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  //закрытие модалкт при клике на оверлей
  useEffect(() => {
    document.addEventListener("click", ({ target }) => {
      if (target === overlayRef.current) {
        setModalIsOpen(false);
      }
    });
  }, [setModalIsOpen]);

  //Управление вводом и очистка ошибок в изменяемом инпуте
  const onFormChange = ({ target }: ChangeEvent<HTMLInputElement>) => {
    setformErrors((prev) => ({
      ...prev,
      [target.name]: "",
    }));

    setFormData((prev) => ({
      ...prev,
      [target.name]: target.value,
    }));
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { email, password, confirmPassword } = formData;

    if (!email.includes("@") || !email.includes(".")) {
      setformErrors((prev) => ({
        ...prev,
        email: 'Почта должна содержать "@" и "."',
      }));
    }

    if (
      email.length < 5 ||
      !email
        .split("")
        .some((letter, i) => letter === "." && i - email.indexOf("@") > 1) //Проверка корректности домена почты (наличие символов между "@" и ".")
    ) {
      setformErrors((prev) => ({
        ...prev,
        email: "Адрес почты некорректный",
      }));
    }

    if (isRegistrationForm && password.length < 8) {
      setformErrors((prev) => ({
        ...prev,
        password: "Длина пароля должна быть не менее 8 символов",
      }));
    }

    if (isRegistrationForm && password !== confirmPassword) {
      setformErrors((prev) => ({
        ...prev,
        confirmPassword: "Пароли не совпадают",
      }));
    }
  };

  return (
    <div
      className="absolute top-0 left-0 w-screen h-screen z-100 backdrop-blur-sm"
      ref={overlayRef}
    >
      <form
        onSubmit={onSubmit}
        noValidate
        className="border border-gray-700 w-xl mx-auto mt-60 rounded-xl p-10 flex flex-col items-center"
      >
        <div className="flex flex-col gap-y-3 max-w-80 w-full mx-auto mb-5">
          <Input
            type="email"
            name="email"
            placeholder="Электронная почта"
            value={formData.email}
            onChange={onFormChange}
          />
          {formErrors.email && <ErrorMessage>{formErrors.email}</ErrorMessage>}
          <Input
            type="password"
            placeholder="Пароль"
            name="password"
            value={formData.password}
            onChange={onFormChange}
          />
          {formErrors.password && (
            <ErrorMessage>{formErrors.password}</ErrorMessage>
          )}
          {isRegistrationForm && (
            <>
              <Input
                type="password"
                placeholder="Повторите пароль"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={onFormChange}
              />
              {formErrors.confirmPassword && (
                <ErrorMessage>{formErrors.confirmPassword}</ErrorMessage>
              )}
            </>
          )}
        </div>
        <div className="flex justify-center gap-x-20 mb-5">
          <Button
            type="reset"
            styles="hover:text-red-300  min-w-25"
            onClick={() => setModalIsOpen(false)}
          >
            Отмена
          </Button>
          <Button styles="min-w-25">
            {isRegistrationForm ? "Регистрация" : "Вход"}
          </Button>
        </div>
        {!isRegistrationForm && (
          <button
            className="cursor-pointer hover:underline"
            type="button"
            onClick={() => {
              setFormData({
                email: "",
                password: "",
                confirmPassword: "",
              });
              setformErrors({
                email: "",
                password: "",
                confirmPassword: "",
              });
              setIsRegistrationForm(true);
            }}
          >
            Зарегистрироваться
          </button>
        )}
      </form>
    </div>
  );
}

export default AuthModal;
