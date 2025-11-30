export const FILE_STORAGE = 'FILE_STORAGE';

export interface FileStoragePort {
  upload(file: Buffer, fileName: string, mimeType: string): Promise<string>;
}
