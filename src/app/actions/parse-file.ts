
'use server';

import pdf from 'pdf-parse';
import mammoth from 'mammoth';
import officeParser from 'officeparser';

/**
 * Extracts text content from a given file buffer based on its MIME type.
 * Supports PDF, DOCX, and PPTX.
 */
export async function parseFileToText(base64Data: string, mimeType: string): Promise<string> {
  const buffer = Buffer.from(base64Data, 'base64');

  try {
    // PDF Handling
    if (mimeType === 'application/pdf') {
      const data = await pdf(buffer);
      return data.text;
    } 
    
    // Word Handling
    if (mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      const result = await mammoth.extractRawText({ buffer });
      return result.value;
    }

    // PowerPoint Handling
    if (mimeType === 'application/vnd.openxmlformats-officedocument.presentationml.presentation') {
      return new Promise((resolve, reject) => {
        officeParser.parseQueued(buffer, (data: any, err: any) => {
          if (err) return reject(err);
          resolve(data);
        });
      });
    }

    // Plain Text Handling
    if (mimeType === 'text/plain') {
      return buffer.toString('utf-8');
    }

    throw new Error(`MIME type ${mimeType} is not supported for automatic text extraction yet.`);
  } catch (error: any) {
    console.error('Error parsing file:', error);
    throw new Error('Could not read the file contents. Please ensure the file is not corrupted or password protected.');
  }
}
