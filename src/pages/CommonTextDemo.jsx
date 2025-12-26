import React from "react";
import CommonText from "../components/widgets/common_text";
import { useTranslation } from "react-i18next";

const CommonTextDemo = () => {
  const { t } = useTranslation("common");

  return (
    <div className="p-8 max-w-4xl mx-auto dark:bg-gray-900">
      <h1 className="text-3xl font-bold mb-8 dark:text-white">
        {t("commonTextDemo.title")}
      </h1>

      <div className="space-y-8">
        {/* Basic Examples */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold dark:text-white">
            {t("commonTextDemo.basicExamples")}
          </h2>
          <div className="grid gap-4">
            <CommonText text="Default text" className="dark:text-gray-200" />
            <CommonText
              text={t("commonTextDemo.coloredText")}
              color="text-blue-600 dark:text-blue-400"
            />
            <CommonText
              text={t("commonTextDemo.largeBoldText")}
              fontSize="text-xl"
              fontWeight="font-bold"
              className="dark:text-white"
            />
          </div>
        </section>

        {/* Interactive Examples */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold dark:text-white">
            {t("commonTextDemo.interactiveExamples")}
          </h2>
          <div className="grid gap-4">
            <CommonText
              text={t("commonTextDemo.clickableText")}
              color="text-green-600 dark:text-green-400"
              onClick={() => alert("Text clicked!")}
              className="hover:text-green-800 dark:hover:text-green-300 transition-colors"
            />
            <CommonText
              text={t("commonTextDemo.hoverEffectText")}
              className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors cursor-pointer dark:text-gray-200"
            />
          </div>
        </section>

        {/* Text Alignment Examples */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold dark:text-white">
            {t("commonTextDemo.alignmentExamples")}
          </h2>
          <div className="grid gap-4">
            <CommonText
              text={t("commonTextDemo.leftAlignedText")}
              textAlign="text-left"
              className="dark:text-gray-200"
            />
            <CommonText
              text={t("commonTextDemo.centerAlignedText")}
              textAlign="text-center"
              className="dark:text-gray-200"
            />
            <CommonText
              text={t("commonTextDemo.rightAlignedText")}
              textAlign="text-right"
              className="dark:text-gray-200"
            />
          </div>
        </section>

        {/* Line Clamping Examples */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold dark:text-white">
            {t("commonTextDemo.lineClamping")}
          </h2>
          <div className="grid gap-4">
            <CommonText
              text={t("commonTextDemo.lineClamp1")}
              maxLines={1}
              className="dark:text-gray-200"
            />
            <CommonText
              text={t("commonTextDemo.lineClamp2")}
              maxLines={2}
              className="dark:text-gray-200"
            />
          </div>
        </section>

        {/* Card Example */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold dark:text-white">
            {t("commonTextDemo.cardExamples")}
          </h2>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <CommonText
              text={t("commonTextDemo.cardTitle")}
              fontSize="text-xl"
              fontWeight="font-bold"
              className="mb-2 dark:text-white"
            />
            <CommonText
              text={t("commonTextDemo.cardDescription")}
              color="text-gray-600 dark:text-gray-300"
              maxLines={2}
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default CommonTextDemo;
