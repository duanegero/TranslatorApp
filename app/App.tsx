//imports from react and react native
import React, { useState } from "react";
import { TextInput, Text, TouchableOpacity, ScrollView } from "react-native";

//imports of helpers and styles
import LanguageModal from "./LanguageModal";
import handleTranslate from "./heplers/handleTranslate";
import { styles } from "../styles/app.styles";
import copyToClipboard from "./heplers/copyToClipboard";

export default function TranslatorForm() {
  //state variables to handle text and results
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  // handle source and target languages
  const [sourceLanguage, setSourceLanguage] = useState("English");
  const [targetLanguage, setTargetLanguage] = useState("French");

  // handle modal visibility
  const [sourceModalVisible, setSourceModalVisible] = useState(false);
  const [targetModalVisible, setTargetModalVisible] = useState(false);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Translator App</Text>

      {/* Button to open Source Language Modal */}
      <TouchableOpacity
        style={styles.languageButton}
        onPress={() => setSourceModalVisible(true)}>
        <Text style={styles.languageButtonText}>Source: {sourceLanguage}</Text>
      </TouchableOpacity>

      {/* Button to open Target Language Modal */}
      <TouchableOpacity
        style={styles.languageButton}
        onPress={() => setTargetModalVisible(true)}>
        <Text style={styles.languageButtonText}>Target: {targetLanguage}</Text>
      </TouchableOpacity>

      {/* Source Language Modal */}
      <LanguageModal
        visible={sourceModalVisible}
        onSelect={(lang) => setSourceLanguage(lang)}
        onClose={() => setSourceModalVisible(false)}
      />

      {/* Target Language Modal */}
      <LanguageModal
        visible={targetModalVisible}
        onSelect={(lang) => setTargetLanguage(lang)}
        onClose={() => setTargetModalVisible(false)}
      />

      {/* Text input for source text*/}
      <TextInput
        placeholder="Enter text"
        value={text}
        onChangeText={setText}
        style={styles.input}
        multiline={true}
        numberOfLines={5}
        textAlignVertical="top"
      />

      {/* Button to handle translate call */}
      <TouchableOpacity
        style={styles.translateButton}
        onPress={() => {
          //variable to handle session ID as date
          const sessionId = Date.now().toString();

          //call helper function with passed in variables
          handleTranslate({
            text,
            sourceLanguage,
            targetLanguage,
            sessionId,
            setResult,
          });
        }}>
        <Text style={styles.translateButtonText}>Translate</Text>
      </TouchableOpacity>

      {/* Read-only text input to handle results from api*/}
      <TextInput
        value={result}
        style={styles.result}
        multiline={true}
        editable={false} // Read-only
        placeholder="Translation will appear here"
        placeholderTextColor="#888"
      />

      {/* If result returned show copy button, on press call copy function */}
      {result ? (
        <TouchableOpacity
          style={styles.copyButton}
          onPress={() => copyToClipboard(result)}>
          <Text style={styles.copyButtonText}>Copy</Text>
        </TouchableOpacity>
      ) : null}
    </ScrollView>
  );
}
