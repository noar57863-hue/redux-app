import { useSelector } from 'react-redux';

export default function Button({ englishText, hebrewText, onClick }) {
  const { language, theme, fontSize } = useSelector((state) => state.settings);

  const isDark = theme === 'dark';

  const buttonStyle = {
    backgroundColor: isDark ? '#264653' : '#e0f7f6',
    color: isDark ? '#a8edea' : '#1f7a73',
    fontSize: `${fontSize}px`,
    fontWeight: '600',
    padding: '10px 22px',
    border: isDark ? '1px solid #3a6b7e' : '1px solid #99e2de',
    borderRadius: '12px',
    cursor: 'pointer',
    boxShadow: isDark
      ? '0 4px 12px rgba(0, 0, 0, 0.25)'
      : '0 4px 12px rgba(78, 205, 196, 0.18)',
    transition: 'all 0.2s ease',
  };

  return (
    <button style={buttonStyle} onClick={onClick}>
      {language === 'he' ? hebrewText : englishText}
    </button>
  );
}