import { useSelector } from 'react-redux';
import Settings from './settings/Settings';
import Button from './common/Button';
import List from './common/List';

export default function App() {
  const { language, theme, fontSize } = useSelector((state) => state.settings);

  const isDark = theme === 'dark';

  const appStyle = {
    backgroundColor: isDark ? '#121212' : '#ffffff',
    color: isDark ? '#f5f5f5' : '#111111',
    minHeight: '100vh',
    padding: '24px',
    direction: language === 'he' ? 'rtl' : 'ltr',
    fontFamily: 'Arial, sans-serif',
    transition: 'all 0.2s ease',
  };

  const handleSampleClick = () => {
    alert(
      language === 'he'
        ? 'הכפתור עובד ומגיב להגדרות מה-Store!'
        : 'The button works and responds to the Store settings!'
    );
  };

  const hebrewTasks = [
    'ניהול מצב גלובלי עם Redux Toolkit',
    'החלפת שפה בין עברית לאנגלית',
    'מעבר בין מצב בהיר לכהה',
    'שינוי גודל גופן דינמי',
  ];

  const englishTasks = [
    'Global state management with Redux Toolkit',
    'Switching language between Hebrew and English',
    'Toggling between light and dark themes',
    'Dynamic font size adjustment',
  ];

  return (
    <div style={appStyle}>
      <div style={{ maxWidth: '650px', margin: '0 auto' }}>
        <Settings />

        <div
          style={{
            padding: '16px',
            border: isDark ? '1px solid #444' : '1px solid #ccc',
            borderRadius: '8px',
          }}
        >
          <h2 style={{ fontSize: `${fontSize + 4}px` }}>
            {language === 'he' ? 'תצוגה מקדימה חיה' : 'Live Preview'}
          </h2>

          <Button
            hebrewText="לחצי לבדיקת הכפתור"
            englishText="Click to test button"
            onClick={handleSampleClick}
          />

          <List
            hebrewItems={hebrewTasks}
            englishItems={englishTasks}
          />
        </div>
      </div>
    </div>
  );
}