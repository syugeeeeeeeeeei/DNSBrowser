import type { ForgeConfig } from '@electron-forge/shared-types'
import { MakerDeb } from '@electron-forge/maker-deb'
import { MakerRpm } from '@electron-forge/maker-rpm'
import { MakerSquirrel } from '@electron-forge/maker-squirrel'
import { MakerZIP } from '@electron-forge/maker-zip'

const config: ForgeConfig = {
  packagerConfig: {
    asar: true,
    appBundleId: 'com.dnsbrowser.app',
    executableName: 'DNSConnector',
    icon: './resources/icon',
    ignore: [/^\/\.github/, /^\/mise\.toml/, /^\/yarn\.lock/]
  },
  makers: [
    new MakerSquirrel({ name: 'DNSBrowser', setupExe: 'dnsbrowser-setup.exe' }),
    new MakerZIP({}, ['darwin']),
    new MakerDeb({ options: { maintainer: 'syugeeeeeeeeeei' } }),
    new MakerRpm({ options: { maintainer: 'syugeeeeeeeeeei' } })
  ]
}

export default config
