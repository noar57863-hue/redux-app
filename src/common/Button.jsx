import { useSelector } from 'react-redux';

export default function Button({ englishText, hebrewText, onClick }) {
  const { language, theme, fontSize } = useSelector((state) => state.settings);

  const isDark = theme === 'dark';

  const buttonStyle = {
    backgroundColor: isDark ? '#222222' : '#f0f0f0',
    color: isDark ? '#ffffff' : '#111111',
    fontSize: `${fontSize}px`,
    padding: '10px 18px',
    border: isDark ? '1px solid #555' : '1px solid #bbb',
    borderRadius: '6px',
    cursor: 'pointer',
    marginTop: '10px',
  };

  return (
    <button style={buttonStyle} onClick={onClick}>
      {language === 'he' ? hebrewText : englishText}
    </button>
  );
}