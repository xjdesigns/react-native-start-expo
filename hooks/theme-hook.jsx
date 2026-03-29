import {useMemo} from 'react';
import {useColorScheme} from 'react-native';
import {useSelector} from 'react-redux';
import {COLORS} from '../utils/Colors';

export function useThemeHook({disableDarkTheme = false} = {}) {
  const {theme} = useSelector(state => state.app);
  const isDarkMode = useColorScheme() === 'dark';
  const appTheme =
    isDarkMode && !disableDarkTheme ? COLORS.darktheme : COLORS.lighttheme;

  const themeColors = useMemo(() => {
    if (theme === 'automatic') {
      return appTheme;
    } else {
      return theme === 'dark' ? COLORS.darktheme : COLORS.lighttheme;
    }
  }, [theme, appTheme]);

  return {...themeColors, isDarkMode};
}
