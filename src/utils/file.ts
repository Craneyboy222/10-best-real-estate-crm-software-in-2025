import fs from 'fs';
import path from 'path';

export const saveFile = async (file, directory) => {
  const filePath = path.join(directory, file.name);
  return fs.promises.writeFile(filePath, file.data);
};

export const deleteFile = async (filePath) => {
  return fs.promises.unlink(filePath);
};

export const readFile = async (filePath) => {
  return fs.promises.readFile(filePath, 'utf8');
};