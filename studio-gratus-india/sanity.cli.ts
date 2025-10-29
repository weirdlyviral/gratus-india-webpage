import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'sp9deqz2',
    dataset: 'production'
  },
  deployment: {
    appId: 'tjrleoxtcy66f7b3e3j4nk34'
  },
  /**
   * Enable auto-updates for studios.
   * Learn more at https://www.sanity.io/docs/cli#auto-updates
   */
  autoUpdates: true,
})
