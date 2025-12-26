import React, { useState, useEffect } from "react";
import {
  CommonTextField,
  CommonSearchField,
} from "../components/widgets/common_textField";
import CommonButton from "../components/widgets/common_button";
import CommonDialog from "../components/widgets/common_dialog";
import CommonPagination from "../components/widgets/common_pagination";
import CommonShimmer from "../components/widgets/common_shimmer";
import { useTranslation } from "react-i18next";
const TextFieldDemo = () => {
  const { t } = useTranslation("common");
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    email: "",
    search: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [isInitialLoading, setIsInitialLoading] = useState(false);
  const totalPages = 10; // or calculate based on your data

  useEffect(() => {
    // Simulate initial loading for 3 seconds
    const timer = setTimeout(() => {
      setIsInitialLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Fetch data for the new page
  };

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    console.log("Form Data:", formData);

    // Simulate loading for 2 seconds
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  if (isInitialLoading) {
    return (
      <div className="max-w-md mx-auto p-6 bg-background text-foreground">
        <h1 className="text-2xl font-bold mb-6">TextField Demo</h1>
        <div className="space-y-4">
          <CommonShimmer type="text" count={4} />
          <CommonShimmer type="avatar" />
          <CommonShimmer type="image" />
          <CommonShimmer type="card" />
          <CommonShimmer
            type="custom"
            width="200px"
            height="100px"
            className="rounded-lg"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-background text-foreground">
      <h1 className="text-2xl font-bold mb-6">{t("textFieldDemo.title")}</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Regular TextField */}
        <CommonTextField
          label={t("username")}
          placeholder={t("usernamePlaceholder")}
          value={formData.username}
          onChange={handleChange("username")}
        />

        {/* Password TextField */}
        <CommonTextField
          label={t("password")}
          placeholder={t("passwordPlaceholder")}
          isPassword
          value={formData.password}
          onChange={handleChange("password")}
        />

        {/* Email TextField */}
        <CommonTextField
          label={t("email")}
          type="email"
          placeholder={t("emailPlaceholder")}
          value={formData.email}
          onChange={handleChange("email")}
        />

        {/* Search Field */}
        <CommonSearchField
          placeholder={t("search") + "..."}
          value={formData.search}
          onChange={handleChange("search")}
          onFilter={() => console.log("Filter clicked")}
        />

        <CommonButton onClick={() => setIsOpen(true)}>
          {t("openDialog")}
        </CommonButton>

        <CommonDialog
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title={t("confirm")}
          footer={
            <div className="flex gap-2">
              <CommonButton variant="outline" onClick={() => setIsOpen(false)}>
                {t("cancel")}
              </CommonButton>
              <CommonButton>{t("confirm")}</CommonButton>
            </div>
          }
        >
          <p>{t("dialogDemo.description")}</p>
        </CommonDialog>

        <CommonPagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          className="mt-4"
        />

        <CommonButton isLoading={isLoading}>{t("submit")}</CommonButton>
      </form>
    </div>
  );
};

export default TextFieldDemo;
