//interface to handle language modal
export interface LanguageModalProps {
  visible: boolean;
  onSelect: (lang: string) => void;
  onClose: () => void;
  title?: string;
}
