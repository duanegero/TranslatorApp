//import api information
import api from "../../utils/api";

//import params from types
import { HandleTranslateParams } from "../../components/types";

//async function to handle text with provided params
const handleTranslate = async ({
  text,
  sourceLanguage,
  targetLanguage,
  sessionId,
  setResult,
}: HandleTranslateParams): Promise<void> => {
  try {
    //variable to handle api post request, with passed in data from user
    const response = await api.post("", {
      sessionId: sessionId,
      translation_request: {
        text: text,
        source_language: sourceLanguage.toLowerCase(),
        target_language: targetLanguage.toLowerCase(),
      },
    });

    //set result variable with response data or string
    setResult(response.data.translation || "No translation returned");
  } catch (error) {
    //log and set result if any errors
    console.error(error);
    setResult("Error translating text.");
  }
};

//export function to use in app
export default handleTranslate;
