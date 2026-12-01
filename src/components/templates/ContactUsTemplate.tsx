import { ImageSourcePropType, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SocialNetwork } from '../atoms';
import { ContactHeader } from '../molecules';
import { ContactDetailsSection } from '../organisms';
import './ContactUsTemplate.module.css';

export interface ContactUsTemplateProps {
  title?: string;
  illustrationSource?: ImageSourcePropType;
  address: string;
  hours: string;
  phone: string;
  onBack: () => void;
  onSelectNetwork: (network: SocialNetwork) => void;
}

export function ContactUsTemplate({
  title = 'Contact Us',
  illustrationSource,
  address,
  hours,
  phone,
  onBack,
  onSelectNetwork,
}: ContactUsTemplateProps) {
  return (
    <SafeAreaView style={styles.template} edges={['top', 'bottom']}>
      <ContactHeader title={title} onBack={onBack} />
      <ContactDetailsSection
        illustrationSource={illustrationSource}
        address={address}
        hours={hours}
        phone={phone}
        onSelectNetwork={onSelectNetwork}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  template: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});