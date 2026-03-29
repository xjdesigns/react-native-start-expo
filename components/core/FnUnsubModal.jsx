import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { Alert, Modal, Pressable, StyleSheet, View } from 'react-native';
import { useSelector } from 'react-redux';
import { COLORS } from '../../utils/Colors';
import { UNSUBSCRIBE_MAIL_ROUTE } from '../constants/routes';
import { useMailHook } from '../hooks/mail-hook';
import { useUserHook } from '../hooks/user-hook';
import FnIcon from './FnIcon';
import FnPressable from './FnPressable';
import FnText from './FnText';

const FnUnsubModal = ({visible = false, onClose, onComplete}) => {
  const navigation = useNavigation();
  const {selectedMail} = useSelector(state => state.mail);
  const {unsubscribeMailById} = useMailHook();
  const {getIsUserMocked} = useUserHook();
  const userIsMocked = getIsUserMocked();
  const [unsubscribing, setUnsubscribing] = useState(false);

  const handleConfirm = () => {
    if (unsubscribing) {
      return;
    }

    setUnsubscribing(true);
    if (userIsMocked) {
      Alert.alert(
        'Unsubscribe',
        `Need to sign in without mocking to unsubscrbe to id: ${selectedMail.id}`,
        [{text: 'Ok', onPress: () => setUnsubscribing(false)}],
      );
    } else {
      unsubscribeMailById(selectedMail.id)
        .catch(() => {
          Alert.alert(
            'Error',
            'Error trying to unsubscribe, please try again.',
            [{text: 'Ok'}],
          );
        })
        .finally(() => {
          setUnsubscribing(false);
          onComplete && onComplete();
        });
    }
  };

  const handleClose = () => {
    if (unsubscribing) {
      return;
    }

    onClose && onClose();
  };

  const handleLearnMore = () => {
    if (unsubscribing) {
      return;
    }

    onClose && onClose();
    navigation.navigate(UNSUBSCRIBE_MAIL_ROUTE);
  };

  return (
    <Modal visible={visible} animationType="fade" transparent={true}>
      <View style={styles.modalBg}>
        <View style={styles.modalView}>
          <View style={styles.headerBar}>
            <Pressable onPress={handleClose} style={styles.closeBtn}>
              <FnIcon name="x-circle" fnIconStyles={styles.closeIcon} />
            </Pressable>
          </View>
          <FnIcon name="prohibit" fnIconStyles={styles.unsubIcon} />
          <FnText
            text="Are you sure?"
            fnTextStyles={styles.title}
            disableDarkTheme={true}
          />
          <FnText
            text="Unsubscribing from this sender will prevent them from sending you mail in the future."
            fnTextStyles={styles.subTitle}
            disableDarkTheme={true}
          />
          <Pressable style={styles.learnMoreAction} onPress={handleLearnMore}>
            <FnText text="Learn More" fnTextStyles={styles.learnMoreText} />
          </Pressable>
          <FnPressable
            text="Yes, Unsubscribe"
            fnBtnStyles={styles.confirmAction}
            fnBtnTextStyles={styles.confirmText}
            loading={unsubscribing}
            onPress={handleConfirm}
          />
          <FnPressable
            text="Cancel"
            fnBtnStyles={styles.cancelAction}
            fnBtnTextStyles={styles.cancelText}
            disabled={unsubscribing}
            onPress={handleClose}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  headerBar: {
    marginBottom: 24,
  },
  modalBg: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalView: {
    backgroundColor: COLORS.warning,
    padding: 32,
    width: '80%',
    borderRadius: 18,
  },
  closeIcon: {
    color: COLORS.black,
    fontSize: 24,
    textAlign: 'right',
  },
  unsubIcon: {
    marginBottom: 14,
    color: COLORS.black,
    fontSize: 36,
    textAlign: 'center',
  },
  title: {
    marginBottom: 8,
    fontSize: 24,
    fontWeight: 700,
    textAlign: 'center',
  },
  subTitle: {
    textAlign: 'center',
    marginBottom: 4,
  },
  learnMoreAction: {
    marginBottom: 20,
  },
  learnMoreText: {
    textAlign: 'center',
    color: COLORS.primary,
    textDecorationLine: 1,
  },
  confirmAction: {
    paddingVertical: 12,
    backgroundColor: COLORS.black,
    marginBottom: 14,
  },
  confirmText: {
    color: COLORS.white,
  },
  cancelAction: {
    paddingVertical: 12,
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: COLORS.black,
  },
  cancelText: {
    color: COLORS.black,
  },
});

export default FnUnsubModal;
