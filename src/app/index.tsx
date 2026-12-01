import { Alert } from 'react-native';
import { ContactUsTemplate } from '../components/templates';

export default function ContactUsScreen() {
  const handleBack = () => {
    Alert.alert('Contact Us', 'Go back');
  };

  const handleSocialPress = (network: string) => {
    Alert.alert('Red social', `Abrir enlace de ${network}`);
  };

  return (
    <ContactUsTemplate
      title="Contact Us"
      address="Connaught Place, Delhi, 110001"
      hours="08-00 to 22-00 , All days of week"
      phone="1800-420-8400"
      onBack={handleBack}
      onSelectNetwork={handleSocialPress}
    />
  );
}
