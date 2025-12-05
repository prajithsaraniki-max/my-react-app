import React, { useContext } from 'react';
import { ThemeContext } from "./Themecontext";   // ← adjust path


function ThemedButton() {
  const theme = useContext(ThemeContext);

  return (
    <button style={{ background: theme.background, color: theme.color }}>
      this is saranya
    </button>
  );
}

export default ThemedButton;
