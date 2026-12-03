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

  return (
    <div style={{ padding: '16px', border: '1px solid #ccc', borderRadius: '8px', marginBottom: '20px' }}>
      <h2>{language === 'he' ? 'הגדרות תצוגה' : 'Display Settings'}</h2>

      <div style={{ marginBottom: '12px' }}>
        <p>
          {language === 'he' ? 'שפה נוכחית: עברית' : 'Current language: English'}
        </p>
        <button onClick={() => dispatch(toggleLanguage())}>
          {language === 'he' ? 'החלף לאנגלית' : 'Switch to Hebrew'}
        </button>
      </div>

      <div style={{ marginBottom: '12px' }}>
        <p>
          {language === 'he'
            ? `ערכת עיצוב: ${theme === 'light' ? 'בהיר' : 'כהה'}`
            : `Theme: ${theme}`}
        </p>
        <button onClick={() => dispatch(toggleTheme())}>
          {language === 'he' ? 'החלף ערכת עיצוב' : 'Toggle Theme'}
        </button>
      </div>

      <div style={{ marginBottom: '12px' }}>
        <label>
          {language === 'he' ? `גודל גופן (${fontSize}px): ` : `Font size (${fontSize}px): `}
          <input
            type="number"
            min="10"
            max="30"
            value={fontSize}
            onChange={(e) => dispatch(setFontSize(e.target.value))}
          />
        </label>
      </div>

      <button onClick={() => dispatch(resetSettings())}>
        {language === 'he' ? 'איפוס כל ההגדרות' : 'Reset All Settings'}
      </button>
    </div>
  );
}