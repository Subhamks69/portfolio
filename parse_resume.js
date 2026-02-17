
const fs = require('fs');
const PDFParser = require("pdf2json");

function parsePDF(filePath) {
    return new Promise((resolve, reject) => {
        const pdfParser = new PDFParser(this, 1); // 1 = text only

        pdfParser.on("pdfParser_dataError", errData => reject(errData.parserError));
        pdfParser.on("pdfParser_dataReady", pdfData => {
            resolve(pdfParser.getRawTextContent());
        });

        pdfParser.loadPDF(filePath);
    });
}

function cleanText(text) {
    // Decode URI component because pdf2json returns URI-encoded text
    // Replace breaks
    return decodeURIComponent(text).replace(/\-{20,}Page\s\-\s\d+\/\d+\-{20,}/g, '');
}

async function main() {
    try {
        let output = "";

        output += "--- Minimalist CV Resume (1).pdf ---\n";
        const text1 = await parsePDF('Minimalist CV Resume (1).pdf');
        output += cleanText(text1) + "\n\n";

        output += "--- Subham KumarSahu_InternshalaResume.pdf ---\n";
        const text2 = await parsePDF('Subham KumarSahu_InternshalaResume.pdf');
        output += cleanText(text2) + "\n";

        fs.writeFileSync('resume_text.txt', output);
        console.log("Written to resume_text.txt");
    } catch (err) {
        console.error("Error parsing PDF:", err);
    }
}

main();
