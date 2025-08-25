//type to handle translate Params
export type HandleTranslateParams = {
  text: string;
  sourceLanguage: string;
  targetLanguage: string;
  sessionId: string;
  setResult: React.Dispatch<React.SetStateAction<string>>;
};
