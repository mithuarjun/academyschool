import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.learninghub.myexam',
  appName: 'Academy School',
  webDir: 'dist',
  android: {
    allowMixedContent: true,
    backgroundColor: '#f8fafc',
  },
  server: {
    androidScheme: 'https',
  },
};

export default config;
