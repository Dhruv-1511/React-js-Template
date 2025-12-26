import React, { useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setLoggedIn } from "../../store/slice/auth";
import { toastSuccess } from "../../common/toastNotification";
import { useTranslation } from "react-i18next";
import CommonButton from "../widgets/common_button";
import { Switch } from "../../components/ui/switch";
import { Moon, Sun } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { AppImages } from "../../common/ImagePath";

const NAV_ITEMS = [
  { path: "/", label: "navbar.home" },
  { path: "/common-text-demo", label: "navbar.commonTextDemo" },
  { path: "/text-field-demo", label: "navbar.textFieldDemo" },
];

const NavLink = ({ to, label, t }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`inline-flex items-center px-1 pt-1 text-sm font-medium border-b-2 transition-colors ${
        isActive
          ? "text-blue-600 dark:text-blue-400 border-blue-600 dark:border-blue-400"
          : "text-gray-900 dark:text-gray-100 hover:text-gray-600 dark:hover:text-gray-300 border-transparent"
      }`}
    >
      {t(label)}
    </Link>
  );
};

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation("common");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    dispatch(setLoggedIn(false));
    toastSuccess(t("Logged out successfully"));
    navigate("/login");
  };

  const handleThemeChange = (checked) => {
    const theme = checked ? "dark" : "light";
    document.documentElement.classList.toggle("dark", checked);
    localStorage.setItem("theme", theme);
  };

  const handleLanguageChange = (value) => {
    localStorage.setItem("language", value);
    i18n.changeLanguage(value);
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const shouldUseDark = savedTheme === "dark" || (!savedTheme && prefersDark);

    document.documentElement.classList.toggle("dark", shouldUseDark);
  }, []);

  const isDarkMode = document.documentElement.classList.contains("dark");

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-gray-800 shadow-md dark:shadow-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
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

          <div className="flex items-center gap-4">
            <div className="hidden md:ml-6 md:flex md:space-x-8">
              {NAV_ITEMS.map(({ path, label }) => (
                <NavLink key={path} to={path} label={label} t={t} />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <Sun className="h-5 w-5 text-gray-900 dark:text-gray-100" />
              <Switch
                onCheckedChange={handleThemeChange}
                defaultChecked={isDarkMode}
              />
              <Moon className="h-5 w-5 text-gray-900 dark:text-gray-100" />
            </div>
            <Select
              onValueChange={handleLanguageChange}
              defaultValue={i18n.language}
            >
              <SelectTrigger className="w-[100px]">
                <SelectValue placeholder="Language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="it">Italian</SelectItem>
              </SelectContent>
            </Select>
            <CommonButton onClick={handleLogout}>
              {t("navbar.logout")}
            </CommonButton>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
