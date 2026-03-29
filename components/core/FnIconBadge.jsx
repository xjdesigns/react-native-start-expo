import { View } from 'react-native';
import { useThemeHook } from '../../hooks/theme-hook';

const FnIconBadge = ({fnBadgeStyles, children}) => {
  const theme = useThemeHook();

  const notConnectNoMail = {
    justifyContent: 'center',
    alignItems: 'center',
    width: 88,
    height: 88,
    marginBottom: 28,
    backgroundColor: theme.lightBlueBackground,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    ...fnBadgeStyles,
  };

  return <View style={notConnectNoMail}>{children}</View>;
};

export default FnIconBadge;
