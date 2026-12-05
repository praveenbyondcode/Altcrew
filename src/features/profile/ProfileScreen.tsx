import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useApp } from '../../store/AppContext';
import { AltEvent } from '../../types';
import { Screen70YouTab } from './Screen70YouTab';

interface ProfileScreenProps {
  onOpenPrivacy?: () => void;
  onOpenShoeLocker?: () => void;
  onOpenTickets?: () => void;
  onOpenActivities?: () => void;
  onOpenNotifications?: () => void;
  onAccountDeleted?: () => void;
  onBack?: () => void;
  signedEvent?: AltEvent;
  signedSignature?: string;
  ticketId?: string;
  onViewEventDetails?: (event: AltEvent) => void;
  onEditProfile?: () => void;
  onOpenSaved?: () => void;
  onOpenCrews?: () => void;
  onOpenLogout?: () => void;
  onOpenDeleteAccount?: () => void;
  onNavigateBoard9Screen?: (screenId: string) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  onOpenPrivacy,
  onOpenShoeLocker,
  onOpenTickets,
  onOpenActivities,
  onOpenNotifications,
  onAccountDeleted,
  onBack,
  signedEvent,
  signedSignature,
  ticketId = 'TKT-20413',
  onViewEventDetails,
  onEditProfile,
  onOpenSaved,
  onOpenCrews,
  onOpenLogout,
  onOpenDeleteAccount,
  onNavigateBoard9Screen,
}) => {
  const { user } = useApp();

  return (
    <View style={styles.container}>
      <Screen70YouTab
        userName={user?.name || 'RIYA'}
        userPhone={user?.phone || '+91 98765 43210'}
        onEditProfile={onEditProfile}
        onOpenTickets={onOpenTickets}
        onOpenSaved={onOpenSaved}
        onOpenCrews={onOpenCrews}
        onOpenShoeLocker={onOpenShoeLocker}
        onOpenNotifications={onOpenNotifications}
        onOpenLogout={onOpenLogout}
        onOpenDeleteAccount={onOpenDeleteAccount}
        onNavigateBoard9Screen={onNavigateBoard9Screen}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08090C',
  },
});
