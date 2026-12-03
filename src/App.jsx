import { useSelector } from 'react-redux';
import Settings from './settings/Settings';
import Button from './common/Button';
import List from './common/List';

export default function App() {
  const { language, theme, fontSize } = useSelector((state) => state.settings);

  const isDark = theme === 'dark';

  const appStyle = {
    background: isDark
      ? 'linear-gradient(135deg, #11181c 0%, #182328 100%)'
      : 'linear-gradient(135deg, #f2fbfb 0%, #fff6f4 100%)',
    color: isDark ? '#e6f4f1' : '#2d3748',
    minHeight: '100vh',
    padding: '36px 20px',
    direction: language === 'he' ? 'rtl' : 'ltr',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    transition: 'all 0.25s ease',
  };

  const previewCardStyle = {
    backgroundColor: isDark ? '#1c2529' : '#ffffff',
    border: isDark ? '1px solid #2d434a' : '1px solid #fce1dc',
    borderRadius: '18px',
    padding: '24px',
    boxShadow: isDark
      ? '0 8px 24px rgba(0, 0, 0, 0.35)'
      : '0 8px 24px rgba(235, 140, 125, 0.1)',
    transition: 'all 0.25s ease',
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
      <div style={{ maxWidth: '620px', margin: '0 auto' }}>
        <Settings />

        <div style={previewCardStyle}>
          <h2
            style={{
              marginTop: 0,
              marginBottom: '16px',
              color: isDark ? '#ffb4a2' : '#d97b6c',
              fontSize: `${fontSize + 6}px`,
            }}
          >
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