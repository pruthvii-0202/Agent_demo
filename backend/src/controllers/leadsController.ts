import { Request, Response } from 'express';
import * as z from 'zod';
import { pool } from '../db';

const FileSchema = z.object({
  file: z.instanceof(File).refine((file) => 
    file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || 
    file.type === 'text/csv',
    { message: 'Invalid file format. Please upload an Excel or CSV file.' })
});

export const bulkImportLeads = async (req: Request, res: Response) => {
  try {
    const file = req.file;
    const result = FileSchema.safeParse({ file });
    if (!result.success) {
      return res.status(400).json({ error: result.error.errors[0].message });
    }
    // Handle file processing and database import logic here
    return res.status(200).json({ message: 'Leads imported successfully.' });
  } catch (error) {
    console.error('Bulk Import Error:', error);
    return res.status(500).json({ error: 'An error occurred during import. Please try again later.' });
  }
};