import { View } from 'react-native';
import { COLORS } from '../../utils/Colors';

const FnListPanel = ({borderBottom = false, children}) => {
  const listView = {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: borderBottom ? 1 : 0,
    borderBottomColor: borderBottom ? COLORS.borderGray : '',
  };

  return <View style={listView}>{children}</View>;
};

export default FnListPanel;
