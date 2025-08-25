import React from "react";
import { View, Text, TouchableOpacity, Modal } from "react-native";
import { styles } from "../styles/languageModal.styles";
import { languages } from "../components/constants";
import { LanguageModalProps } from "../components/interfaces";

// A modal component for selecting a language
export default function LanguageModal({
  visible, // Controls whether the modal is visible
  onSelect, // Function to handle language selection
  onClose, // Function to close the modal
  title = "Select Language", // Default title text if not provided
}: LanguageModalProps) {
  return (
    <Modal
      animationType="slide" // Slide-in animation for modal
      transparent={true} // Makes background partially see-through
      visible={visible} // Show/hide modal based on 'visible' prop
      onRequestClose={onClose} // Triggered when user attempts to close modal
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Modal title */}
          <Text style={styles.title}>{title}</Text>

          {/* Map through languages array to render each option */}
          {languages.map((lang) => (
            <TouchableOpacity
              key={lang} // Unique key for each language option
              style={styles.option}
              onPress={() => {
                onSelect(lang); // Pass selected language to parent
                onClose(); // Close modal after selection
              }}>
              <Text style={styles.optionText}>{lang}</Text>
            </TouchableOpacity>
          ))}

          {/* Cancel button to close modal without selection */}
          <TouchableOpacity style={styles.cancel} onPress={onClose}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
