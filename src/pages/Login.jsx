import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useFormik } from "formik";
import * as Yup from "yup";
import { CommonTextField } from "../components/widgets/common_textField";
import CommonButton from "../components/widgets/common_button";
import { toastError, toastSuccess } from "../common/toastNotification";
import { useDispatch } from "react-redux";
import { setLoggedIn } from "../store/slice/auth";
import GoogleLogin from "../components/widgets/googleLogin";
import AppleLogin from "../components/widgets/appleLogin";
import { Checkbox } from "../components/ui/checkbox";

const Login = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation("common");
  const navigate = useNavigate();

  const validationSchema = Yup.object().shape({
    email: Yup.string()
      .email(t("messages.email"))
      .required(t("messages.emailRequired")),
    password: Yup.string()
      .min(8, t("messages.password"))
      .matches(/[A-Z]/, t("messages.passwordUppercase"))
      .matches(/[a-z]/, t("messages.passwordLowercase"))
      .matches(/[0-9]/, t("messages.passwordNumber"))
      .matches(/[!@#$%^&*_,]/, t("messages.passwordSpecialChar"))
      .required(t("messages.passwordRequired")),
  });

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        // Original code for login add this when backend is ready
        // const response = await dispatch(
        //   login({ email: values.email, password: values.password })
        // ).unwrap();

        // remove when backend is ready
        await new Promise((resolve) => setTimeout(resolve, 1000));

        localStorage.setItem("isLoggedIn", "true");
        dispatch(setLoggedIn(true));
        if (values.rememberMe) {
          localStorage.setItem("rememberedEmail", values.email);
        }

        toastSuccess(t("messages.loginSuccess"));
        navigate("/");
      } catch (error) {
        toastError(error.message || t("messages.loginFailed"));
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="max-w-md w-full space-y-8 p-8 bg-white dark:bg-gray-800 rounded-lg shadow-md">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white">
            {t("auth.signInToYourAccount")}
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={formik.handleSubmit}>
          <div className="space-y-4">
            <CommonTextField
              label={t("email")}
              type="text"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder={t("emailPlaceholder")}
              error={formik.touched.email && formik.errors.email}
            />
            <CommonTextField
              label={t("password")}
              type="password"
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder={t("passwordPlaceholder")}
              isPassword
              error={formik.touched.password && formik.errors.password}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Checkbox
                id="rememberMe"
                name="rememberMe"
                checked={formik.values.rememberMe}
                onChange={formik.handleChange}
              />
              <label
                htmlFor="rememberMe"
                className="ml-2 block text-sm text-gray-900 dark:text-gray-100"
              >
                {t("auth.rememberMe")}
              </label>
            </div>

            <div className="text-sm">
              <Link
                to="#"
                className="font-medium text-primary hover:text-primary/80"
              >
                {t("auth.forgotPassword")}
              </Link>
            </div>
          </div>

          <CommonButton
            type="submit"
            className="w-full"
            isLoading={formik.isSubmitting}
          >
            {t("auth.signIn")}
          </CommonButton>

          <div className="flex items-center gap-2 w-full">
            <GoogleLogin />
            <AppleLogin />
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
