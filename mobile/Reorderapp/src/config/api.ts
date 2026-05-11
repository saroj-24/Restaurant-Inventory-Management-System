import { Platform } from 'react-native';

const getBaseUrl = () => {
  if (Platform.OS === 'android') return 'http://10.0.2.2:3000';
  return 'http://localhost:3000';
};

const BASE_URL = `${getBaseUrl()}/api`;
export default BASE_URL;

export const IMAGE_BASE_URL = getBaseUrl();
