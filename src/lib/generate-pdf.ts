
'use client';

import jsPDF from "jspdf";
import autoTable from 'jspdf-autotable';
import { font } from './font-data';
import type { SurahInfo } from "./types";

interface AyahForPdf {
    ayahNumber: number;
    arabicText: string;
    translations: {
        english: string;
        urdu: string;
        hinglish: string;
    };
}

interface PdfOptions {
    includeEnglish: boolean;
    includeUrdu: boolean;
    includeHinglish: boolean;
}

interface GeneratePdfPayload {
    surah: SurahInfo;
    ayahs: AyahForPdf[];
    options: PdfOptions;
}

export async function generatePdf(payload: GeneratePdfPayload): Promise<void> {
    const { surah, ayahs, options } = payload;

    const doc = new jsPDF();

    // Add the custom Arabic font
    doc.addFileToVFS('NotoNaskhArabic-Regular.ttf', font);
    doc.addFont('NotoNaskhArabic-Regular.ttf', 'NotoNaskhArabic', 'normal');
    doc.setFont('NotoNaskhArabic');

    // === Header ===
    doc.setFontSize(26);
    doc.setTextColor('#0b2a3f');
    doc.text(surah.name, doc.internal.pageSize.getWidth() / 2, 20, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.setTextColor('#333333');
    doc.text(surah.englishName, doc.internal.pageSize.getWidth() / 2, 30, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    doc.setTextColor('#777777');
    doc.text(`"${surah.englishNameTranslation}"`, doc.internal.pageSize.getWidth() / 2, 38, { align: 'center' });
    doc.text(`${surah.numberOfAyahs} Ayahs • ${surah.revelationType}`, doc.internal.pageSize.getWidth() / 2, 45, { align: 'center' });

    // === Body Content (Ayahs) ===
    const body = ayahs.map(ayah => {
        let content = '';

        // Arabic Text
        const arabicLine = `${ayah.arabicText} (${ayah.ayahNumber.toLocaleString('ar-EG')})`;
        content += arabicLine;

        // Translations based on options
        if (options.includeEnglish) {
            content += `\n\n${ayah.translations.english}`;
        }
        if (options.includeHinglish) {
            content += `\n\n${ayah.translations.hinglish}`;
        }
        if (options.includeUrdu) {
            // Add a special marker for Urdu to handle RTL in styles
            content += `\n\n[URDU]${ayah.translations.urdu}`;
        }

        return [content];
    });

    autoTable(doc, {
        startY: 60,
        body: body,
        theme: 'plain',
        styles: {
            font: 'NotoNaskhArabic',
            halign: 'right',
            fontSize: 14,
            cellPadding: { top: 4, right: 2, bottom: 4, left: 2 },
            textColor: '#0b2a3f',
        },
        didParseCell: (data: any) => {
            // Apply different styles for different parts of the cell content
            if (typeof data.cell.text[0] === 'string') {
                const parts = data.cell.text[0].split('\n\n');
                let formattedText = [];

                if (parts.length > 0) {
                    // Arabic
                    formattedText.push({
                        text: parts[0],
                        styles: { font: 'NotoNaskhArabic', fontSize: 16, textColor: '#0b2a3f', fontStyle: 'bold', halign: 'right' },
                    });

                    parts.slice(1).forEach(part => {
                        const currentAyah = ayahs[data.row.index];
                        if (part.startsWith('[URDU]')) {
                            formattedText.push({
                                text: part.replace('[URDU]', ''),
                                styles: { font: 'NotoNaskhArabic', fontSize: 12, textColor: '#333', halign: 'right' },
                            });
                        } else if (options.includeHinglish && part === currentAyah.translations.hinglish) {
                            formattedText.push({
                                text: part,
                                styles: { font: 'helvetica', fontSize: 9, fontStyle: 'italic', textColor: '#555', halign: 'left' },
                            });
                        }
                        else { // English
                            formattedText.push({
                                text: part,
                                styles: { font: 'helvetica', fontSize: 10, textColor: '#333', halign: 'left' },
                            });
                        }
                    });
                }
                data.cell.text = formattedText as any;
            }
        },
        willDrawCell: (data: any) => {
            // Draw a separator line at the bottom of each row
            if (data.row.index < body.length - 1) {
                doc.setDrawColor('#cccccc');
                doc.line(data.cell.x, data.cell.y + data.cell.height, data.cell.x + data.cell.width, data.cell.y + data.cell.height);
            }
        }
    });

    // === Footer ===
    const pageCount = (doc as any).internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(8);
        doc.setTextColor(150);
        doc.text(
            `Page ${i} of ${pageCount} - Generated by Tafseel-al-Quran`,
            doc.internal.pageSize.getWidth() / 2,
            doc.internal.pageSize.getHeight() - 10,
            { align: 'center' }
        );
    }

    // Save the PDF
    doc.save(`Surah_${surah.englishName.replace(/ /g, '_')}.pdf`);
}
