import { AppImages } from "../../common/ImagePath";
import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const Footer = () => {
  const { t } = useTranslation("common");

  return (
    <footer className="bg-white dark:bg-gray-800 shadow-md mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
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
          </div>

          <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8">
            <Link
              to="/"
              className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
            >
              {t("navbar.home")}
            </Link>
            <Link
              to="/common-text-demo"
              className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
            >
              {t("navbar.commonTextDemo")}
            </Link>
            <Link
              to="/text-field-demo"
              className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
            >
              {t("navbar.textFieldDemo")}
            </Link>
          </div>

          <div className="mt-4 md:mt-0 text-gray-600 dark:text-gray-300">
            © {new Date().getFullYear()} Your Company. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
