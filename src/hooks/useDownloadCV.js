import { useCallback } from "react";
import cvEn from "../assets/CV - Christopher Aponte.pdf";
import cvEs from "../assets/CV - Christopher Aponte (ES).pdf";
import { useLanguage } from "./useContent";

export const useDownloadCV = () => {
  const { lang, content: { profile } } = useLanguage();
  const cv = lang === "es" ? cvEs : cvEn;

  const downloadCV = useCallback(() => {
    const link = document.createElement("a");
    link.href = cv;
    link.download = profile.cvFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [cv, profile.cvFileName]);

  return downloadCV;
};