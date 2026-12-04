import { Asset } from 'expo-asset';
import { Directory, File, Paths } from 'expo-file-system';

const requiredRanges = [
  {
    name: '0-255.pbf',
    module: require('../../assets/glyph/Poppins Regular/0-255.pbf'),
  },
  {
    name: '8192-8447.pbf',
    module: require('../../assets/glyph/Poppins Regular/8192-8447.pbf'),
  },
];

export async function copyGlyphs() {
  const glyphsDirectory = new Directory(Paths.document, 'glyphs');
  const fontDirectory = new Directory(glyphsDirectory, 'Poppins Regular');

  glyphsDirectory.create({ idempotent: true });
  fontDirectory.create({ idempotent: true });

  for (const range of requiredRanges) {
    const destination = new File(fontDirectory, range.name);

    if (destination.exists) {
      continue;
    }

    const asset = Asset.fromModule(range.module);

    await asset.downloadAsync();

    if (!asset.localUri) {
      throw new Error(`Failed to load ${range.name}`);
    }

    await new File(asset.localUri).copy(destination);
  }

  return glyphsDirectory.uri;
}
