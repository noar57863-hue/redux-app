import { useSelector, useDispatch } from 'react-redux';
import {
  toggleLanguage,
  toggleTheme,
  setFontSize,
  resetSettings,
} from './settingsSlice';

export default function Settings() {
  const { language, theme, fontSize } = useSelector((state) => state.settings);
  const dispatch = useDispatch();

  const isDark = theme === 'dark';

  const cardStyle = {
    backgroundColor: isDark ? '#1c2529' : '#ffffff',
    color: isDark ? '#e6f4f1' : '#2d3748',
    border: isDark ? '1px solid #2d434a' : '1px solid #cce7e8',
    borderRadius: '18px',
    padding: '24px',
    marginBottom: '24px',
    boxShadow: isDark
      ? '0 8px 24px rgba(0, 0, 0, 0.35)'
      : '0 8px 24px rgba(45, 138, 138, 0.08)',
    transition: 'all 0.25s ease',
  };

  const rowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 16px',
    marginBottom: '12px',
    borderRadius: '12px',
    backgroundColor: isDark ? '#243137' : '#f4fbfb',
    border: isDark ? '1px solid #32464f' : '1px solid #e0f2f2',
  };

  const actionBtnStyle = {
    backgroundColor: isDark ? '#2a9d8f' : '#4ecdc4',
    color: '#ffffff',
    border: 'none',
    borderRadius: '10px',
    padding: '8px 16px',
    fontWeight: '600',
    cursor: 'pointer',
    boxShadow: '0 2px 6px rgba(78, 205, 196, 0.3)',
    transition: 'all 0.2s ease',
  };

  const resetBtnStyle = {
    backgroundColor: isDark ? '#3d2c2e' : '#ffe8e5',
    color: isDark ? '#ffb4ab' : '#c95b4b',
    border: isDark ? '1px solid #5c3d41' : '1px solid #ffd0c9',
    borderRadius: '10px',
    padding: '10px 18px',
    fontWeight: '600',
    cursor: 'pointer',
    width: '100%',
    marginTop: '6px',
  };

  const inputStyle = {
    width: '68px',
    padding: '6px 10px',
    borderRadius: '8px',
    border: isDark ? '1px solid #3d5661' : '1px solid #b2dfdb',
    backgroundColor: isDark ? '#1a2327' : '#ffffff',
    color: isDark ? '#ffffff' : '#2d3748',
    fontSize: '15px',
    textAlign: 'center',
  };

  return (
    <div style={cardStyle}>
      <h2
        style={{
          marginTop: 0,
          marginBottom: '18px',
          color: isDark ? '#7fdbda' : '#2a9d8f',
          fontSize: `${fontSize + 6}px`,
        }}
      >
        {language === 'he' ? 'הגדרות תצוגה' : 'Display Settings'}
      </h2>

      <div style={rowStyle}>
        <span style={{ fontSize: `${fontSize}px` }}>
          {language === 'he' ? 'שפה: עברית' : 'Language: English'}
        </span>
        <button style={actionBtnStyle} onClick={() => dispatch(toggleLanguage())}>
          {language === 'he' ? 'החלף לאנגלית' : 'Switch to Hebrew'}
        </button>
      </div>

      <div style={rowStyle}>
        <span style={{ fontSize: `${fontSize}px` }}>
          {language === 'he'
            ? `ערכת עיצוב: ${theme === 'light' ? 'בהיר' : 'כהה'}`
            : `Theme: ${theme === 'light' ? 'Light' : 'Dark'}`}
        </span>
        <button style={actionBtnStyle} onClick={() => dispatch(toggleTheme())}>
          {language === 'he' ? 'החלף ערכת עיצוב' : 'Toggle Theme'}
        </button>
      </div>

      <div style={rowStyle}>
        <label htmlFor="font-size-input" style={{ fontSize: `${fontSize}px` }}>
          {language === 'he'
            ? `גודל גופן (${fontSize}px)`
            : `Font size (${fontSize}px)`}
        </label>
        <input
          id="font-size-input"
          type="number"
          min="10"
          max="30"
          value={fontSize}
          style={inputStyle}
          onChange={(e) => dispatch(setFontSize(e.target.value))}
        />
      </div>

      <button style={resetBtnStyle} onClick={() => dispatch(resetSettings())}>
        {language === 'he' ? 'איפוס כל ההגדרות' : 'Reset All Settings'}
      </button>
    </div>
  );
}