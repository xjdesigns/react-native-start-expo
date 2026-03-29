import { ActivityIndicator, Modal, View } from 'react-native';
import { useThemeHook } from '../../hooks/theme-hook';
import FnText from './FnText';

const FnLoadingModal = ({
  text = 'Loading',
  visible = false,
  animationType = 'fade',
}) => {
  const appTheme = useThemeHook();

  const modalView = {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: appTheme.background,
    opacity: 0.8,
  };

  return (
    <Modal animationType={animationType} transparent={true} visible={visible}>
      <View style={modalView}>
        <ActivityIndicator size="large" />
        <FnText text={text} />
      </View>
    </Modal>
  );
};

export default FnLoadingModal;
