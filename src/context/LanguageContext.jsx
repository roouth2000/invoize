import { createContext, useContext, useState, useEffect } from "react";
import translations from "../translations/translations";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const storedLanguage = localStorage.getItem("language") || "en";
    const [language, setLanguage] = useState(storedLanguage);

    useEffect(() => {
        localStorage.setItem("language", language);
    }, [language]);

    const changeLanguage = (lang) => {
        setLanguage(lang);
        localStorage.setItem("language", lang);
    };

    return (
        <LanguageContext.Provider value={{ language, changeLanguage, translations: translations[language] }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    return useContext(LanguageContext);
};
