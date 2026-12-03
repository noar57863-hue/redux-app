import { useSelector } from 'react-redux';

export default function List({ englishItems, hebrewItems }) {
  const { language, theme, fontSize } = useSelector((state) => state.settings);

  const isDark = theme === 'dark';
  const items = language === 'he' ? hebrewItems : englishItems;

  const listStyle = {
    backgroundColor: isDark ? '#222d32' : '#fff8f6',
    color: isDark ? '#e6f4f1' : '#3d4852',
    fontSize: `${fontSize}px`,
    padding: '18px 28px',
    borderRadius: '14px',
    border: isDark ? '1px solid #32464f' : '1px solid #fce1dc',
    marginTop: '18px',
    marginBottom: 0,
    textAlign: language === 'he' ? 'right' : 'left',
    lineHeight: '1.7',
  };

  return (
    <ul style={listStyle}>
      {items.map((item, index) => (
        <li key={index} style={{ marginBottom: '6px' }}>
          {item}
        </li>
      ))}
    </ul>
  );
}