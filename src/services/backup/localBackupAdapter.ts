import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';

import { BACKUP_FILE_NAME, serializeBackupDocument, type BackupDocument } from './backupService';

export async function exportBackupToLocalJsonAsync(document: BackupDocument): Promise<{
  fileUri: string;
  shared: boolean;
}> {
  const targetDirectory = FileSystem.cacheDirectory ?? FileSystem.documentDirectory;

  if (targetDirectory == null) {
    throw new Error('Không thể tạo file sao lưu trên thiết bị này.');
  }

  const fileUri = `${targetDirectory}${BACKUP_FILE_NAME}`;
  await FileSystem.writeAsStringAsync(fileUri, serializeBackupDocument(document), {
    encoding: FileSystem.EncodingType.UTF8,
  });

  const shared = await Sharing.isAvailableAsync();
  if (shared) {
    await Sharing.shareAsync(fileUri, {
      dialogTitle: 'Lưu file sao lưu',
      mimeType: 'application/json',
      UTI: 'public.json',
    });
  }

  return {
    fileUri,
    shared,
  };
}

export async function importBackupFromLocalJsonAsync(): Promise<string | null> {
  const result = await DocumentPicker.getDocumentAsync({
    copyToCacheDirectory: true,
    type: ['application/json', 'text/json'],
  });

  if (result.canceled) {
    return null;
  }

  const asset = result.assets[0];
  if (asset?.uri == null) {
    throw new Error('Không đọc được file sao lưu đã chọn.');
  }

  return FileSystem.readAsStringAsync(asset.uri, {
    encoding: FileSystem.EncodingType.UTF8,
  });
}
