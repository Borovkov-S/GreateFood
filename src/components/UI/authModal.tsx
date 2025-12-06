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
import { authFormValidate } from "@/src/utils/authFormValidate";
import { User } from "@/src/shared/types/user.interface";
import { useUserStore } from "@/src/store/use-user-store";
import { useUsersStore } from "@/src/store/use-users-store";

interface AuthModalProps {
  setModalIsOpen: Dispatch<SetStateAction<boolean>>;
  styles?: string;
}

function AuthModal({ setModalIsOpen, styles }: AuthModalProps) {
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

  const { setUser } = useUserStore();
  const register = useUsersStore((state) => state.register);
  const users = useUsersStore((state) => state.users);

  //закрытие модалки при клике на оверлей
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

  const onAuthSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { email, password } = formData;

    const formErrorsFound = authFormValidate({
      email,
      password,
      isRegistrationForm,
    });

    if (!Object.values(formErrorsFound).every((error) => error === "")) {
      setformErrors(formErrorsFound);
      return;
    }

    const foundUser = users.find((u) => u.email === formData.email);

    if (foundUser) {
      if (foundUser.password === formData.password) {
        setUser(foundUser);
        setModalIsOpen(false);
        console.log(foundUser);
      } else {
        setformErrors((prev) => ({
          ...prev,
          password: "Неверный пароль",
        }));
        return;
      }
    } else {
      setformErrors((prev) => ({
        ...prev,
        email: "Пользователь не найден",
      }));
    }
  };

  const onRegisterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { email, password, confirmPassword } = formData;

    const formErrorsFound = authFormValidate({
      email,
      password,
      confirmPassword,
      isRegistrationForm,
    });

    if (!Object.values(formErrorsFound).every((error) => error === "")) {
      setformErrors(formErrorsFound);
      return;
    }

    const newUser: User = {
      id: String(Math.random()).slice(2, 6),
      email: formData.email,
      password: formData.password,
      login: "",
    };

    register(newUser);
    setUser(newUser);
    setModalIsOpen(false);
  };

  return (
    <div
      className={`absolute top-0 left-0 w-screen h-screen z-100 backdrop-blur-sm text-(--light-color) ${styles}`}
      ref={overlayRef}
    >
      <form
        onSubmit={isRegistrationForm ? onRegisterSubmit : onAuthSubmit}
        noValidate
        className=" bg-(--dark-color) w-xl mx-auto mt-60 rounded-xl p-10 flex flex-col items-center"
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
            styles="hover:text-red-500  min-w-25"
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
