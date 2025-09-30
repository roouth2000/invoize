import { useLanguage } from "../context/LanguageContext";

export default function Settings() {
    const { language, changeLanguage, translations } = useLanguage();

    return (
        <div className="p-4 rounded dark:bg-gray-700">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
                {translations.change_language}
            </h2>
            <div className="flex flex-col space-y-2">
                <button onClick={() => changeLanguage("en")} disabled={language === "en"}>
                    {"English"}
                </button>
                <button onClick={() => changeLanguage("hi")} disabled={language === "hi"}>
                    {"भाषा"}
                </button>
                <button onClick={() => changeLanguage("ur")} disabled={language === "ur"}>
                    {"زبان"}
                </button>
            </div>
        </div>
    );
}
