import { useSelector } from 'react-redux';

export default function List({ englishItems, hebrewItems }) {
  const { language, theme, fontSize } = useSelector((state) => state.settings);

  const isDark = theme === 'dark';
  const items = language === 'he' ? hebrewItems : englishItems;

  const listStyle = {
    backgroundColor: isDark ? '#1e1e1e' : '#fafafa',
    color: isDark ? '#f5f5f5' : '#222222',
    fontSize: `${fontSize}px`,
    padding: '16px 32px',
    borderRadius: '8px',
    border: isDark ? '1px solid #444' : '1px solid #ddd',
    marginTop: '16px',
    textAlign: language === 'he' ? 'right' : 'left',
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