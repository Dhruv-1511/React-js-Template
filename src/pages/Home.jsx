import React from "react";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import { AppIcons, AppImages, AppSVG } from "../common/ImagePath";
import { Link } from "react-router-dom";

const Home = () => {
  const { t } = useTranslation("common");

  useEffect(() => {
    if (!localStorage.getItem("language")) {
      localStorage.setItem("language", "en");
    }
  }, []);

  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-primary">{t("home.title")}</h1>
      </div>
      <h2>{t("home.description")}</h2>
      <h2 className="text-primary">{t("home.description2")}</h2>
      <h2 className="text-primary">{t("home.description3")}</h2>

      <img
        src={AppImages.logoBlack}
        alt="logo"
        className="block dark:hidden w-full max-w-36"
      />
      <img
        src={AppImages.logoWhite}
        alt="logoDark"
        className="hidden dark:block w-full max-w-36"
      />

      <p>
        {t("home.link")}:{" "}
        <Link
          to="https://ui.shadcn.com/docs/components"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:text-blue-600 hover:underline"
        >
          shadcn/ui
        </Link>
      </p>
    </>
  );
};

export default Home;
