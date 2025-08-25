import * as Clipboard from "expo-clipboard";

//function to handle copy button
const copyToClipboard = (result: string) => {
  if (result) {
    Clipboard.setStringAsync(result);
    alert("Copied to clipboard!");
  }
};

export default copyToClipboard;
