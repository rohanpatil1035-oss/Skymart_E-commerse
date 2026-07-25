import { useContext } from "react";
import { useForm } from "react-hook-form";
import { MyStore } from "../context/MyContext";
import { toast } from "react-toastify";
import { nanoid } from 'nanoid'
import "./toast.css";
export const useAuth = () => {
  const {
    handleSubmit,
    register,
    formState: { errors },
    reset,
    watch
  } = useForm();

  const { registeredUsers, setRegisteredUsers, setLoggedUser } =
    useContext(MyStore);

  const getRegisterData = (data) => {
    if(registeredUsers.find((elem)=>elem.email===data.email)){
      toast.error('Email already registered!')
      return
    }
    let user = {...data,id:nanoid(),avatar:data.name[0],joinedAt:new Date().toISOString()}
    let arr = [...registeredUsers, user];
    setRegisteredUsers(arr);
    setLoggedUser(user);
    localStorage.setItem("registeredUsers", JSON.stringify(arr));
    localStorage.setItem("loggedUser", JSON.stringify(user));
    console.log(arr)
    toast.success("Account created successfully!");
    reset();
  };

  const getLoginData = (data) => {
    let isUser = registeredUsers.find((elem) => {
      return data.email === elem.email && data.password === elem.password;
    });
    if (isUser) {
      setLoggedUser(isUser);
      localStorage.setItem("loggedUser", JSON.stringify(isUser));
      toast.success("LoggedIn Successfully");
      reset();
    } else {
      toast.error("Invalid email or Password");
      return;
    }
  };
  const emptyError = (errors) => {
    const firstError = Object.values(errors)[0];
    toast.error(firstError.message);
  };

  return {
    handleSubmit,
    register,
    errors,
    reset,
    getRegisterData,
    getLoginData,
    emptyError,
    watch,
  };
};

export default useAuth;
